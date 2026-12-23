# Home page pictures

Three kinds of picture, and the page labels which is which.

| Kind | Files | Rule |
| --- | --- | --- |
| Illustration | `scene-*.avif` | Generated. Shows people and the situation. Never shows the product, a user interface, text or numbers |
| Screenshot | `viewer-*.avif` | Taken from Paperflow Viewer on a real study. Never drawn or generated |
| Paper page | `paper-page*.avif` | Cut from the typeset PDF of a real paper. The only addition is a highlight, and the caption says so |

## Format

Every raster picture here is AVIF, and the components ask Astro for AVIF output (`format="avif"`), so pages serve AVIF only, with no fallback format. Convert from the lossless original (the generated or captured PNG), not from another compressed copy, at quality 85; the build encodes it once more at about 70. `sharp` is already installed:

```bash
node -e 'require("sharp")("new-scene.png").avif({ quality: 85, effort: 6 }).toFile("src/assets/home/scene-new.avif")'
```

To add a step to the story, add the picture here and an entry to `src/components/home/story.ts`. Write `alt` text that says what the picture shows.

## Illustrations

Made with the image generation tool built into the Codex CLI, 1536 x 1024, then converted to AVIF. Pass an existing scene with `-i` (as a PNG copy) so the two people stay the same, and send the prompt on standard input:

```bash
node -e 'require("sharp")("src/assets/home/scene-hero.avif").png().toFile("scene-hero.png")'
echo "Use your built-in image generation tool exactly once and save the PNG as new-scene.png. <style> Scene: <scene>" | codex exec --skip-git-repo-check -s workspace-write -i scene-hero.png
```

Style, the first part of every prompt:

> Editorial vector illustration, flat shapes with crisp edges and a few soft-edged flat shadows. Landscape 3:2, 1536x1024. Solid deep night-indigo background (#161a33) filling the whole canvas edge to edge, no frame and no border. Limited palette: night indigo, muted indigo-blue mid tones, signal cyan (#5fd6e8) for data and records, warm amber (#f0a94b) for the people's choices and questions, off-white paper (#f3f1fa). Paper sheets are the recurring motif. Characters are simple, friendly, adult, faceted-flat style, the same two people in every picture: the researcher (short dark hair, amber sweater) and the colleague (curly hair in a bun, round glasses, off-white shirt, cyan scarf). Generous negative space, clear single focal point, readable at small size. Absolutely no text, no letters, no numbers, no words, no logos, no user-interface screenshots, no watermark.

Scenes:

- `scene-hero`: a chart on a large paper sheet, and from one point on it a single glowing cyan thread running back through a rule sheet with a padlock, a tray of data cards and a source book. The researcher holds the chart, the colleague follows the thread with one finger.
- `scene-ask`: the researcher types on a laptop, with one amber speech bubble that holds only a question mark, a small glowing violet orb as the assistant, and headphones with a sound wave.
- `scene-fast`: the same desk later. Pages, charts and folders fly from the laptop into a tall stack; the researcher leans back. Only the researcher is in this picture.
- `scene-doubt`: two weeks later. The colleague points at a circled bar on a printed chart with a large question mark above; the researcher shrugs over a loose pile of pages with broken threads.
- `scene-paper`: weeks later. The researcher holds a manuscript page with plain grey lines and a small chart, one bar circled; a cyan thread runs from that bar back to an open box of record cards and a source book; the colleague adds a blank amber sticky note.

## Screenshots

Taken on 2026-12-23 from Paperflow Viewer on the ASR demo study, once per theme, at device scale 2, then cropped to the content.

| Files | Page | What to do |
| --- | --- | --- |
| `viewer-number-*` | `/report/#r-1` at 720 x 620 | Point at the 19.4% (`P-001#1.5@wer_rel_increase`) so that its box opens; cut off the header |
| `viewer-rule-*` | `/hypotheses/h-001/` at 1100 x 720 | Scroll to "Decision rule". The `-detail` files are the same page at 430 x 640 |
| `viewer-map-*` | `/` at 1280 x 800 | The map as it opens |

The `-detail` files are what a narrow screen shows.

## Paper page

Taken on 2026-12-23 from the demo paper `papers/time-compression`, snapshot v4, typeset by Paperflow Viewer's `typeset` mode into `.paperflow/typeset/v4/paper.pdf`. Page 4 was rendered with `pdftoppm -r 260`, the `19.4%` found with `pdftotext -bbox`, and an amber rectangle (`#ffd36b`, multiply) laid over it. `paper-page` is the text column down to the paragraph about time; `paper-page-detail` is the part around the figure, for narrow screens. Redo it for a new snapshot.
