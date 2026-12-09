# MVITE — Luxury Digital Wedding Invitation Template

A reusable, configuration-driven React + TypeScript wedding invitation template designed for **MVITE**. New client invitations are created solely by updating configuration data and swapping local photography or audio files—no component code edits required.

---

## Quick Start (Local Installation & Run)

**Prerequisites:** Node.js `>= 18` and `npm`.

```bash
# 1. Install dependencies (includes locally bundled fonts and Tailwind CSS)
npm install

# 2. Start the local development server (http://localhost:3000)
npm run dev

# 3. Type-check and build production bundle (outputs to ./dist)
npm run lint
npm run build
```

---

## Project Structure

```text
src/
├── assets/
│   ├── client/        # Default replaceable couple & venue photographs
│   └── template/      # Permanent CC0 stationery textures (lace, satin, roses, vinyl, etc.)
├── components/        # Reusable luxury stationery primitives
│   ├── AudioController.tsx
│   ├── CountdownTimer.tsx
│   ├── DeckledCard.tsx
│   ├── DecorativeFrame.tsx
│   ├── LaceEnvelope.tsx
│   ├── SepiaPhotoFrame.tsx
│   ├── SilkDivider.tsx
│   └── WaxSeal.tsx
├── config/
│   ├── brand.config.ts       # Permanent MVITE brand credit & social links
│   ├── invitation.config.ts  # All client-editable names, dates, text, photos & toggles
│   └── validateConfig.ts     # Startup validator for dates, URLs, palette & missing assets
├── sections/          # Ordered independent page sections (0 through 7)
│   ├── GateSection.tsx
│   ├── HeroSection.tsx
│   ├── WelcomeSection.tsx
│   ├── CountdownSection.tsx
│   ├── LocationSection.tsx
│   ├── ScheduleSection.tsx
│   ├── DressCodeSection.tsx
│   └── ClosingSection.tsx
├── App.tsx
├── index.css          # Locked 6-color palette, local @fontsource fonts & sepia pipeline
└── main.tsx
```

---

## Customizing for a New Client

1. **Edit `src/config/invitation.config.ts`:**
   - **Couple & Monogram:** Update `couple.partnerOne`, `couple.partnerTwo`, `couple.monogram`, and `couple.hostsLine`.
   - **Event Date & Timezone:** Update `event.isoDateTime` (e.g., `"2027-10-20T13:30:00"`) and `event.timezone` (valid IANA timezone such as `"Europe/Rome"` or `"America/New_York"`), plus display labels (`shortDate`, `dayAndDateLabel`, `timeLabel`).
   - **Venue & Map Link:** Update `location.venueName`, `location.addressLines`, and `location.mapUrl`.
   - **Welcome & Closing Copy:** Edit `welcome.heading`, `welcome.message`, `welcome.signature`, and `closing.contactPrompt` / `closing.contactValue`.
   - **Schedule Items:** Add, edit, or remove entries in `schedule.items`. Supported minimal line icons: `"ceremony"`, `"champagne"`, `"dinner"`, `"toast"`, `"cake"`, `"dance"`.
   - **Section Visibility Toggles:** Set `sections.showSchedule` or `sections.showDressCode` to `true` or `false` (Dress Code is `false` by default and renders immediately when switched to `true`).
   - **Dress Code Swatches:** Customize `dressCode.heading`, `dressCode.note`, and `dressCode.swatches`. Keep hex colors aligned with the locked palette (`#2a060d`, `#5c1426`, `#f4efe6`, `#faf7f1`, `#c9a87c`, `#a9a39b`).

2. **Replace Client Photography (`src/assets/client/`):**
   - Replace `couple-strip-1.jpg`, `couple-strip-2.jpg`, `couple-strip-3.jpg`, `couple-oval.jpg`, `couple-vinyl.jpg`, and `venue-estate.jpg` directly, or update the imports inside `invitation.config.ts`.
   - All client and venue photos automatically receive MVITE's unified warm brown-ivory sepia treatment with oxblood shadow depth and subtle film grain.

3. **Optional Background Music:**
   - Place a licensed `.mp3` or `.ogg` track in `src/assets/client/` (for example, `import coupleSong from '../assets/client/waltz.mp3'`) and assign it to `music.audioUrl`.
   - Leave `music.audioUrl: ""` to keep audio controls disabled and hidden. When an audio file is provided, playback starts paused and muted by default until the guest clicks Play.

4. **Update Permanent Brand Links (`src/config/brand.config.ts`):**
   - Set MVITE's official TikTok, Instagram, and Facebook URLs once in `brand.config.ts`. These stay independent from client invitations.

---

## Locked Color Palette (Zero Green)

- Deep Burgundy / Oxblood: `#2a060d`
- Secondary Burgundy: `#5c1426`
- Ivory: `#f4efe6`
- Warm White: `#faf7f1`
- Champagne Gold: `#c9a87c`
- Subtle Silver / Pewter: `#a9a39b`
