# MVITE — Luxury Digital Wedding Invitation Template (Revised Plan)

A commercial, reusable **React + TypeScript** digital wedding invitation template engineered for **MVITE** so every new client invitation is created solely by editing configuration values and swapping local photo or audio files—without modifying any React component code—and packaged for offline-capable local installation as a single compressed ZIP archive.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> This revision aligns all Phase 1 confirmations with your **MVITE — Final Project Requirements**, including local font/asset bundling, muted-by-default audio behavior, and final single-ZIP project delivery.

- **Opening Gate Choreography**: On tap, the glossy burgundy monogram wax seal lifts, the ivory lace envelope flap unfolds upward, the invitation card rises cleanly, and the page transitions smoothly into the Hero Collage (`prefers-reduced-motion` yields an immediate, gentle fade).
- **Zero AI-Generated Imagery (100% Verified CC0 Stock Assets)**: Every photographic and stationery material asset is sourced from verified **Creative Commons Zero (CC0 1.0)** stock repositories, downloaded and bundled locally into the project so the template runs offline with zero external CDN failures and zero third-party redistribution restrictions.
- **Audio Behavior (Optional, Muted by Default, Disabled Until Configured)**: No audio ever autoplays before user interaction. When `music.audioUrl` is empty, audio UI controls remain hidden/disabled; once a client supplies an audio file path, the player mounts **muted/paused by default** with crisp play/pause controls on both the vinyl record label and a discreet floating audio toggle.
- **Starter Copy & Section Toggles**: Ships with refined English editorial copy, **Schedule** enabled (`showSchedule: true`), and **Dress Code** fully built and styled yet toggled off initially (`showDressCode: false`) in the client configuration so it can be enabled in one boolean flip.
- **Deliverable Package**: The completed React application, locally bundled CC0 assets, locally bundled open-source fonts (`@fontsource`), configuration files, README guide, and full asset/license register will be packaged into a single compressed `.zip` archive runnable immediately via `npm install && npm run dev`.

---

## 1. Overview & Core Concept

- **What It Does**: Translates luxury physical wedding stationery—floral-lace envelopes, embossed burgundy wax seals, calla-lily letterpress cards, pewter baroque frames, satin evening gloves, and draped burgundy silk—into an interactive, mobile-first React invitation driven cleanly by two separate configuration modules.
- **Target Audience**: Wedding guests opening invitations primarily on smartphones, alongside MVITE template operators customizing invitations across multiple client deliveries.
- **Key Value**: Full zero-code customization per couple, strict zero-green tonal discipline, automatic runtime validation for dates/URLs/missing images, and legally audited CC0 stock photography safe for commercial multi-client template resale.

---

## 2. User Experience & Visual Design

### Reference-to-Section Mapping

Every section is mapped faithfully to your attached visual references in exact sequence:

1. **Section 0 — Opening Gate** *(Reference 7)*: Deep burgundy dark-rose velvet canvas (`#2a060d`), double-oval champagne-gold monogram crest, tracked uppercase `"WE ARE GETTING MARRIED!"`, calligraphic couple names, realistic ivory floral-lace envelope with scalloped flap, and centered glossy burgundy wax seal embossed with the couple's initials above `"TAP TO OPEN"`.
2. **Section 1 — Hero Collage** *(Reference 5, strictly zero green)*: Centered `"PLEASE JOIN US"` header above the exact six-object layered arrangement:
   1. Ornate antique silver/pewter baroque frame (`#a9a39b`) centered in the rear plane.
   2. Tilted 3-frame warm-sepia couple photo strip on the upper left.
   3. Tilted ivory embossed calla-lily card on the upper right with oval monogram, `"SAVE THE DATE"`, and couple names.
   4. Ornate ivory lace oval photo frame on the lower left displaying a couple portrait.
   5. Classic black vinyl record on the lower right with a circular couple-photo center label (becoming an interactive play/pause control only when an audio file is configured).
   6. Scalloped **burgundy** heart badge embossed in **champagne gold** with the wedding date (replacing the olive/green badge and stems from the reference with zero green anywhere).
   Followed below the collage by the formatted date, large script venue title, street address, and ceremony time.
3. **Section 2 — Welcome** *(Reference 3, left deckled card)*: Textured ivory embossed stationery card featuring the hosts' line and editable invitation message in refined book serif, accented by one realistic deep-burgundy anthurium graded strictly in oxblood/burgundy tones.
4. **Section 3 — Countdown** *(Reference 3, middle countdown)*: Deep burgundy velvet backdrop presenting Days, Hours, Minutes, and Seconds in crisp ivory serif tabular figures (`tabular-nums`), dynamically calculated against the configured ISO event datetime and IANA timezone.
5. **Section 4 — Location** *(References 4 & 6)*: Rich draped burgundy satin fabric wave beneath a realistic burgundy satin gloved hand holding a textured ivory venue card containing venue name, address, warm-sepia venue photo, and a subtle `"View Location"` external map link (`target="_blank" rel="noopener noreferrer"`).
6. **Section 5 — Schedule** *(Reference 3, middle itinerary — enabled by default, toggleable)*: Deep burgundy stationery card bordered by a double ivory hairline frame and centered vertical timeline dynamically generated from the client's schedule array (event time, title, and minimal ivory line icon).
7. **Section 6 — Dress Code** *(Reference 3, lower dress code — fully built, disabled initially via config toggle)*: Ivory deckled-edge paper card with editable dress code title, short note, configurable color swatches constrained to approved palette aesthetics, overlapping burgundy scalloped tag, and realistic champagne-gold tassel.
8. **Section 7 — Closing & Footer** *(Reference 4, right screen & silk texture)*: `"With love"` script closing, embossed burgundy wax seal, optional contact line, couple names, and wedding date seated above a rich burgundy silk fabric footer displaying MVITE's credit line and champagne-gold social line icons (TikTok, Instagram, Facebook) with soft ivory hover transitions.

> [!NOTE]
> **Excluded Sections**: No separate Gallery section, Gifts/Registry section, RSVP form, guest count fields, or backend submission logic exist anywhere in the project.

### Visual Identity & Locked Palette

- **Strict 6-Color Palette (Zero Green / Olive)**:
  - Dominant Deep Burgundy / Oxblood: `#2a060d`
  - Secondary Burgundy: `#5c1426`
  - Ivory Paper: `#f4efe6`
  - Warm White: `#faf7f1`
  - Champagne Gold: `#c9a87c`
  - Subtle Silver / Pewter: `#a9a39b`
- **Unified Warm Sepia Pipeline**: Every couple and venue photo passes through a consistent photographic CSS filter and oxblood shadow glaze—producing warm brown-ivory monochrome, oxblood-leaning shadows, fine film grain, natural skin tones, and zero green casts.
- **Locally Bundled Typography (SIL Open Font License)**:
  - *Calligraphic Script*: `Pinyon Script` (bundled locally via `@fontsource/pinyon-script`) for couple names, venue title, and `"With love"`.
  - *Editorial Display & Labels*: `Cormorant Garamond` (bundled locally via `@fontsource/cormorant-garamond`) for headings, tracked uppercase stationery captions, and tabular countdown numerals.
  - *Body Prose*: `Lora` (bundled locally via `@fontsource/lora`) for invitation wording, venue addresses, and schedule details, paired with `clamp()` scaling and `text-wrap: balance`.
- **Responsive Design & Motion**: Mobile-first portrait composition (`375px`–`430px`) centered gracefully inside a framed editorial column on `1440px` desktop screens over a seamless deep burgundy textured backdrop. Subtle GPU-composited (`transform`, `opacity`) reveals, gentle parallax, silk shimmer, and full `prefers-reduced-motion` support.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Pure Static React Architecture & Local Asset Bundling**:
  - *Chosen Approach*: Bundle all CC0 stock images locally inside the project assets folder and bundle all fonts via `@fontsource` packages rather than relying on external CDNs or Google Fonts links at runtime.
  - *Why*: Guarantees the extracted ZIP runs identically offline or locally after `npm install`, prevents broken external image links, and ensures every asset stays locked inside the project boundary.
  - *Trade-Off*: Slightly larger ZIP archive size (~3–5 MB total including optimized imagery and `.woff2` fonts), in exchange for zero runtime network dependency.
- **Decision 2 — Photorealistic Composite Stationery Without AI Generation**:
  - *Chosen Approach*: Layer real CC0 photographic textures (velvet, red silk, antique lace, baroque frame, dark roses, deckled paper, vinyl, anthurium) with multi-stop CSS specular lighting, realistic drop shadows, and crisp SVG/HTML structural masks for dynamic text (monograms, dates, swatches).
  - *Why*: Achieves tactile physical realism without generating AI visuals, while letting client initials, dates, and dress code swatches update dynamically from configuration.
- **Decision 3 — Verified CC0 Stock Asset & Licensing Register**:
  All stock imagery below is released under **CC0 1.0 Universal (Public Domain Dedication)**—permitting commercial use, modification, and repeated distribution inside multi-client templates without mandatory attribution. Full source URLs and notes (including standard guidance for clients to swap sample couple portraits) will be shipped inside the project's licensing documentation.

| Slot | Asset & Creator | Source URL | License & Commercial Reuse |
| :--- | :--- | :--- | :--- |
| Hero Photo Strip 1 | *Couple Wedding* — Candace McDaniel | `https://stocksnap.io/photo/couple-wedding-MMHT9YFRTF` | **CC0 1.0** · Multi-client template reuse permitted |
| Hero Photo Strip 2 | *Couple Wedding* — Candace McDaniel | `https://stocksnap.io/photo/couple-wedding-M2PEE4SOEZ` | **CC0 1.0** · Multi-client template reuse permitted |
| Hero Photo Strip 3 & Vinyl Label | *Bride Groom* — Scott Webb | `https://stocksnap.io/photo/bride-groom-MIXX8KP98P` | **CC0 1.0** · Multi-client template reuse permitted |
| Hero Lace Oval Portrait | *Love Couple* — Jeremy Wong | `https://stocksnap.io/photo/love-couple-KVSHDPVIXH` | **CC0 1.0** · Multi-client template reuse permitted |
| Location Venue Photo | *Castle Garden* — Daria Nepriakhina | `https://stocksnap.io/photo/castle-garden-6323BD73E9` | **CC0 1.0** · Sepia-oxblood filter removes green |
| Deep Rose Backdrop | *Dark Red Roses Background* — Rawpixel | `https://www.rawpixel.com/image/3284408/free-photo-image-red-roses-background-beautiful-flower-dark` | **CC0 1.0** · Multi-client template reuse permitted |
| Velvet Backdrop | *Velvet Fabric Texture* — Rawpixel | `https://www.rawpixel.com/image/5907858/image-background-texture-public-domain` | **CC0 1.0** · Tinted strictly to `#2a060d` / `#5c1426` |
| Burgundy Satin & Silk | *Red Satin* (Flickr CC0) & *Cloth Silk* (Michael Steinberg) | `https://www.flickr.com/photos/136594255@N06/25390861891` / `https://stocksnap.io/photo/cloth-silk-ZGP2QVGEY5` | **CC0 1.0** · Tinted strictly to `#2a060d` / `#5c1426` |
| Vintage Lace Pattern | *Vintage Lace Fabric* — Art Institute of Chicago | `https://www.rawpixel.com/image/9037166/cap` | **CC0 1.0** · Multi-client template reuse permitted |
| Ornate Baroque Frame | *Ornate Frame PNG* — Rawpixel | `https://www.rawpixel.com/image/7627013/png-paper-frame` | **CC0 1.0** · Tinted to pewter `#a9a39b` & ivory lace |
| Welcome Anthurium | *Anthurium Flower* — WordPress Photo Directory | `https://wordpress.org/photos/photo/409651bf5c/` | **CC0 1.0** · Graded to burgundy/oxblood (zero green) |
| Vinyl Record Disc | *Vinyl Record* — StockSnap Contributor | `https://stocksnap.io/photo/vinyl-record-0NOS06CDVI` | **CC0 1.0** · Multi-client template reuse permitted |
| Paper Grain & Wax Letter | *Unbroken Wax Seal Folded Letter* — Rawpixel | `https://www.rawpixel.com/image/8717910/photo-image-vintage-public-domain-letter` | **CC0 1.0** · Multi-client template reuse permitted |

---

## 4. Technical Architecture & Data Strategy

### System & Component Architecture

```text
┌───────────────────────────────────────────────────────────────────────────┐
│                      SEPARATED TEMPLATE CONFIGURATION                     │
│  ┌─────────────────────────────┐      ┌────────────────────────────────┐  │
│  │      invitation.config      │      │          brand.config          │  │
│  │  • Names, initials, hosts   │      │  • MVITE brand name & credit   │  │
│  │  • Event ISO date & TZ      │      │  • TikTok, Instagram, Facebook │  │
│  │  • Venue, address, map URL  │      └───────────────┬────────────────┘  │
│  │  • Welcome & closing copy   │                      │                   │
│  │  • Schedule & dress code    │                      │                   │
│  │  • Local photo/audio paths  │                      │                   │
│  │  • Section visibility flags │                      │                   │
│  └──────────────┬──────────────┘                      │                   │
│                 ▼                                     │                   │
│  ┌─────────────────────────────┐                      │                   │
│  │   Runtime Config Validator  │                      │                   │
│  │  • Date/TZ/URL/Image guards │                      │                   │
│  └──────────────┬──────────────┘                      │                   │
└─────────────────┼─────────────────────────────────────┼───────────────────┘
                  │                                     │
                  ▼                                     ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                       REUSABLE STATIONERY PRIMITIVES                      │
│  LaceEnvelope · WaxSeal · DeckledCard · SilkDivider · DecorativeFrame     │
│  SepiaPhotoFrame · CountdownTimer · OptionalAudioPlayer                   │
└───────────────────────────────────┬───────────────────────────────────────┘
                                    │
                                    ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                         ORDERED SECTION PIPELINE                          │
│  [0] Gate (Wax seal lift → Lace flap unfold → Card rise → Scroll reveal)  │
│  [1] HeroCollage (6-object composition + ceremony metadata)               │
│  [2] Welcome (Ivory embossed card + burgundy anthurium)                   │
│  [3] Countdown (Live timezone-aware Days / Hours / Minutes / Seconds)     │
│  [4] Location (Burgundy satin wave + satin glove + card + map link)       │
│  [5] Schedule (Toggleable · Burgundy card + vertical icon timeline)       │
│  [6] DressCode (Toggleable · Off initially · Deckled card + gold tassel)  │
│  [7] ClosingFooter (Wax seal + contact + burgundy silk MVITE footer)      │
└───────────────────────────────────────────────────────────────────────────┘
```

### Interactive State, Validation & Packaging Strategy

- **Interactive Flows**:
  - *Gate Transition*: `sealed` → `opening` (sequenced wax seal lift, 3D lace flap unfold, invitation card rise) → `revealed` (scroll container unlocked smoothly).
  - *Conditional Audio*: `OptionalAudioPlayer` mounts only when `music.audioUrl` is non-empty, initializes paused/muted, and toggles playback exclusively on explicit user tap.
  - *Live Countdown*: Uses `Intl.DateTimeFormat` timezone offset resolution to compute exact remaining `days`, `hours`, `minutes`, `seconds` every second, falling back cleanly to `00` values if a client enters an invalid or past date.
- **Safeguards**: Configuration validator checks required client fields, ISO date syntax, valid IANA timezone, `https://` map/social URLs, and missing local image paths (`onError` warm-sepia stationery placeholder fallback). Fluid `clamp()` typography prevents name or venue overflow on narrow mobile screens.
- **Final ZIP Archive Packaging**: Once built, linted, and verified in a headless browser (plus verified via an extracted test build), the complete React project—including source code, configs, local assets, local `@fontsource` dependencies, `README.md`, and `ASSETS_AND_LICENSES.md`—will be bundled into a single compressed `.zip` archive ready for immediate download and local execution.
