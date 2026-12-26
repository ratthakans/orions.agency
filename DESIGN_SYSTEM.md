# ORIONS — Visual System

The site expresses **Stories, Unfiltered.** through typography, sequence and precise spacing. This document describes the live implementation in `src/index.css`, `tailwind.config.ts` and `src/fonts.ts`.

## Palette

The interface is a warm monochrome: obsidian `#0B0B0A` for the canvas, warm snow `#F4F3EE` for type, lines and focus, `#121211` and `#181817` for quiet surfaces. One archival paper invert, `#EAE8E1` (`.section-paper`), appears once per page: core capabilities on home, operational standards on `/services`. Photographic work retains its own colors; UI chrome has no chromatic accent.

Use CSS variables for every surface and line. `--accent`, `--ring`, and the Tailwind `signal` utility now all refer to a monochrome value. Red is reserved for error feedback. Avoid colored punctuation, gradients, accent pills and decorative glows.

## Type

| Role | Face | Rule |
|---|---|---|
| English headings | Unbounded 500/600 | Uppercase, tight tracking, fluid `.h-display-*` scale. A `<span>` inside a heading inherits the heading's face (the document is `lang=th`, which would otherwise hand it IBM Plex Sans Thai) |
| Master line and editorial statements | Newsreader 400/500 | "Stories, Unfiltered." in the hero and on the share image, set as written (not uppercase); also case-page verdicts, approach pivots on `/services` and Archive pull lines |
| Body and Thai | IBM Plex Sans Thai | Comfortable measure and generous leading; Thai is never forced uppercase |
| Labels and metadata | IBM Plex Mono | Small uppercase labels, indexes and navigation details |

Unbounded is intentionally wider than the previous serif display. Headlines must wrap inside their container; use the shared scale, balanced wrapping and `overflow-wrap: anywhere`. Avoid Newsreader in cards, lists, navigation and routine section headings.

## Composition

- The home masthead is a still from the studio's own film, set in the right of the frame so the headline stays clear of the face; on phones and upright tablets it holds the top of the frame, unscrimmed, and the copy starts below the chin. `HeroReel` takes an optional `reel` once there is field footage; it mounts only after hydration, on a wide screen with motion allowed and data saver off.
- Selected work runs one frame across, two side by side, one across. The home page shows pictures and one line; `/work` tells each case in three lines.
- Selected frames share one row height per row, like a contact sheet. Captions name the project and what is in the picture. Never stock, never generated.
- A case line the team has not supplied is left out, never filled with a guess.
- Shared `SectionLabel`, `.cta-link`, `.h-display-*`, `.section-ink` and `.section-paper` keep routes consistent. Preserve content hierarchy and route ownership.

## Cinematic surface

`src/assets/film-grain.png` is a deterministic, static raster tile. A quiet fixed layer gives the site a common emulsion texture; still frames get a second, stronger grain layer within their image bounds. Keep grain static so it never flickers over body copy. The opening frame may drift slowly by a few pixels, with the movement disabled for reduced-motion users. Use actual selected-work imagery and identify its client in the frame metadata; avoid decorative stock imagery (the Archive is the one exception, below) or simulated video controls.

Client names in selected work and digital product cards use their English public names. Song titles remain in the original language because they are names of works, not agency client labels.

## Behavior and accessibility

Interactions use underlines, opacity and small movements, with reduced-motion alternatives. Focus has a visible high-contrast monochrome ring. At 320px and larger, headings may wrap but must never force horizontal scrolling; clickable CTA labels stay on one line where possible. Thai copy keeps natural word boundaries and the language attribute.

## Structure

The site follows the ORIONS 2027 blueprint: six capabilities, three services (Concept → Access → Capture), one promise. Pages are work, services and about, plus the Archive, contact and privacy; nav is Work · Services · About · Archive.

Home: hero, names, selected work, selected frames, capabilities, services, people beside operational standards, and the promise with the contact line. `/services`: capabilities, the three services, terrains, standards. `/about`: the position, founder, director, specialist network.

The Archive is a grid of twelve numbered pieces, each with a 4:3 thumbnail; an article opens on the same image at 3:2 with a credit beneath. Archive images are Pexels photographs chosen for what each piece says — the one place on the site that uses stock, by the founder's decision. They are saved in `src/assets/archive/` rather than hotlinked, and every one is credited "Photo by … on Pexels" with a link to its Pexels page (a test enforces both). Everywhere else, imagery is the studio's own work. No dates, no categories; each piece keeps its blueprint layer in data for structured data only.

Only the homepage and `/services` end on a closing CTA band. `src/data/practice.ts` and `src/data/archive.ts` hold everything the pages say. `src/test/content-contracts.test.ts` fails if a page, nav item, previous model, duplicate heading, extra CTA band or banned word comes back, or if an in-app link lands on a redirect.

## Usage check

Before publishing, run `npm run typecheck` (plain `tsc --noEmit` checks nothing here — the root config is `"files": []` plus project references) and inspect home, work, services, about, archive and contact at phone and desktop widths; verify there is no chromatic UI accent, Unbounded headings are legible, the isolated Newsreader statement reads as a deliberate exception, and focus remains visible.
