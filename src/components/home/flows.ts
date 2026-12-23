// The three phases drawn on the home page: research (cycle.ts), then paper and poster, which both read the studies.
// Paper facts come from `docs/use-cases/uc-3-author.md` and the Skills `write-paper` and `revise-paper` in the product repository,
// and the commands were run against a copy of the demo study.
// Poster facts come from `docs/design/posters.md` and the Skill `write-poster`. Posters are not released yet, so the poster steps name no
// command, Skill or issue code. Add them and drop `planned` when a release has posters and the viewer draws them.
import { GATE, OUTSIDE, STAGES, type CycleItem, type Lane } from "./cycle.ts"

export type Flow = {
  id: string
  phase: PhaseId
  // The switch label inside a phase that has two flows.
  label: string
  // A closed flow repeats; an open one runs once and is drawn as an arc with a gap.
  closed: boolean
  stages: CycleItem[]
}

export type PhaseId = "research" | "paper" | "poster"

export type Phase = {
  id: PhaseId
  name: string
  pain: string
  intro: string
  planned: boolean
  // "Stage" for the research cycle, "Step" for the others.
  unit: string
  command: string
  gate: CycleItem
  outside: CycleItem[]
  flows: Flow[]
}

// [id, name, summary, person, llm, cli, prevents, commands]
type Row = [string, string, string, string, string, string, string, string[]?]

const steps = (skill: string | undefined, rows: Row[]): CycleItem[] =>
  rows.map(([id, name, summary, person, llm, cli, prevents, commands = []]) => ({
    id,
    kind: "stage",
    name,
    short: name,
    summary,
    roles: { person, llm, cli } satisfies Record<Lane, string>,
    prevents,
    commands,
    skill,
  }))

const outside = (id: string, name: string, note: string, summary: string, person: string, llm: string, cli: string, prevents: string): CycleItem => ({
  id,
  kind: "outside",
  name,
  short: name,
  note,
  summary,
  roles: { person, llm, cli },
  prevents,
  commands: [],
})

const paperCheck = "paperflow paper validate paper"
const paperSnapshot = "paperflow paper snapshot paper"
const paperExport = "paperflow paper export paper --out index.json"

const PAPER_RELEASE = steps("write-paper", [
  [
    "paper-scope",
    "Scope",
    "State the main claim and choose the hypotheses the paper is about, whatever their verdicts.",
    "States the claim, picks the hypotheses and approves every exclusion.",
    "Lays out the hypotheses with their verdicts, and writes down why one is left out.",
    "Creates the paper folder. A hypothesis neither selected nor excluded is `W-UNACCOUNTED`, and an untested one cannot be a result (`E-UNTESTED-RESULT`).",
    "A paper that quietly shows only the results that worked.",
    ['paperflow paper init paper --name my-paper --claim "..." --study a=../my-study'],
  ],
  [
    "paper-inventory",
    "Inventory",
    "Collect what the chosen hypotheses reach: sources, data, rules, products and report sections.",
    "Says what else belongs, such as extra background reading.",
    "Reads the inventory and points out gaps.",
    "Follows the references of the selected hypotheses and counts what the paper could use.",
    "Evidence that exists in a study and is forgotten in the paper.",
    ["paperflow paper status paper"],
  ],
  [
    "paper-sort",
    "Sort",
    "Give each object a role in the paper: claim, evidence, background, method, limits or dropped.",
    "Approves the roles.",
    "Proposes a role for each object in `materials.yaml`.",
    "Flags an object with no role (`W-UNSORTED`) and one with two (`E-MATERIAL-DUP`).",
    "Material that drops out without a decision.",
    ["paperflow paper status paper"],
  ],
  [
    "paper-outline",
    "Outline",
    "Lay out the sections. A results section can take a study's report section as it is.",
    "Approves the outline.",
    "Proposes the sections and assigns the material to them.",
    "Adds each section and its references. A selected result that no section answers is `W-HYPOTHESIS-OMITTED`.",
    "A result that was selected and then never discussed.",
    ['paperflow paper new section paper --title "..." --kind results --from a:R-1'],
  ],
  [
    "paper-draft",
    "Draft",
    "Write the other sections. Numbers and sources stay references into the studies.",
    "Owns the wording and approves the claims.",
    "Drafts the text with `{{cell:...}}` and `{{cite:...}}` references.",
    "Rejects a bare number (`E-NUMBER`) and checks every reference.",
    "Numbers copied by hand into a manuscript.",
    [paperCheck],
  ],
  [
    "paper-check",
    "Check",
    "Check the whole paper against the studies it reads.",
    "Decides what to do about each warning.",
    "Fixes errors, and sends gaps back to sorting, the outline or the study.",
    "Flags a study with errors (`E-STUDY`), a product that is stale, partial, failed or not built (`W-PRODUCT-NOT-OK`) and an unverified source (`W-UNVERIFIED`).",
    "A submission that rests on stale or unverified material.",
    [`${paperCheck} --json`],
  ],
  [
    "paper-snapshot",
    "Snapshot",
    "Record the version that is submitted: the hash of everything it uses, committed and tagged in Git.",
    "Decides which version is submitted.",
    "Commits the paper and the studies, then takes the snapshot.",
    "Writes `snapshots/v1.yaml`, commits it and tags it. It refuses while there are errors or uncommitted changes.",
    "Not knowing which evidence the submitted version rested on.",
    [paperSnapshot],
  ],
  [
    "paper-export",
    "Export",
    "Write the index that a typesetting tool reads. Paperflow itself does not typeset.",
    "Chooses the venue and the format.",
    "Runs the export and then the typesetting tool.",
    "Writes locations and hashes. It refuses over errors, stale inputs or pending comments.",
    "A formatted paper built from records nobody checked.",
    [paperExport],
  ],
])

const PAPER_ROUNDS = steps("revise-paper", [
  [
    "revise-review",
    "Review",
    "Record each comment from a co-author, a reviewer or an AI reviewer.",
    "Sends the paper out, or names the AI reviewers that attack it.",
    "Records each comment as a one-line gist with what it concerns, never who wrote it.",
    "Writes `reviews/V-001.yaml`. A pending comment is `W-REVIEW-PENDING` and blocks the export.",
    "Comments that stay in an inbox and get lost.",
    ['paperflow paper new review paper --on v1 --label R1 --gist "..."', "paperflow paper ai-review run paper --reviewer <id>"],
  ],
  [
    "revise-decide",
    "Decide",
    "Decide every comment: addressed, partly addressed or declined, and plan the work.",
    "Decides each one, and whether the reason for a change is public or internal.",
    "Checks each comment against its evidence and drafts the response.",
    "Requires a response for every decided comment. An accepted one with no planned work is `W-REVISION-UNPLANNED`.",
    "A comment that disappears without an answer.",
    ["paperflow paper new revision paper", 'paperflow paper new item paper --comment V-001 --reason "..." --visibility internal'],
  ],
  [
    "revise-change",
    "Revise",
    "Change the paper, or go back to the study when new evidence is needed.",
    "Decides what needs new evidence.",
    "Edits sections or does new work in the study, then lists what each item changed.",
    "Shows what was added or modified. A change that no item explains is `W-CHANGE-UNLISTED`.",
    "Differences between two versions that nobody can explain.",
    ["paperflow paper item A-1 paper --change PS-1 --status done"],
  ],
  [
    "revise-check",
    "Check",
    "Check that the paper matches its studies as they are now.",
    "Decides what to do about each warning.",
    "Updates the sections that a changed study affects.",
    "Names what changed since the last snapshot and the sections it affects (`W-PAPER-STALE`).",
    "A revised study under an unrevised text.",
    [paperCheck],
  ],
  [
    "revise-snapshot",
    "Snapshot vN",
    "Record the new version next to the old ones.",
    "Decides when the revision is done.",
    "Commits, then takes the snapshot.",
    "Refuses while a change is unexplained or an item is unfinished, then commits and tags the new version.",
    "Losing the version a reviewer read.",
    [paperSnapshot],
  ],
  [
    "revise-export",
    "Export",
    "Export the new version with the public reasons for its changes, and send it out again.",
    "Sends it out, for another round if there is one.",
    "Writes the response from the public items.",
    "Lists the finished public items in the export index.",
    "A response letter that does not match what changed.",
    [paperExport],
  ],
])

const POSTER_RELEASE = steps(undefined, [
  [
    "poster-scope",
    "Scope",
    "Choose the event, the audience, the size and the one message a passer-by should take away.",
    "Answers those four questions.",
    "Asks them before laying anything out.",
    "Will record the event, the authors and the printed size.",
    "A poster that is a paper shrunk onto one page.",
  ],
  [
    "poster-select",
    "Select",
    "Pick the hypotheses and results to show, finished or not.",
    "Decides what is shown, and whether unfinished results may appear.",
    "Proposes the results that carry the message.",
    "Will take each verdict from its record, ask for a preliminary note on a partial product, and refuse stale, failed or unbuilt ones.",
    "An unfinished result, or a verdict, presented as more than it is.",
  ],
  [
    "poster-panels",
    "Panels",
    "Fill the columns of the page with few words and figures first.",
    "Owns the message and the order.",
    "Writes the panels, with every number as a reference.",
    "Will reject a bare number anywhere in the poster's own words.",
    "Numbers and charts redrawn by hand.",
  ],
  [
    "poster-check",
    "Check",
    "Check the poster against the studies it reads.",
    "Decides what to do about each warning.",
    "Fixes every error.",
    "Will check shape, references, numbers, charts and image files.",
    "A printed page that points at something that does not exist.",
  ],
  [
    "poster-fit",
    "Fit",
    "Look at the page and cut until every panel fits.",
    "Reads it as a visitor would and decides what to cut.",
    "Trims the panels and checks again.",
    "Paperflow Viewer will draw the page at its printed size and mark any overflow. Nothing is cut or shrunk silently.",
    "Text that runs off the page at the print shop.",
  ],
  [
    "poster-snapshot",
    "Snapshot",
    "Record which version went to print.",
    "Decides which version to print.",
    "Commits, then takes the snapshot.",
    "Will record the hashes of what the poster shows and the commit of each study.",
    "Not knowing which results the printed poster showed.",
  ],
  [
    "poster-print",
    "Print",
    "Print from the viewer, or save as PDF, and hand the file to the print shop.",
    "Takes it to the session.",
    "Prepares the file.",
    "Will not typeset. Paperflow Viewer draws the page, so the preview and the print are one layout.",
    "A printed file that differs from the one that was checked.",
  ],
])

const POSTER_ROUNDS = steps(undefined, [
  [
    "update-reason",
    "Changes",
    "Something moved: a study has a new result, or another event is coming.",
    "Says why a new version or another poster is needed.",
    "Reads what changed.",
    "Will name what the poster shows that changed since its snapshot.",
    "Printing an old result because nobody noticed it moved.",
  ],
  [
    "update-panels",
    "Panels",
    "Change the panels, or start a second poster for a different audience.",
    "Decides what this version should say.",
    "Edits the panels, keeping every number a reference.",
    "Will keep each poster in its own folder, so one study can feed several.",
    "One file edited over and over until no event's version survives.",
  ],
  [
    "update-check",
    "Check",
    "Check the poster against its studies as they are now.",
    "Decides what to do about each warning.",
    "Fixes every error.",
    "Will check the same things as for the first release.",
    "A revised study under an unrevised poster.",
  ],
  [
    "update-fit",
    "Fit",
    "Look at the page again and cut until it fits.",
    "Decides what to cut.",
    "Trims the panels.",
    "Paperflow Viewer will mark any overflow.",
    "New material that pushes old material off the page.",
  ],
  [
    "update-snapshot",
    "Snapshot vN",
    "Record the new version next to the old ones.",
    "Decides which version to print.",
    "Commits, then takes the snapshot.",
    "Will write the next snapshot.",
    "Losing the version people saw.",
  ],
  ["update-print", "Print", "Print the new version.", "Takes it to the session.", "Prepares the file.", "Will not typeset.", "Bringing last month's poster to this month's event."],
])

const PAPER_GATE: CycleItem = {
  id: "paper-gate",
  kind: "gate",
  name: "The gate: paper validate",
  short: "validate",
  summary: "Every change to the paper is checked against the studies it reads.",
  roles: {
    person: "Decides which warnings to accept, and says so.",
    llm: "Runs the check after each change and fixes every error.",
    cli: "Reports each issue with a stable code, a severity, the object and the file.",
  },
  prevents: "A paper that drifts away from its studies.",
  commands: [`${paperCheck} --json`, "paperflow paper status paper"],
  skill: "write-paper",
}

const POSTER_GATE: CycleItem = {
  id: "poster-gate",
  kind: "gate",
  name: "The gate: poster validate",
  short: "validate",
  summary: "Every change to a poster will be checked against the studies it reads.",
  roles: {
    person: "Decides which warnings to accept, and says so.",
    llm: "Runs the check after each change and fixes every error.",
    cli: "Will report issues the same way as for a study and a paper.",
  },
  prevents: "A poster whose numbers, charts and verdicts have lost their link to the study.",
  commands: [],
}

export const PHASES: Phase[] = [
  {
    id: "research",
    name: "Research",
    pain: "Numbers nobody can trace back",
    intro: "Gather sources and data, test each hypothesis against a rule frozen first, and report. The cycle turns again when a result raises a new question.",
    planned: false,
    unit: "Stage",
    command: "paperflow validate",
    gate: GATE,
    outside: OUTSIDE,
    flows: [{ id: "research", phase: "research", label: "Research cycle", closed: true, stages: STAGES }],
  },
  {
    id: "paper",
    name: "Paper",
    pain: "A paper that drifts from its studies",
    intro: "A paper is released once, then revised in rounds as comments come in. It reads your studies and never writes to them.",
    planned: false,
    unit: "Step",
    command: "paperflow paper validate",
    gate: PAPER_GATE,
    outside: [
      outside(
        "paper-studies",
        "Studies",
        "read, never written",
        "A paper draws on one or more studies. New evidence is made in the study, then read by the paper.",
        "Chooses which studies the paper draws on.",
        "Changes a study only in the study's own folder.",
        "Flags a study with errors from the paper's side (`E-STUDY`).",
        "Results edited in the manuscript and not in the record.",
      ),
      outside(
        "paper-typeset",
        "Typesetting",
        "reads the export",
        "A separate tool turns the export index into the formatted paper. Paperflow Viewer ships one, and the Skills bundle venue templates.",
        "Picks the venue's template.",
        "Runs the typesetting tool.",
        "Never typesets.",
        "Layout work that changes what the paper claims.",
      ),
    ],
    flows: [
      { id: "paper-release", phase: "paper", label: "First release", closed: false, stages: PAPER_RELEASE },
      { id: "paper-rounds", phase: "paper", label: "Revision rounds", closed: true, stages: PAPER_ROUNDS },
    ],
  },
  {
    id: "poster",
    name: "Poster",
    pain: "Poster numbers typed by hand",
    intro:
      "Planned: posters are not in a released version yet. Their records and checks are being built, and Paperflow Viewer cannot draw a poster yet. A poster will read the studies, not the paper, so you can make one before or after a paper, even while work is running. Until the release, an LLM can draft one with the bundled `beamerposter` template, which Paperflow does not check.",
    planned: true,
    unit: "Step",
    command: "poster validate",
    gate: POSTER_GATE,
    outside: [
      outside(
        "poster-studies",
        "Studies",
        "read, never written",
        "A poster will read one or more studies directly. It needs no paper first.",
        "Chooses which studies the poster draws on.",
        "Changes a study only in the study's own folder.",
        "Will never write to a study.",
        "A poster that copies a paper's numbers instead of the record.",
      ),
      outside(
        "poster-viewer",
        "Viewer",
        "will draw the page",
        "Paperflow Viewer will draw each poster as one page of its printed size.",
        "Looks at the page and prints it.",
        "Starts the viewer when you ask.",
        "The viewer only reads.",
        "A preview that differs from the print.",
      ),
    ],
    flows: [
      { id: "poster-release", phase: "poster", label: "First release", closed: false, stages: POSTER_RELEASE },
      { id: "poster-rounds", phase: "poster", label: "Update rounds", closed: true, stages: POSTER_ROUNDS },
    ],
  },
]

export const ALL_ITEMS: CycleItem[] = PHASES.flatMap((phase) => [...phase.flows.flatMap((flow) => flow.stages), phase.gate, ...phase.outside])
