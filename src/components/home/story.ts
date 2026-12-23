// The home page story and its pictures. One entry per step, in order; StoryScroll.astro lays them out.
// Two kinds of picture, and the page labels which is which:
//   illustration  a generated drawing of the situation (prompts in src/assets/home/README.md). It never shows the product.
//   screenshot    Paperflow Viewer on the ASR demo study. Never draw or generate one.
// The people are made up. The question and the 19.4% are real: see trace.ts.

import type { ImageMetadata } from "astro"

import ask from "../../assets/home/scene-ask.avif"
import fast from "../../assets/home/scene-fast.avif"
import doubt from "../../assets/home/scene-doubt.avif"
import numberDark from "../../assets/home/viewer-number-dark.avif"
import numberLight from "../../assets/home/viewer-number-light.avif"
import numberDarkDetail from "../../assets/home/viewer-number-dark-detail.avif"
import numberLightDetail from "../../assets/home/viewer-number-light-detail.avif"

// A screenshot comes in both themes. `detail` is a closer cut for narrow screens, where the full picture cannot be read.
export type ShotImage = { dark: ImageMetadata; light: ImageMetadata; detailDark: ImageMetadata; detailLight: ImageMetadata }

export type StoryStep = {
  title: string
  body: string
  // Words the reader hears, set apart from the narration.
  quote?: string
  alt: string
} & ({ kind: "illustration"; image: ImageMetadata } | { kind: "screenshot"; shot: ShotImage })

export const STORY: StoryStep[] = [
  {
    kind: "illustration",
    image: ask,
    title: "You ask an LLM a question",
    body: "It sounds like a simple question.",
    quote: "Can I speed up audio before transcribing it and still get accurate text?",
    alt: "A researcher types a question on a laptop. A sound wave links the laptop to a friendly glowing assistant, and headphones lie on the desk.",
  },
  {
    kind: "illustration",
    image: fast,
    title: "By evening you have an answer",
    body: "The LLM writes the code, runs it and drafts the report. It says that at 1.5× speed, the share of wrong words is 19.4% higher.",
    alt: "Charts and folders fly out of the laptop into a tall stack of pages while the researcher leans back, pleased.",
  },
  {
    kind: "illustration",
    image: doubt,
    title: "Two weeks later, a colleague asks about one number",
    body: "If nothing was written down at the time, the LLM can give a likely story, but nobody can show that it is true.",
    quote: "Where does that 19.4% come from? Did you set the pass mark before or after you saw it?",
    alt: "A colleague points at one circled bar on a printed chart. The researcher shrugs over a loose pile of pages whose connecting threads are broken.",
  },
  {
    kind: "screenshot",
    shot: { dark: numberDark, light: numberLight, detailDark: numberDarkDetail, detailLight: numberLightDetail },
    title: "With Paperflow, you point at the number",
    body: "The report holds a reference to a table cell, not a typed number. The viewer shows the row, the table and the command that traces it back.",
    alt: "Paperflow Viewer showing a report. The pointer is on 19.4%, and a box names the cell P-001#1.5@wer_rel_increase, its recorded value 0.194462, its row, column and table, and the paperflow trace command.",
  },
]
