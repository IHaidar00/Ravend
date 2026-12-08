# RAVEND website v9 — design spec

Built with the `pro-service-website` skill (~/.claude/skills/pro-service-website), distilled from a 100-site study (research/notes.md). Earlier versions (v5–v7) were deleted on 2026-12-08 at the owner's request.

## v9 (2026-12-08, current): "kertas & cap" — RAVEND's own visual language
Owner direction: creative, colourful but harmonious, Osome only as inspiration, nothing that looks like an AI default (no stock photo, no library icons, no rounded boxes or pill buttons, no system-font look), fonts with usage rules, lively with soul and taste, one consult button. Full owner log: `~/.claude/skills/pro-service-website/references/owner-feedback.md`.
- **Palette** (Adobe Color wheel, base #2E73FF): Square #2E73FF #2EFF32 #FFBE2E #FF2E8F #5773AA + Triad red #FF4E2E. Amber matches the mascot's beak. Tokens and contrast in the CSS header and `references/color-palette.md` (worked example 2).
- **Type rules**: Fraunces (self-hosted, OFL) for H1, section statements, prices, step numbers (w 440–520, tracking −0.015 to −0.022em); Fraunces italic for ONE accent phrase per heading (blue, with a hand-drawn amber swash) and handwritten notes; Bricolage Grotesque (self-hosted, OFL) for body 17/1.6, card titles w650, nav w500, buttons w650, caps labels w700 +0.16em.
- **Shapes**: no rounded boxes (radius 0; circles only for stamps, seals, dots). Sheets = 2px ink outline + hard offset shadow in the category colour. Buttons = rubber stamps (ink outline, hard shadow, press on click). Filters/sub-nav = folder index tabs on an ink baseline. Price excerpt = receipt (nota) with perforated edges. 4-colour stripe at header top and footer top.
- **Drawings** (`src/art.mjs`, hand-written SVG, ink line + off-register colour): raven mascot (blinks), hero scene (raven on folders, stamp pressing on a signed sheet with the RAVEND seal), 7 service drawings, 4 step drawings, doodle arrow. Brand logos (WhatsApp, Instagram) stay official; UI marks in `src/ui.mjs` are hand-drawn.
- **Colour coding**: NIB & NPWP blue · PT Perorangan red · CV amber · PT green · Sertifikasi green · Perubahan blue · Proyek amber (list dots, drawings, service-page header tint, order-card shadow).
- **One consult button**: header only. Removed: floating pill, hero WhatsApp button, "Tanya dulu" in order cards, closing contact blocks on home/service/price/chooser/FAQ pages. Specific actions remain (order, send list, quiz answer, contact form).
- No photo is used on any page any more (hero.jpg kept only as an optional Open Graph image when a domain exists).

## History below (v7 light navy, v7.1/7.2 Adobe complementary) — superseded by v9

## Fixed constraints from the owner
**Changed 2026-12-08:** the owner asked for a light style like osome.com ("warna putih cakep"), elegant and captivating, with full freedom over colour, design, font and style. This replaces the earlier dark-only and no-serif rules. Still binding: navy is the brand colour (mascot) · no faces of people who aren't the team · only real facts (no reviews, client counts, logos, durations, statuses) · no Instagram price-list look, no star separators · multi-page · PT Perorangan package uses an akta with the partner notary. One photo (hero: hand signing a document, Unsplash photo-1450101499163-c8848c66ca85).

## Facts
Only from `src/data.mjs` (prices = RAVEND price list 2026 from IG @ravend.legal; legal facts = the sourced SCRIPT.md files of the RAVEND videos). No testimonials, client counts, logos, processing times, hours, payment terms, addresses or guarantees. `npm run check` fails if a price string appears that is not in the data. Floating cards on the hero photo may only show real prices, the real STEPS and the real prefilled WhatsApp text.

## v7 tokens: "kertas dan tinta" (paper and ink)
Measured on osome.com (2026-12-08): page #FFFDFA, beige band #F3EDE6, ink #212833, one blue #0061FE, H1 88/88 weight 400 −0.02em (sans), H2 64/68 serif, cards radius 32 + padding 32, pill buttons 56 px tall, floating CTA pill after the hero, dark ink footer. RAVEND keeps the structure of that language but not its look-alike details:
- **Palette (v7.1, 2026-12-08), from Adobe Color's colour wheel** after the owner said the hand-picked v7 colours didn't match ("perpaduan warnanya ga masuk"). Base #28386C (sampled from the mascot). Complementary rule: #28386C #6B5928 #6A79AB #C0B187 #CCD3EB; Shades rule: #1A2547; Monochromatic: #A1ACD1. Neutrals are tints of the khaki #C0B187; no other hues. Full token table and contrast results: `~/.claude/skills/pro-service-website/references/color-palette.md`.
- paper #FBFAF7 · sand #F1EEE5 (alternate sections) · card #FFFFFF · line #E9E4D5 · line-2 #E0D8C3
- ink #1A2547 · ink-2 #3C4663 · muted #536089 (5.3:1 on sand) · icons/decoration #6A79AB
- navy #28386C for buttons, links, numerals · #1A2547 for the chooser band, footer and hover · tints #EBEDF7 / #DBE0F1 for selected states · #CCD3EB / #A1ACD1 for text on dark
- Section rhythm: paper → sand (paths) → paper (prices) → lilac #E3E7F4 (process) → paper (roles) → deep band → paper (FAQ) → sand (contacts). Hero photo shown as a navy monotone (greyscale + navy colour blend) so it sits inside the palette.
- Type: sans = system UI (SF Pro / Segoe UI / Roboto), weight 400 for display, 500 for H3, 600 only for prices and labels in tables. Serif (`--serif`: New York / Charter / Iowan Old Style / Georgia / Noto Serif) ONLY for section statements (`.intro`), the italic accent in the home H1, prices and step numerals — one variable, one-line revert.
- Sizes: home H1 clamp 44–84 / 1.02 / −0.035em; inner H1 clamp 38–60; statement H2 clamp 32–56 serif / 1.08; H3 20; body 17/1.65; small 14.
- Container 1200 px, measure 640 px, section padding 120 px (72 px mobile). Radii: panels 32, cards 22, inputs 14, buttons pill. Buttons 56 (lg) / 46 / 38. Primary = navy fill; secondary = 1.5 px navy outline; on deep bands primary = white fill.
- Depth: warm hairlines plus one soft shadow on floating cards and sticky panels. Icons = inline SVG (stroke 1.75).
- Home only: floating bottom CTA pill (Konsultasi + Lihat harga) after the hero, hidden over the closing contacts and footer. Pages with their own bottom bar (service pages on mobile, price list sheet) never show it.

## Pages and section order (deliberately different per page)
- **index** — centred hero (H1 with serif accent, sub, 2 pill buttons, proof facts) → wide photo stage with floating cards (WA message, a real price, the 4 steps) → two paths (Memulai usaha / Produk, perusahaan & proyek) with prices → transparent prices excerpt (table) → who does what (Anda / RAVEND / notaris partner) → 4-step process → CV/PT/PT Perorangan teaser → FAQ excerpt → closing contacts.
- **layanan** — short hero → price list with search + category chips + checkboxes → sticky "Pesanan Anda" summary → how prices work.
- **7 service pages** — breadcrumb hero + sticky order card (variant select, inclusions, exclusions, WA) + section sub-nav; content sections chosen per service (risk ladder for NIB, flow for sertifikasi, KBLI 2025 explainer for perubahan, deliverables + documents for pendirian, permit list for proyek).
- **bentuk-usaha** (new) — 3-question chooser → recommendation → comparison table → UMK criteria.
- **faq** — grouped, left labels. **kontak** — channels + message composer + official contacts. **privasi** (new). **404** (new).

## Interactive features (max 4, all end in wa.me and work without JS)
1. Price list search/filter + order builder → WhatsApp list (layanan).
2. Sticky order card with variant select (service pages) + mobile bottom bar.
3. CV / PT Perorangan / PT chooser (bentuk-usaha).
4. Message composer (kontak).
Intent chips on home are plain links.

## Backend
- `src/build.mjs` generates all pages, `_headers` (CSP with inline-script sha256, HSTS, etc.), and — only when `RAVEND_SITE_URL` is set — canonical tags, `sitemap.xml`, `robots.txt`, absolute OG image.
- `src/server.mjs` (optional, zero deps): static hosting with the same headers + `POST /api/permintaan` (validation, honeypot, rate limit, JSONL log) + `/healthz`. Front end only uses it when built with `RAVEND_LEAD_API`.
- `test/*.test.mjs` with `node --test`.
