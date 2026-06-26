# Tech Wizards — Design System

A warm, playful design system for **Tech Wizards** — a friendly, down-to-earth IT-support business serving the Greater Wellington region (New Zealand). The brand's signature move is treating tech support as **everyday magic**: "wizards" who make slow computers fast, banish viruses, and rescue lost data, wrapped in a reassuring, affordable, human voice. The system pairs a **wizard-purple + sparkle-gold** palette with friendly rounded shapes and light magical flourishes (✨ sparkles, a quill feather, "night sky" dark sections) — magical enough to be memorable, clean enough to be trusted with your devices.

---

## Sources

- **Live site:** https://www.techwizards.co.nz (Squarespace)
- **Scrape used to build this system:** `uploads/techwizards.co.nz_.2026-06-03T20_58_12.545Z.md` / `.json` — page content, testimonials, services, and image URLs.
- **Brand imagery localized into `assets/`** (downloaded from the Squarespace CDN, resized):
  - `assets/tw-nebula.jpg` — the brand's **cosmic nebula starfield** (black→purple→magenta). On the live site this is the hero/section background; here it backs every dark "night sky" band.
  - `assets/tw-feather.webp` — the brand's **white quill-and-inkpot** illustration, used as a decorative watermark.
  - Original CDN sources (for reference / re-download):
    - Nebula: `https://images.squarespace-cdn.com/content/v1/6683389cb0f1a371708ef572/e8f6b862-a82f-4f59-9f9c-b93ad0ed12d1/Untitled+design+%2832%29.png`
    - Feather: `https://images.squarespace-cdn.com/content/v1/6683389cb0f1a371708ef572/c32255f4-fffc-4abc-85b3-0b011fcb7715/feather.png`
    - Social lockup: `http://static1.squarespace.com/static/6683389cb0f1a371708ef572/t/68a3fb24a33a391eb34660cd/1755577124068/Untitled+design.png`

> ⚑ **Important caveats.** The scrape carried **content + image URLs only — no colors or fonts.** So the **palette and type pairing in this system are a considered first pass**, chosen to fit the brand's voice, *not extracted from the live site*. The scrape's "logo" image (`(32).png`) turned out to be the brand's **nebula background**, not a wordmark — there is **no clean logo file** in the scrape, so the lockup uses a local wizard-hat emblem (`assets/wizard-mark.svg`) + a Cinzel "Tech Wizards" wordmark. The authentic **nebula + feather** imagery *is* localized and used throughout. ⚑ If your real brand uses different colors/fonts, or you have the official logo, share them and I'll re-derive the palette and drop the logo in.

---

## Brand context

**Who:** Tech Wizards — in-home, remote, and small-business IT support, Greater Wellington, NZ. Contact: info@techwizards.co.nz · 022 393 0789.

**What they do (their three service families):**
1. **Tech Support & Optimisation** — computer tune-ups & speed-ups, virus removal & antivirus, cybersecurity & data protection, software updates & system optimisation.
2. **Devices & Platforms** — Windows, Mac, iPhone/iOS & Android; iCloud, Google, Microsoft 365, email setup & troubleshooting.
3. **Internet & Business Tools** — slow-internet fixes, POS & EFTPOS setup, Google Ads & SEO, creative & cloud services, website & graphic design, data recovery & backups.

**How they show up:** in-home ("coming to your door"), remote assistance, and small-business support. Their proof is a wall of genuine **★★★★★** testimonials praising punctuality, friendliness, fair pricing, and getting it sorted — often naming the wizard by name (e.g. Andre).

**Positioning:** affordable, quality tech help "for anyone and everyone." Friendly experts, not intimidating geniuses. The magic theme makes a stressful errand (broken tech) feel approachable and even delightful.

### Surfaces represented
- **Marketing website** — the only surface. Recreated in `ui_kits/marketing-site/`: homepage (hero + services + testimonials + CTA), services & pricing, and the "Summon a Wizard" contact form. No app, no docs.

---

## Content fundamentals

How Tech Wizards writes.

**Voice — friendly, down-to-earth, gently magical.** Warm and reassuring, never jargon-y or intimidating. Real quotes from the site: the wizards have "a passion for helping people and a magical touch with technology," offering "exceptional and affordable tech support with our friendly, down-to-earth wizards."

**The magic metaphor is the throughline.** Tech tasks become spells: section headed **"Our Magical Services,"** the sign-off **"Spells, potions… and much more! ✨,"** the contact CTA **"Summon a Wizard!"** Keep the wizard framing playful and light — it sits *on top of* plain, honest descriptions of real work ("We'll speed up your computer, remove viruses, back up your data, and secure your system").

**Person — "we / our wizards" + "you / your."** Collective, human, hands-on. Wizards are sometimes named (Andre) — it's personal and local, not corporate.

**Casing — Title Case headings, sentence-case body.** Headings like "Our Magical Services," "Tech Support & Optimisation." Body in normal sentences.

**Spelling — New Zealand English.** "Optimisation," "-ise" endings. Keep it.

**Emoji — yes, sparingly and on-theme.** ✨ (sparkles) for magic, **★** for reviews. This is a real difference from buttoned-up brands: a sparkle is on-brand here. Don't overdo it — one ✨ as a flourish, not a confetti of emoji.

**Social proof is central.** Five-star testimonials carry the page. Real, specific, gushing-but-believable. Lead with them; they do the selling.

**Vibe:** the friendly neighbourhood wizard who shows up on time, fixes your laptop, explains it kindly, and charges a fair price. Reassuring competence with a wink of magic.

---

## Visual foundations

> First-pass direction (not extracted from the live site). The goal: **balanced** — IT-support trust first, with light magical touches.

**Palette — amethyst, sparkle-gold, midnight, with a teal tech wink.**
- **Wizard purple / amethyst** (`--primary` #5e2e8f) is the brand colour — primary buttons, links, the emblem. Magical, premium, friendly.
- **Sparkle gold** (`--accent-gold` #e2a93b) is the accent — stars, sparkles, small highlights, the ✨ energy. Used scarcely, for shine.
- **Tech teal** (`--accent-teal` #2ba8a0) is a secondary accent — status dots, the "online/available" wink, the occasional tag.
- **Midnight indigo** (`--surface-night` #1b1430) is the "night sky" dark surface — footer, the hero/CTA magical bands, where sparkles glow.
- Light floor is a **near-white with the faintest lilac tint** (`--canvas` #fbfafe); cards sit one step into lilac (`--surface-card` #f2eefa). Text is a deep purple-black (`--ink` #1c1633), never pure black.

**Type — friendly display + clean body + a spellbook flourish.**
- **Bricolage Grotesque** (substitute) for headings — characterful and warm without being childish, weights 600–700.
- **Inter** for body and UI — readable, trustworthy.
- **Cinzel** (substitute) reserved for the **wordmark and rare magical flourishes** (e.g. "Summon a Wizard") — its classical, spellbook-engraved feel adds the wizard wink. Use it tiny and sparingly; it is not a body or heading face.

**Shapes — rounded and friendly.** Radii are softer than a typical SaaS: 10px buttons/inputs, 16px cards, 22px hero containers, pill badges. Roundness signals approachability.

**Cards.** Light lilac fill (`--surface-card`) or white with a 1px lilac hairline, generous padding, and a **soft purple-tinted shadow** (`--shadow-md`) for a gentle lift. On dark bands, cards are `--surface-night-elevated` with a faint light border. Corners always rounded (16px).

**Depth — soft, warm shadows (not flat).** Unlike a stark editorial system, Tech Wizards uses **gentle, purple-tinted drop shadows** to feel friendly and tactile. Primary CTAs can carry a subtle magical glow (`--shadow-glow`). Keep shadows soft and low-contrast; never harsh.

**Backgrounds & motifs.** The brand's signature texture is its own **cosmic nebula** (`assets/tw-nebula.jpg`) — a black→purple→magenta starfield used behind every dark "night sky" band (hero, CTA, contact, footer), with a dark scrim for legibility. The **white quill-and-inkpot** (`assets/tw-feather.webp`) appears as a low-opacity watermark. Light sections stay clean solid fills. Scattered ✦ sparkle accents add shimmer. No heavy gradients, no grain.

**Imagery vibe.** Warm and friendly. The brand's own imagery is playful illustration (wizard hat, feather quill, sparkles). Photography, where used, would be approachable and local. Avatars/review marks crop to circles.

**Hover & press.** Friendlier than minimal: buttons lift slightly and deepen colour on hover (primary → `--primary-active`), press settles down 1px. Cards lift on hover with a slightly stronger shadow. Links underline on hover. Motion is gentle (150–200ms ease), never bouncy or flashy.

**Borders & hairlines.** 1px lilac hairlines (`--hairline` #e7e1f2) on light surfaces; softer within a band. On dark, a faint white border at low alpha.

**Layout.** Max content width ~1180px, centered. Section rhythm ~88px. Hero is a content-left / illustration-right split that stacks on mobile. Services in a 3-up card grid; testimonials in a responsive grid/carousel; pricing as friendly tier cards. A midnight footer closes the page with a sparkle.

---

## Iconography

**Approach.** The real site is icon-light and leans on **emoji (✨), ★ star ratings, and playful illustration** (wizard hat, quill feather, sparkle dividers) rather than a formal UI icon set. For the UI kit we add clean **line icons** to label services and actions.

**Icon source / substitution.** No icon set was provided, so this system substitutes **[Lucide](https://lucide.dev)** (CDN) — and Lucide is an unusually good fit here: it ships `wand-sparkles`, `sparkles`, `feather`, `star`, `wand-2`, plus all the practical tech icons (`monitor`, `wifi`, `smartphone`, `shield-check`, `hard-drive`, `mail`, `phone`, `map-pin`). Stroke style is ~2px rounded — friendly and consistent with the brand. **⚑ Flagged substitution** — swap if the brand adopts a different set. Don't hand-draw icons.

**Emoji.** Used, on-theme and sparingly: **✨** for magic/flourishes, **★** for reviews. Acceptable here (unlike most brands).

**The brand mark.** The scrape contained **no clean logo file** (its apparent "logo" was the nebula background). The UI lockup therefore uses `assets/wizard-mark.svg` — a clean local **wizard-hat + sparkle** emblem in the brand colours (`-light.svg` for dark surfaces) — beside a Cinzel "Tech Wizards" wordmark. **⚑ Export the official logo and drop it into `assets/` to replace the emblem.** The authentic **nebula** and **feather** brand imagery *are* localized and used throughout.

---

## Files in this system (index)

| Path | What it is |
|---|---|
| `README.md` | This file — context, content + visual foundations, iconography, index |
| `SKILL.md` | Agent Skill manifest — makes this folder usable as a Claude Code skill |
| `colors_and_type.css` | All tokens (color, type, spacing, radius, shadow) as CSS variables + semantic type classes. **Import in every artifact.** |
| `assets/wizard-mark.svg` | Local wizard-hat emblem (lockup) — ⚑ replace with official logo |
| `assets/wizard-mark-light.svg` | Emblem variant for dark/night surfaces |
| `assets/tw-nebula.jpg` | **Real** brand nebula starfield — backs all dark bands |
| `assets/tw-feather.webp` | **Real** brand quill-and-inkpot illustration (watermark) |
| `preview/` | Specimen cards rendered in the Design System tab (colors, type, spacing, components) |
| `ui_kits/marketing-site/` | High-fidelity recreation of the Tech Wizards site — `index.html` + JSX components |

### UI kits
- **`ui_kits/marketing-site/`** — homepage (hero, services, testimonials, CTA), services & pricing, and the "Summon a Wizard" contact form. Open `ui_kits/marketing-site/index.html`.

---

## Iterating on this system

1. Use the CSS variables in `colors_and_type.css` — never inline hex.
2. Purple + gold + teal on light, with midnight "night sky" dark bands. Keep gold scarce (it's shine, not fill).
3. Bricolage for headings, Inter for body, Cinzel *only* for the wordmark / rare magical flourishes.
4. Light magical touches — a sparkle, a feather, a "Summon a Wizard" — over heavy theming. Trust first.
5. Friendly + rounded: soft shadows, 16px cards, gentle hover lifts.

### Known gaps / caveats
- **Palette + fonts are a first pass**, not extracted (the scrape had no color/font data). Confirm or correct.
- **No clean logo file** was available — lockup uses a local wizard emblem + wordmark. Send the official logo to drop in.
- **Icons substituted** with Lucide. Confirm against any real set.
- Copy in the kit is written *in the brand voice* and reuses real testimonials/services from the scrape, but headlines and **all prices are illustrative**.
