// Shared HTML building blocks for the RAVEND site (v9). No framework; every helper returns a string.
import {BRAND, CATS, PAGES, S} from './data.mjs';

export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const WA1 = BRAND.wa[0].num;
export const wa = (text, n = WA1) => `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
export const waMsg = (lines) => wa(['Halo RAVEND,', ...lines].join('\n'));
export const cat = id => CATS.find(c => c.id === id);
export const svc = id => S.find(s => s.id === id);
export const page = f => PAGES.find(p => p.file === f);

/* ---------- RAVEND's own hand-drawn UI marks (24px grid). Slightly uneven strokes on purpose; no icon library.
   Brand logos (WhatsApp, Instagram) stay official because they must be recognisable. ---------- */
const P = {
  arrow: '<path d="M3.5 12.8c5.4-.9 10.8-1 16.2-.5"/><path d="M14.4 6.8c1.8 1.9 3.6 3.6 5.4 5.4-1.9 1.8-3.6 3.5-5.2 5.4"/>',
  check: '<path d="M4.2 13.1c1.9 1.4 3.5 3 4.8 4.9 2.7-4.9 6.4-9 10.9-12.4"/>',
  chev: '<path d="M5.8 9.4c2.1 1.9 4.2 3.8 6.3 5.9 2-2.1 4-4 6.2-5.9"/>',
  search: '<path d="M10.6 4.2c3.7-.3 6.6 2.4 6.6 6.1 0 3.6-2.9 6.5-6.6 6.4-3.6 0-6.4-2.8-6.3-6.4.1-3.4 2.7-5.9 6.3-6.1z"/><path d="M15.6 15.4c1.5 1.4 3 2.9 4.6 4.6"/>',
  menu: '<path d="M3.8 7.2c5.5-.3 11-.3 16.4.1M3.8 12.1c3.9-.2 7.6-.2 11.3 0M3.8 17c4.6-.2 9.2-.2 13.8.1"/>',
  close: '<path d="M5.6 5.8c4.4 4 8.6 8.2 12.6 12.6M18.3 5.6C14 9.8 9.9 14.1 5.8 18.4"/>',
  id: '<path d="M3 5.5h18v13H3z"/><path d="M8.5 10.2a2.2 2.2 0 1 1 0 .1zM5.5 16c.6-2 5.4-2 6 0M14 10h4.6M14 13.6h3.4"/>',
  user: '<path d="M12 3.8a3.9 3.9 0 1 1-.1 0z"/><path d="M4.2 20.4c.4-4.4 3.8-6.4 7.8-6.4s7.4 2 7.8 6.4"/>',
  users: '<path d="M9 4.6a3.4 3.4 0 1 1-.1 0z"/><path d="M2.4 19.8c.3-3.9 3-5.6 6.6-5.6s6.3 1.7 6.6 5.6M15.8 4.8c2.4.4 3.6 3.6 1.7 5.9M17.6 14.3c2.6.6 3.9 2.4 4.1 5.5"/>',
  building: '<path d="M4.2 20.6V4h11.6v16.6M15.8 9h4.2v11.6M2.8 20.6h18.6M7.6 7.6h4.4M7.6 11.4h4.4M7.6 15.2h4.4"/>',
  badge: '<path d="M12 3.2c3.4-.1 6.1 2.6 6 5.9 0 3.2-2.7 5.8-6 5.8s-6-2.6-6-5.9c0-3.2 2.6-5.8 6-5.8z"/><path d="M8.6 14.2 7.2 21.4l4.8-2.8 4.8 2.8-1.4-7.2"/>',
  edit: '<path d="M12 20.2h8.6M16.6 3.8l3.4 3.4L7.4 19.8l-4.4 1.2 1.2-4.4z"/>',
  crane: '<path d="M5 21V4M3 4.6h17M16.4 4.6v6.6M16.4 11.2c0 2-2.6 2-2.6 0M10 21v-6h8v6M2.6 21h18.8"/>',
  doc: '<path d="M5 3h9.4L19 7.6V21H5z"/><path d="M14.2 3.2v4.6h4.6M8.6 12.4h6.8M8.6 16.4h5"/>',
  mail: '<path d="M3 5.6h18v12.8H3z"/><path d="M3.4 6.4c2.8 2.3 5.7 4.4 8.6 6.4 2.9-2 5.8-4.1 8.6-6.4"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  info: '<path d="M12 3.1c5.1-.1 9 3.9 8.9 8.9 0 5-3.9 8.9-8.9 8.9S3 16.9 3.1 11.9C3.2 7 7 3.2 12 3.1z"/><path d="M12 10.8c.1 1.8.1 3.6 0 5.4M12 7.6v.1"/>',
  plus: '<path d="M12.2 4.6c-.2 5-.2 9.9.1 14.8M4.6 12c5-.3 9.9-.3 14.8.1"/>',
  minus: '<path d="M4.6 12c5-.3 9.9-.3 14.8.1"/>',
  shield: '<path d="M12 3 4.4 5.8v6c0 4.6 3.2 8.2 7.6 9.2 4.4-1 7.6-4.6 7.6-9.2v-6z"/><path d="M8.8 12.2c.9.8 1.7 1.6 2.4 2.6 1.4-2.1 2.9-3.7 4.4-5"/>',
  list: '<path d="M9 6.2h11.2M9 12h9.4M9 17.8h10.4"/><path d="M3.8 5.2h2v2h-2zM3.8 11h2v2h-2zM3.8 16.8h2v2h-2z"/>',
};
const WA_PATH = 'M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41';
export const ic = (name, cls = 'ic') => name === 'wa'
  ? `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="${WA_PATH}"/></svg>`
  : `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${P[name]}</svg>`;

/* ---------- small pieces ---------- */
export const label = t => `<p class="label">${t}</p>`;
export const intro = (lead, rest = '', tag = 'h2') => `<${tag} class="intro">${lead}${rest ? ` <span>${rest}</span>` : ''}</${tag}>`;
export const priceLine = s => s.p ? `<span class="from">${s.f ? 'mulai ' : ''}</span><b class="num">${s.p}</b>${s.u ? `<span class="unit"> ${s.u}</span>` : ''}` : '<b class="num sk">Sesuai kebutuhan</b>';
export const btnWA = (href, text, cls = 'btn btn-w') => `<a class="${cls}" href="${href}" rel="noopener">${ic('wa')}<span>${text}</span></a>`;
export const ticks = items => `<ul class="ticks">${items.map(x => `<li>${ic('check')}<span>${x}</span></li>`).join('')}</ul>`;
export const faq = items => `<div class="faq">${items.map(([q, a]) => `<details><summary><span>${q}</span>${ic('plus', 'ic pm')}</summary><div class="ans">${a}</div></details>`).join('')}</div>`;
export const crumbs = items => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([t, h], i) => i === items.length - 1 ? `<li aria-current="page">${t}</li>` : `<li><a href="${h}">${t}</a></li>`).join('')}</ol></nav>`;
export const steps = (list, cls = '') => `<ol class="steps ${cls}">${list.map(([h, p], i) => `<li><span class="n num">${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>`;
