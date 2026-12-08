import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normPhone, validate, compose, waLink} from '../src/lead.mjs';
import {toNumber} from '../src/data.mjs';

test('phone numbers are normalised to 62…', () => {
  assert.equal(normPhone('0813-2573-2195'), '6281325732195');
  assert.equal(normPhone('+62 878 2555 5503'), '6287825555503');
  assert.equal(normPhone('81325732195'), '6281325732195');
  assert.equal(normPhone('12345'), '');
  assert.equal(normPhone('021-555-0101'), '');
});

test('prices from the slides parse to numbers', () => {
  assert.equal(toNumber('Rp300.000'), 300000);
  assert.equal(toNumber('Rp2,5 juta'), 2500000);
  assert.equal(toNumber('Rp1,75 juta'), 1750000);
  assert.equal(toNumber(undefined), null);
});

test('validation keeps known services, clamps quantities, drops unknown fields', () => {
  const r = validate({jenis: 'daftar-harga', nama: '  Budi\n', layanan: [{id: 'halal', jumlah: 99}, {id: 'hack', jumlah: 1}], evil: '<script>'});
  assert.equal(r.ok, true);
  assert.deepEqual(r.value.layanan, [{id: 'halal', jumlah: 50}]);
  assert.equal(r.value.nama, 'Budi');
  assert.equal('evil' in r.value, false);
});

test('validation rejects bad input and catches the honeypot', () => {
  assert.equal(validate(null).ok, false);
  assert.equal(validate([]).ok, false);
  assert.equal(validate({jenis: 'lain'}).ok, false);
  assert.equal(validate({jenis: 'daftar-harga', layanan: []}).ok, false);
  assert.deepEqual(validate({jenis: 'kontak', website: 'x'}), {ok: false, error: 'spam'});
});

test('compose writes a readable WhatsApp message with exact slide prices', () => {
  const v = validate({jenis: 'daftar-harga', nama: 'Sari', layanan: [{id: 'nib'}, {id: 'spp-irt', jumlah: 3}, {id: 'pbg'}]}).value;
  const t = compose(v);
  assert.match(t, /^Halo RAVEND,\nsaya Sari\.\nsaya mau pesan:/);
  assert.match(t, /1\. NIB — mulai Rp300\.000/);
  assert.match(t, /2\. SPP-IRT \(3 produk\) — mulai Rp350\.000/);
  assert.match(t, /3\. PBG — sesuai kebutuhan/);
  assert.ok(waLink(t).startsWith('https://wa.me/6281325732195?text=Halo%20RAVEND%2C%0A'));
});
