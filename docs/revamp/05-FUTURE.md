# 05 · Future: what's planned, already designed

Phase 1 is live-ready (see `STATUS.md`). This file lists everything Abhiman wants **later**, with the design already decided,
so each piece can be added without redesigning anything. Every item must follow `01-DESIGN-SYSTEM.md`: Bone background,
monochrome UI, DM Mono headings + DM Sans text, no italics, photos are the only color (plus the amber film hover glow).

Reference mockup for the designs below: https://claude.ai/artifact/CrxRgqYGsDz3ZaBjuBjA6w (private).

## Photography (live now; how it grows)

- **Add photos / albums:** see `PHOTOGRAPHY_WORKFLOW.md`. One folder per album in `photography/collections/<slug>/`, photos
  cropped to 4:3 or 3:4 and named `01.jpg`, `02.jpg`, … in viewing order, plus `collection.json` (`title`, `location`, `order`).
- Strips always show 4 frames; until an album has 4 photos the empty frames read **COMING SOON**. Albums beyond the first four
  wrap onto a new row of the drying line automatically.
- Possible later: album year and optional captions (captions are off by default; Abhiman removed them), a short line under the
  "Photography" title, full content-hash file names for published images (today Astro outputs `01.<hash>.webp`, which leaks nothing
  because sources are numbered).
- **Idea (Abhiman, 2026-11-14), not designed yet: an open roll as one continuous IMAX-style reel.**
  - The held roll becomes an endless strip of photos that scrolls without a start or an end (it loops round).
  - Much bigger than today's strip, like an IMAX reel rather than 35mm.
  - Whichever photo is in focus (at the middle) is shown larger than its neighbours.
  - Scrolling has to be very smooth.
  - Look at Inspora (https://www.inspora.design) for design inspiration before designing it. Abhiman also likes 21st.dev
    (https://21st.dev) and "bencho dev", which his uncle told him about (name as he gave it; exact link not confirmed).
  - Specific reference Abhiman sent: https://www.inspora.design/posts/interactive-folder-cards (by damien). Folder cards in
    a pale grid; opening a folder fans its photographs outward over frosted surfaces, with a small close control. He hasn't
    said yet what he wants taken from it (the fan-out on opening, the folder as a collection, or the general feel).
  - Specific reference Abhiman sent: https://www.inspora.design/posts/portfolio-site-idea (by Mark Busch). A vertical stack
    of image cards rolls through a narrow column on a pale page, like a wheel: the card at the middle is largest and faces
    front, the ones above and below tilt away and overlap; a small name and link list sit alone in the left margin. This is
    the closest match to the reel idea (endless, the one in focus bigger). It is also close to the rotating cylinder
    carousel rejected below, so settle what is different this time before building.
  - Specific reference Abhiman sent: https://www.inspora.design/posts/hanging-team-component (by Hayriye). Portrait cards
    hang from a line on clips, with a name and role under each picture; the cards swing when touched and flip over. Not a
    reel: it is nearer to prints hung up to dry, and could suit the portrait collections (named by person) or the people
    on a future page. He hasn't said where he wants it used.
  - Open questions: whether it replaces the current open roll and viewer or sits alongside them, and how it differs from the
    rejected rotating cylinder carousel below.
- Tried and rejected, don't rebuild: rotating cylinder carousel, contact-sheet grid, "SAFETY FILM"/ISO edge text, barcode, dust,
  scratches, gloss streaks, 3D twist in the sway, darkroom (black) background.

## Professional page (now: "Coming soon")

Designed in the mockup's Professional view; build when Abhiman decides the contents.
- Title "Professional", then one line: third-year PhD student in Optical Sciences, University of Arizona, Polarization Lab.
- **Path cards:** a horizontal strip of print-style cards (white mat, 3:4 image, slight ±1.5° rotation on desktop, straight on mobile,
  scroll-snap). Draft set from `03-CONTENT.md`: Alcon Surgical (mid-IR fibers for eye surgery), Microvascular Therapeutics
  (ultrasound contrast agents for thrombosis), Startup Wildcats / Arizona FORGE (startups), Outstanding TA award. Each card: image,
  2–5 word title, organization label, one visible line. No résumé patterns.
- **Publications & recognition:** compact list (year · title link · venue): JBO 2023 paper, BMES 2023 poster, Roche award,
  Barrett scholarship (resolve the 2024 vs 2025 award years first), Google Scholar link.
- Data-driven (`src/data/professional.yaml` or similar) so sections can be added or removed without code changes.

## Cool Stuff / Recommended (now: favorite articles, then favorite X posts)

- **Shark Tank pitches (parked, removed from the live page 2026-12-07):** bring back as a section in
  `src/data/recommended.json` once there are more. Saved pick:
  - Polygons · Two sheets that fold into six measuring spoons · https://www.youtube.com/watch?v=xm1ShtnwIgU
- **Later sections, already designed in the mockup** (one layout per object type, all monochrome):
  - **Books:** spines on a shelf, black-to-off-white shades, title vertical in DM Mono; tap pulls a spine out and shows a one-line note.
  - **Apps:** home-screen grid of monochrome rounded icons (initials in DM Mono or greyscale real icons) with names.
  - **Websites:** framed browser-window cards (three dots + URL) with a screenshot, slightly tilted, loose collage on desktop, stacked on mobile.
  - Each item: name, link, and a one-line "why" **in Abhiman's words** (never written by an agent).

## Articles (Phase 2, not in the menu yet)

- Full design and build guide: `tasks/T07-writing.md` (George Mack-style: big type, short paragraphs, pull-quote one-liners,
  TL;DR box, "named idea" cards, MDX). Route `/articles/`. When the first article is ready, add "Articles" to the header and,
  if wanted, a "Latest articles" block on Home. No placeholder article before that.
- Drafts never go in this repo (it's public).

## Home (now: hero + footer)

- Optional later: a short personal line under the hero (Abhiman's words), a "Selected photographs" spread linking to Photography,
  a Cool Stuff teaser. All three were in the mockup and removed for now.

## Site-wide later

- Dark-mode toggle (Bone only for now).
- Analytics decision: keep GA4 (needs a consent banner for EU/UK visitors) or switch to cookieless analytics (`04-SECURITY.md`).
- Move `@abhimangupta.com` email from Zoho to iCloud+, then decide the public address (`04-SECURITY.md` §2 item 10).
- Done 2026-11-10: `security.txt`, social preview card, JSON-LD `Person`, sitemap, robots.txt. Possible later: per-page preview images (e.g. a photo for Photography).
- Smooth scrolling / motion polish only if it stays calm (`tasks/T10-motion-polish.md`).
