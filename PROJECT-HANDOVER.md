# PROJECT HANDOVER — Compass Digital Pool Care landing page

> Read this whole file before touching anything. **Do not restart or rebuild.** Two of the three files are already written; the next job is `script.js`, then QA, commit, push and deploy.

Handover written 2026-12-04, when the previous Claude session stopped part-way through development.

---

## 1. Project overview

A premium, conversion-focused landing page for a **fictional** swimming-pool cleaning and maintenance company. It's a Compass Digital portfolio piece, not a real business. The page has to generate pool-service requests through a multi-step request form that hands off to WhatsApp, with an email fallback.

- **Brand (created):** **Pellucid Pool Care**. Tagline: *"The clear standard in pool care."* Hero headline: "Every Pool. / *A Perfectly Clear* / Standard."
- **Creative direction:** "The Blue Standard": premium resort calm, architectural pool photography, editorial typography, thin technical lines, waterline and lane-line motifs, restrained ripple details.
- **Constraint:** keep it simple. Only `index.html`, `style.css` and `script.js`, plus `assets/`. Vanilla JS. GSAP, ScrollTrigger and Lenis come from a CDN. No frameworks or build step.
- **Honesty rules (from the brief, must keep):** no invented prices, phone numbers, emails, addresses, hours, certifications, statistics, guarantees, chemical or health claims, fake availability or slots, or fake booking confirmations. Before/after images are labelled as illustrative concept imagery. The footer says it's an illustrative concept by Compass Digital.

## 2. Exact current status (where development stopped)

| Item | Status |
|---|---|
| Brand, palette, fonts, layout plan | ✅ Decided (see §5) |
| Photography sourced, licence-checked, optimized | ✅ 30 photos → 60 WebP files in `assets/img/` |
| `assets/og.jpg` (1200×630) and `assets/favicon.svg` | ✅ |
| `index.html` (784 lines, all sections and the full form markup) | ✅ Written, **not yet browser-tested** |
| `style.css` (499 lines, full design system and responsive rules) | ✅ Written, **not yet browser-tested** |
| **`script.js`** | ❌ **NOT CREATED. Development stopped here.** |
| `CREDITS.md` / `ASSETS.md` / `README.md` | ❌ Not created (all data is in §8 below) |
| Browser QA (desktop, 375, 390, tablet, reduced motion, console) | ❌ Not done |
| Git commit / push | Only this handover file is committed (see §11). `index.html`, `style.css` and `assets/` are **untracked local files** |
| Vercel project / deployment | ❌ No `compass-poolcare` Vercel project exists yet |

**Important consequence:** `index.html` loads `script.js?v=1`, which doesn't exist yet. Without it:
- The `.js-motion` class is still added in `<head>` and then removed after 3.5 s if `window.gsap` is missing. GSAP loads from the CDN, so the class **stays** and everything with `[data-reveal]`, `[data-anno]`, `[data-step]`, `[data-hero-line]` and `[data-hero-fade]`, plus `.hero__media` (clip-path), **remains hidden**. `script.js` must animate these in, or remove `js-motion` as a fallback.
- The form, mobile menu, services image stage, before/after slider, tabs and gauge all do nothing.

## 3. File structure (local)

```
org-repos/compass-poolcare/            ← git repo, remote = Compass-Digital-SL/compass-poolcare
├── PROJECT-HANDOVER.md                ← this file (committed)
├── index.html                         ← untracked, complete markup
├── style.css                          ← untracked, complete styles
├── script.js                          ← MISSING, to be written
└── assets/                            ← untracked
    ├── favicon.svg
    ├── og.jpg
    └── img/  (60 .webp: <name>-<large>.webp + <name>-<small>.webp)
```

Local path on the original machine: `/Users/ranjana/Harsha/Projects/Compass digital sample website/org-repos/compass-poolcare`.
Sibling folders in `org-repos/` are other Compass Digital sites (for example `compass-housecleaning`, the "Wrenfold" site). **Don't modify them.** `compass-housecleaning/script.js` is a good reference for the CONFIG, Lenis and form-handoff patterns. Reuse the patterns, not the design.

> ⚠️ If you are on a **different machine**, the untracked files are NOT on GitHub. Only this handover is. Ask the user to copy the folder, or have the original machine commit the files first.

## 4. Sections in `index.html` (all present)

Order and anchor IDs:
1. **Header** `.nav[data-nav]`: logo (SVG ring + waterline mark, "Pellucid / POOL CARE"), links Services, Who We Serve, Our Process, FAQ, a "Request a Service" button, and a mobile toggle `[data-menu-toggle]` that opens `#menu[data-menu]` (hidden).
2. **Waterline gauge** `aside.gauge[data-gauge]`: fixed on the right, desktop ≥1180px only. Items `li[data-gauge-for="top|services|serve|details|process|book|faq"]` plus a fill bar `[data-gauge-fill]`. The JS must set `.is-current` and the fill height, and toggle `.on-dark` over dark sections.
3. **Hero** `#top`: full-bleed `hero-*` image in `[data-hero-media]`, headline lines `[data-hero-line]`, fades `[data-hero-fade]`, a spec card `dl.hero__spec`, CTAs (Request a Pool Service → `#book`, Explore Our Services → `#services`) and an SVG wave into the porcelain section.
4. **Intro** `#intro`: "A beautiful pool starts with *proper care.*" Large villa image with `[data-parallax]` inside `[data-parallax-wrap]`, overlapping detail image, tag chips.
5. **Services** `#services`: a sticky image stage `.svc__stage` with eight `img[data-svc-img=0..7]` and a counter `[data-svc-num]`, plus an ordered list of eight `li.svc__item[data-svc=0..7]`. The JS should mark the active item (`.is-active`) on scroll or hover, swap the stage image and update the counter. On mobile (≤960px) the stage is hidden and `.svc__inline` images show instead. Each item has "Request This Service" `[data-book="<key>"]`.
6. **Who We Serve** `#serve`: five `article.sv` blocks with different layouts: `--hotel` (full-bleed, floating card and inset image), `--villa` (split), `--home` (porcelain band, reversed), `--apt` (wide image with ruled text), `--com` (two images). Then a "From one pool to many" scale row. CTAs carry `data-book` and `data-property`.
7. **Details** `#details` (midnight background): three headline lines `[data-dline]`, "Clear water. / *Careful attention.* / Consistent standards." Six annotated figures `.anno__item--a..f[data-anno]` with A–F markers and captions.
8. **Before/After** `#before-after`: tabs `[data-ba-tab=0..2]` (role=tablist), a slider `[data-ba]` that uses CSS var `--pos`, a hidden full-cover `input[type=range][data-ba-range]`, images `[data-ba-before]` / `[data-ba-after]`, caption `[data-ba-caption]`, and an illustrative-concept note.
9. **Process** `#process` (limestone background): three `li.step[data-step]` with big numerals and a line `[data-steps-line]` (scaleX on desktop, vertical on mobile).
10. **Booking** `#book` (ocean background): sticky intro on the left; the form shell on the right (see §7).
11. **Why it matters** `#why`: sticky lead with a parallax image, plus six numbered points (i.–vi.).
12. **FAQ** `#faq`: ten native `<details>` items (the brief's exact questions, with realistic, editable answers).
13. **Final CTA** `#final`: full-bleed `final-*` image `[data-final-media]`, veil, SVG concentric ripples `.final__ripples`, headline "Your pool deserves *the right kind of care.*", CTAs Request a Pool Service (`#book`) and Contact Our Team (`#contact` = footer).
14. **Footer** `#contact`: brand, description, booking CTA, service links (`data-book` keys), property links (`#sv-hotel` and so on), contact placeholders `[data-cfg="whatsapp|phone|email|area"]`, social placeholders `[data-social="instagram|facebook|linkedin"]`, an outlined "Pellucid" wordmark, the copyright `[data-year]` and the concept disclaimer.

## 5. Design system (keep consistent)

**Palette** (CSS variables in `:root`):
| Var | Hex | Name / use |
|---|---|---|
| `--ocean` | `#082B3A` | Deep Ocean: dark sections, text, nav on scroll |
| `--midnight` | `#103E50` | Midnight Blue: details section, form shell, italic emphasis |
| `--clear` | `#48BFC4` | Clear Water: primary button, accents, markers (controlled use) |
| `--aqua` | `#A8E5DC` | Sunlit Aqua: italic emphasis on dark, labels on dark |
| `--porcelain` | `#F5F8F5` | Porcelain White: main light background |
| `--limestone` | `#D8D5C8` | Warm Limestone: Process section background, inactive numerals |
Plus `#EDF2EF` for the FAQ background. Avoid gradients except photo veils.

**Typography** (Google Fonts, one `<link>` in `<head>`):
- Display: **Newsreader** (300 weight, italic for emphasis `<em>`, opsz axis). Class `.display`.
- Body: **Schibsted Grotesk** 400–600.
- Labels: **Fragment Mono** (`.mono`, `.eyebrow`, numbering, tags).
These were chosen to avoid fonts already used on other Compass sites (Fraunces, Geist, Manrope, Poppins, Archivo, Bodoni Moda, Bricolage, Hanken Grotesk, Instrument Serif, JetBrains Mono, Anybody, Host Grotesk, IBM Plex Mono, Big Shoulders, Overpass, Cormorant, Antonio, Albert Sans, DM Mono, EB Garamond, Onest, Unbounded, Figtree).

**Visual language:** 12-column editorial grids, asymmetry, hairline rules, `Fig. 0X` tags, mono eyebrows with a leading dash, lane-line style borders, a waterline SVG in the logo, concentric ripple rings (logo, handoff icon, final CTA), a hero SVG wave, a faint 12-column grid overlay on the Serve section, and an outlined footer wordmark. Buttons are pills: `.btn--aqua` (primary), `.btn--deep`, `.btn--ghost-light`, `.btn--line`, plus underline `.link-cta`. The CSS for a ripple-on-click span exists (`.btn .ripple`, keyframes `ripple`). The JS needs to inject it.

**Breakpoints:** ≥1180 gauge visible; ≤1100 hero spec card hidden; ≤960 mobile nav, stacked layouts, inline service images, vertical process line; ≤600 phone (full-width buttons, single-column choices, edge-to-edge form shell, tabs scroll horizontally).

## 6. Animation plan (to implement in `script.js`)

Use GSAP 3.13 + ScrollTrigger + Lenis 1.3.4 (the CDN tags are already in `index.html`, all `defer`). Respect `prefers-reduced-motion`: the head script only adds `.js-motion` when motion is allowed. With reduced motion, skip Lenis and the animations. Everything is visible by default without `.js-motion`.
- **Hero timeline:** `.hero__media` clip-path `inset(0 0 100% 0)` → `inset(0 0 0% 0)` (water rising), then set `clipPath:'none'`. **Don't use `clearProps` on clip-path**, because it re-triggers the hidden CSS (lesson from the Wrenfold site). Then `[data-hero-line]` y 110% → 0 with a stagger, and `[data-hero-fade]` opacity → 1. Add a slow scale or parallax on the hero image as you scroll.
- **`[data-split]` headings:** split into words (`.split-word > span` CSS exists) and reveal on scroll. Keep `<em>` italics intact when splitting (walk the child nodes).
- **`[data-reveal]`, `[data-anno]`, `[data-step]`:** fade-up batches (from opacity 0 / y 28).
- **`[data-parallax]` inside `[data-parallax-wrap]`:** image yPercent ≈ −8 → 8 with scrub (the images are 118% tall in CSS).
- **`[data-dline]`:** staggered line reveal in the Details section.
- **`[data-steps-line]`:** scaleX (desktop) or scaleY (mobile) from 0 → 1 with scrub. Set the CSS transform to 1 by default.
- **`.final__ripples` circles:** gentle scale/opacity loop. `[data-final-media]`: parallax.
- Use `gsap.matchMedia()` to simplify on ≤960px: no pinning, lighter parallax.
- Avoid bubbles, cursor effects and heavy ripple shaders (the brief forbids them).

## 7. Booking / request form (markup done, JS not written)

The markup lives in `#book .form-shell`:
- Progress: `ol.progress[data-progress]` with six `li` (classes `is-current`, `is-done`, `aria-current="step"`) and a bar `[data-progress-bar]` (set width = (step+1)/6).
- `form#request-form[data-form][novalidate]` has six `fieldset.step-panel[data-panel=0..5]`. Only panel 0 is visible; the others have `hidden`. Add the `.is-entering` class when showing a panel (CSS keyframes exist).
- Navigation: `[data-prev]` (hidden on step 0), `[data-next]`, and `[data-submit]` (shown only on step 6).
- Error slots: `p.err[data-err="<fieldName>"]`. Set `aria-invalid="true"` on text inputs.

**Fields (`name` → values):**
1. `service` (radio, required): Regular Pool Cleaning (`data-key=regular`), Deep Pool Cleaning (`deep`), Pool Water Maintenance (`water`), Filter & Equipment Care (`equipment`), Pool Tile & Surface Cleaning (`tile`), Scheduled Pool Maintenance (`scheduled`), Hotel / Resort Pool Care (`hotel`), Custom Pool Service (`custom`)
2. `propertyType` (radio, required, `data-key` residential/hotel/resort/villa/apartment/commercial/other); `poolSize` (Small/Medium/Large/Very Large/Not Sure); `poolType` (Outdoor/Indoor/Infinity/Other); `dimensions` (optional text); `condition` (Regularly maintained/Needs deep cleaning/Not sure); `frequency` (One-time/Weekly/Fortnightly/Monthly/Custom). All radios are required except `dimensions`.
3. `propertyName` (opt), `address` (req), `city` (req), `pools` (opt number 1–99), `info` (opt)
4. `date` (req, type=date, set `min` = today in local time), `altDate` (opt, must be ≥ today and ideally different from `date`), `time` (Morning/Afternoon/Flexible, req). No availability or slots are shown, by design.
5. `name` (req), `phone` (req; allow `+`, digits, spaces, `()-`, ≥7 digits), `email` (req, format check), `contactMethod` (WhatsApp/Phone/Email, req), `notes` (opt)
6. Review: render the summary into `[data-summary]`, grouped as sections (`<section><h4>Title <button data-goto="n">Edit</button></h4><dl>…</dl></section>`; the CSS exists).

**Preselection:** every CTA has `data-book` (an optional service key) and an optional `data-property` key. On click: check the matching `input[name=service][data-key=…]` and/or `input[name=propertyType][data-key=…]`, jump the form to step 1 (panel 0), scroll to `#book` (Lenis-aware, offset by the nav height), and close the mobile menu. Mapping used in the HTML: the services list 01–07 maps to its own key; 08 Residential = `regular` + `residential`; Hotels = `hotel` + `hotel`; Villas = property `villa`; Residential = `regular` + `residential`; Apartments = `scheduled` + `apartment`; Commercial = `scheduled` + `commercial`.

**Submission / handoff (required behaviour):**
- Put a `CONFIG` object at the very top of `script.js`:
  ```js
  const CONFIG = {
    businessName: 'Pellucid Pool Care',
    whatsappNumber: '',   // international digits only, e.g. '94771234567'. Empty = demo: wa.me asks the visitor to choose a chat
    email: 'requests@pellucid-pools.example', // PLACEHOLDER, cannot receive mail
    emailIsPlaceholder: true,
    bookingEndpoint: '',  // optional future backend (POST JSON). If set, use it and show success only after a 2xx response
    phoneDisplay: '', serviceArea: '',
    social: { instagram: '', facebook: '', linkedin: '' }
  };
  ```
- On submit: validate every step (jump to the first invalid one), then set a `submitting` flag, disable `[data-submit]` and change its text to "Preparing…" (prevents duplicates). Build a plain-text summary message. Open `https://wa.me/<number>?text=<encoded>` (or `https://wa.me/?text=` with no number) via `window.open` inside the submit handler.
- Then hide the form and progress, and show `[data-handoff]` (focus it). Text must be honest: *"Your request is ready to send. We've opened WhatsApp with your request pre-filled. It's only delivered once you press send in WhatsApp."* If `window.open` returns null (popup blocked), say so and point to the button.
- Set `[data-wa-link]` href to the WhatsApp URL and `[data-mail-link]` to `mailto:CONFIG.email?subject=…&body=…`. `[data-copy]` copies the text (`navigator.clipboard`, with a textarea fallback). `[data-cfg-note]` shows the demo-config notice (no WhatsApp number set; the email is a placeholder `.example` address). `[data-restart]` resets the form and returns to step 1.
- **Never** show "booked/confirmed". The `.handoff__next` copy (already in the HTML) says the team will contact the visitor to confirm availability and pricing.
- Footer `[data-cfg]` / `[data-social]`: if CONFIG is empty, show a dashed placeholder text (class `.is-placeholder`, CSS exists) and prevent navigation. `[data-year]` = the current year.

## 8. Assets: photography, sources and licences

All photos come from **Unsplash**. Each photo page was opened individually on 2026-12-04 and showed **"Free to use under the Unsplash License"** (not Unsplash+). The Unsplash License allows commercial use without permission; credit is a courtesy. Images were downloaded from `images.unsplash.com`, stripped and converted to WebP (q≈72–74) at two widths. **Create `CREDITS.md` from this table and `ASSETS.md` from it plus the sizes.**

| File prefix (sizes) | Role / placement | Photographer | Unsplash ID |
|---|---|---|---|
| `hero` (2400, 1200) | Hero; source of og.jpg | Fabio Fistarol | qai_Clhyq0s |
| `final` (2400, 1200) | Final CTA background | Alex Korolkoff | _6ROq_LmdkM |
| `intro-villa` (1600, 800) | Intro, large image | Avi Werde | hHz4yrvxwlA |
| `intro-edge` (1200, 700) | Intro, detail image | Thom Milkovic | 5SwspdVXuO4 |
| `svc-regular` (1400, 700) | Service 01 (man skimming with a pole) | Karl Joshua Bernal | z183EqFxuTw |
| `svc-deep` (1400, 700) | Service 02 (person on ladder, drained pool) | Emmanuel Black | 2fQwMWzRxFA |
| `svc-water` (1400, 700) | Service 03 | Tomi Saputra | cm7KY1a2nHo |
| `svc-equipment` (1400, 700) | Service 04 and Details E (pumps/pipes) | IYYM IYYM | KWZMx4T8Y1k |
| `svc-tile` (1400, 700) | Service 05 (mosaic tiles) | Clark Tai | nq18MYhxdGs |
| `svc-hotel` (1600, 800) | Service 07 | Nico Smit | DU0weS-Yxhs |
| `svc-home` (1400, 700) | Service 08 | Salman Saqib | F1q1V0TOuYE |
| `serve-hotel` (2000, 1000) | Hotels & Resorts, full-bleed | Steve Adams | 7oDx6cKf3-8 |
| `serve-hotel-2` (1200, 700) | Hotels inset (white infinity pool) | Éric Deschaintre | alSZkWagD54 |
| `serve-villa` (1800, 900) | Villas | Shawn | A7Z5U6LyacA |
| `serve-home` (1800, 900) | Private residential | asd asd | 8iDJxbmx2Bc |
| `serve-apartment` (1800, 900) | Apartments | allPhoto Bangkok | nI4aC1kaTRc |
| `serve-commercial` (1400, 700) | Commercial (indoor glass roof) | Beyond The Bay | UjpQrNbVV8E |
| `serve-commercial-2` (1400, 700) | Commercial (loungers) | NATHAN MULLET | gxFc9OA09es |
| `detail-surface` (1200, 700) | Details A, water surface | engin akyurt | 1DwI4LgorCc |
| `detail-ladder` (1200, 700) | Details B, floor & walls | Juan Patlan | 396YH2K1IV4 |
| `detail-edge` (1200, 700) | Details C, edges & tiles | Brianna Lengacher | dnAh16blVUk |
| `detail-cleaner` (1200, 700) | Details D, automatic cleaner (no visible brand) | Zhiqiang Wang | uWB32BEOnuw |
| `detail-skim` (1200, 700) | Details F, person with net | Osama Alrowhani | LDNTUB4fjCQ |
| `ba1-before` (1600, 800) | B/A 1 before (green pool, deck) | Dina Badamshina | i-PDpb2VA2s |
| `ba1-after` (1600, 800) | B/A 1 after and Service 06 (clear corner, deck) | Alexander Lunyov | GgDMw4FLZPI |
| `ba2-before` (1600, 800) | B/A 2 before (grimy wall/waterline) | Ian Talmacs | KvIPGhVXeoI |
| `ba2-after` (1600, 800) | B/A 2 after (clean tile/travertine) | Greg Rivers | vjDNS_9p6ww |
| `ba3-before` (1600, 800) | B/A 3 before (neglected pool, trees) | Merio09 | t1eRCcmCYAQ |
| `ba3-after` (1600, 800) | B/A 3 after (house with clear pool) | Wes Fischer | g39p1kDjvSY |
| `why` (1600, 800) | Why section (infinity edge and sea) | Blogging Guide | 9l0DutXTo5o |

Photo page URL = `https://unsplash.com/photos/<ID>`. The full-size originals were in a temporary scratchpad and may be gone; re-download from `https://images.unsplash.com/...` if needed. Branded robotic-cleaner promo shots (for example "Aiper") were deliberately **rejected**.

Before/after tab captions for the JS (`[data-ba-caption]`, and update both images' alt text when switching tabs):
- 0 Routine clean: ba1, *"A pool needing routine cleaning, beside a freshly cleaned pool with a similar timber-deck edge."* (already in the HTML)
- 1 Tiles & waterline: ba2, e.g. *"A stained, neglected pool wall and waterline, beside clean tiles and coping."*
- 2 The pool area: ba3, e.g. *"A neglected pool area, beside a well-kept residential pool."*

## 9. Dependencies

- Google Fonts: Newsreader, Schibsted Grotesk, Fragment Mono.
- `https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js`
- `https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js`
- `https://cdn.jsdelivr.net/npm/lenis@1.3.4/dist/lenis.min.js` (the CSS has the `.lenis` helper rules)
- Cache-busting: `style.css?v=1` and `script.js?v=1`. Bump them after edits.
- SEO and Open Graph metadata are done; `og:url`/canonical point to `https://compass-poolcare.vercel.app/` (the expected Vercel URL; confirm after deploying).

## 10. Known issues / risks

- `script.js` is missing (see §2). It's the critical blocker.
- No visual QA has been done at all, so layout bugs are possible (for example the `sv__inset` overlap on the Hotels block, the mobile hero crop, the `.anno` grid on tablets, and the `--pos` slider).
- `.steps__line span` defaults to `scaleX(1)`. On mobile it's vertical, so animate scaleY there.
- On narrow screens `.svc__inline` for service 01/02 are portrait sources cropped to 16:10; check the crop (consider `object-position`).
- The `.book::before` gradient is unused (opacity 0) and harmless.

## 11. GitHub

- Repository: **https://github.com/Compass-Digital-SL/compass-poolcare** (org `Compass-Digital-SL`, public). It was **empty** before this handover.
- Branch: `main`. The first and only commit contains **only `PROJECT-HANDOVER.md`**. `index.html`, `style.css` and `assets/` are untracked, uncommitted local work. They were intentionally left out of the commit because they're unfinished and untested.
- Push account: GitHub user **`harshawalisundara97`** via SSH alias `git@github-personal:Compass-Digital-SL/compass-poolcare.git` (this is the configured `origin`). **Never** use the `harshadrpaw` account or the `github-company` alias. Never force-push, create other repos or change visibility. `gh` CLI's active account may be `harshadrpaw`; don't use `gh` to push.
- Commit message trailer used: `Co-Authored-By: Claude …`

## 12. Vercel

- Not deployed yet. **No `compass-poolcare` project exists** in team scope `nuvira2` (checked with `vercel project ls --scope nuvira2`).
- The established method for Compass sites (Hobby plan, no Git integration): from the repo folder, run `vercel link --yes --scope nuvira2 --project compass-poolcare` (creates the project if it doesn't exist; verify no duplicate first), **delete the auto-created `.env.local`** (an OIDC token that isn't needed), make sure `.vercel/` isn't committed (add a `.gitignore` with `.vercel` and `.env*`), then run `vercel deploy --prod --yes --scope nuvira2`. Verify `https://compass-poolcare.vercel.app` loads, all images return 200, and the console is clean.
- Don't touch other Vercel projects, billing or plans.

## 13. Testing done so far

- Each photo licence was verified on its Unsplash page; all are free.
- Downloads and WebP conversion succeeded (60 files, ~8.2 MB total).
- Nothing else has been tested: no browser render, no console, no responsive check.

## 14. Exact next steps

1. `cd org-repos/compass-poolcare` and run `git status`. Confirm `index.html`, `style.css` and `assets/` exist (untracked). **Don't delete or regenerate them.**
2. Write `script.js` following §6 and §7 (CONFIG at the top, Lenis + ScrollTrigger, hero timeline, split reveals, parallax, nav scrolled/hidden state and mobile menu with Escape/close-on-link, active nav link, gauge, services stage, before/after slider with tabs (arrow-key navigation) and pointer/keyboard via the range input, process line, button ripple, form steps, validation, summary, WhatsApp/email handoff, copy, restart, footer CONFIG placeholders, year).
3. Preview locally. The original machine has `.claude/launch.json` config `"org-repos"` (python http.server on port 4174 serving `org-repos/`), so open `http://localhost:4174/compass-poolcare/`.
4. QA at 1440, 1024 (tablet), 390 and 375: no horizontal overflow (`document.documentElement.scrollWidth === innerWidth`), all images load, fonts load, no console errors, every `[data-book]` CTA preselects correctly, validation, summary accuracy, WhatsApp URL correctness, no false confirmation, reduced-motion (emulate) shows all content, and the menu works.
5. Add `CREDITS.md`, `ASSETS.md`, a short `README.md` (how to set CONFIG) and `.gitignore` (`.vercel`, `.env*`, `.DS_Store`).
6. Commit to `main` and push to `origin` (org repo). Verify on GitHub (`git ls-remote origin`, or browse the repo).
7. Deploy with Vercel as in §12. Verify the production URL. Update `og:url`/canonical if the domain differs.
8. Final report to the user: brand, visual identity, sections, services, form functionality, how requests are delivered (WhatsApp prefilled message; email fallback placeholder), missing business details (WhatsApp number, email, phone, service area, socials, real backend), repo URL, commit hash, Vercel project name, live URL, and QA results.
