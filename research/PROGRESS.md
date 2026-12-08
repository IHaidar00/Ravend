# RAVEND rebuild: progress (v9 done 2026-12-08)

Task from the user: study at least 100 company websites in depth (scroll, click menus, FAQ, pricing, order flows), turn the findings into a skill, then rebuild the RAVEND site from scratch (UI, UX, backend). Work autonomously.

## Research (done)
- Field notes: `research/notes.md` (study entries + technical probe + key takeaways).
- Honest depth tiers (rebuilt from notes.md on 2026-12-08; see the skill's `references/study-sources.md`): **105 companies**.
  - Tier A, deep: 29 = 23 where controls were used (menus, tabs, toggles, calculators, flows) + 6 studied across several pages only (Linear, Vercel, Mercury, Shopify, Revolut, DocuSign).
  - Tier B, one page scrolled to the footer: 66.
  - Tier C, partial: 6 read behind a modal, 4 only a 404 page.
  - Pass 3 (formation analogues) stopped after 2 of 14 planned sites (Osome, Sleek) when the owner asked for the Osome-style redesign.
- Technical probe (head tags, JSON-LD, headers, forms, third parties) on 9 legal/ID analogues.
- Not done: mobile (390 px) capture of reference sites; Chrome window would not resize.

## Skill (done)
`~/.claude/skills/pro-service-website/` (SKILL.md + references + `scripts/check_site.mjs`).

## Old version backups (v5, v6, v7) were moved to the macOS Trash on 2026-12-08 at the owner's request.

## Site v9 (done 2026-12-08): "kertas & cap", RAVEND's own visual language
- Owner asked (in order): lighter blue like Osome + more colours that harmonise + only one consult button + "creative titik"; then no AI defaults (own drawings/symbols, no rounded boxes/pills, no default fonts), fonts with usage rules, "lively, ada jiwanya, ada rasanya"; and everything recorded in the skill.
- v8: Adobe Color Square + Triad red from #2E73FF (amber = mascot beak); colour-coded services; receipt price list; floating pill, hero WA button, "Tanya dulu" and closing consult blocks removed.
- v9: hand-drawn SVG art in src/art.mjs (raven mascot that blinks, hero scene with stamp + seal, raven characters in service drawings, step drawings, doodles); hand-drawn UI marks; Fraunces + Bricolage Grotesque self-hosted (OFL, user approved the download); square sheets, stamp buttons, folder tabs; stock photo removed from all pages and from the CSP.
- Checked: all 14 pages at 375 px and 1280 px (no overflow), home and a service page at 1024 px, fonts loaded in the browser and in the artifact, tests 9/9, check OK.
- Skill updated: owner-feedback.md, own-visual-language.md, palette worked example 2, anti-patterns (AI-default look), QA pitfalls; SKILL.md procedure rewritten.

## Site v7 (superseded): light "paper and ink" style after osome.com
- Owner asked: "ganti style… aku suka style osome… warna putih cakep… kreasikan sebebasmu". DESIGN.md has the v7 tokens.
- v7.1: palette rebuilt in Adobe Color (Complementary + Shades from #28386C) after the owner said the colours didn't match; rule added to the skill (palette from a harmony tool is required).
- v7.2: harmony made visible: hero photo as navy monotone (photo was 56% blue-teal), process section on lilac #E3E7F4; mobile contact button fixed; chip row overflow at 375 px fixed.
- Also fixed: selected price-list rows collapsed (class `.sel` collided with the select style); ministry name Kemenkumham → Kementerian Hukum.

## Site v6 (superseded by v7 style; structure and features kept)
- Generator: `src/data.mjs` → `src/build.mjs` → 14 html pages + `_headers`. See `README.md` and `DESIGN.md`.
- Features: price list with search, category chips and order builder → WhatsApp; sticky order card per service; CV / PT Perorangan / PT 3-question chooser with "Sekilas" side panel; contact message composer. All end in wa.me and work without JS.
- Optional backend: `src/server.mjs` + `src/lead.mjs` (POST /api/permintaan, validation, honeypot, rate limit, JSONL). Not deployed.
- Checks: `npm run check` OK (14 pages), `npm test` 9/9.
- Published to the private artifact https://claude.ai/artifact/JkrvFdVrJxYwPumQoiaWmp (latest v7.2 version 1796702861-dc74), checked in Chrome: menus, page navigation, search, order summary, quiz, contact page.

## Open (user's call)
- Domain and hosting (then build with `RAVEND_SITE_URL`).
- Whether to deploy the lead server.
- Pages without content yet: Tentang, Testimoni, Artikel (need real material from the user).
