// The Paperflow cycle drawn on the home page. Every fact here comes from the product repository:
// the stages, who decides and the next skill from `skills/paperflow/guide-study/SKILL.md`, issue codes from
// `skills/paperflow/references/issues.md`, and commands from the CLI help.
// Text may hold `code` spans; the component turns them into <code> elements.

export type Lane = "person" | "llm" | "cli"

export type CycleItem = {
  id: string
  kind: "stage" | "gate" | "outside"
  name: string
  short: string
  summary: string
  roles: Record<Lane, string>
  prevents: string
  commands: string[]
  skill: string
}

export const LANES: { id: Lane; label: string; hint: string }[] = [
  { id: "person", label: "Person decides", hint: "outer ring" },
  { id: "llm", label: "LLM works", hint: "middle ring" },
  { id: "cli", label: "Paperflow checks", hint: "inner ring" },
]

export const STAGES: CycleItem[] = [
  {
    id: "hypothesis",
    kind: "stage",
    name: "Hypothesis",
    short: "Hypothesis",
    summary: "Start from one claim, and from the data that would contradict it.",
    roles: {
      person: "States the claim or approves it. The LLM does not invent a hypothesis for you.",
      llm: "Offers sharper wordings and asks what data would contradict the claim.",
      cli: "Allocates the ID `H-001` and writes the template.",
    },
    prevents: "Work with no claim to answer. Data, products and the report all exist to test a hypothesis, so nothing starts without one.",
    commands: ['paperflow new hypothesis --title "..."'],
    skill: "draft-hypothesis",
  },
  {
    id: "sources",
    kind: "stage",
    name: "Sources",
    short: "Sources",
    summary: "Register the material the claim rests on, including one source that could contradict it.",
    roles: {
      person: "Says which sources to trust.",
      llm: "Registers each reference with its quote, and looks for a source that could contradict the claim.",
      cli: "Checks each quote against the stored copy (`E-QUOTE`), and flags unverified sources (`W-UNVERIFIED`) and a missing counter-source (`W-NO-COUNTER`).",
    },
    prevents: "Citations nobody checked. A quote that is not in the source fails validation, and an unverified source stays marked as unverified.",
    commands: ['paperflow new source --type paper --title "..."', "paperflow seal S-001"],
    skill: "register-source",
  },
  {
    id: "questions",
    kind: "stage",
    name: "Questions",
    short: "Questions",
    summary: "Split the claim into separate studies, each with its own data.",
    roles: {
      person: "Decides what the questions are, how many, and how each one is studied.",
      llm: "Proposes a split as a short table and changes it until you agree.",
      cli: "Records each question as `Q-001`, `Q-002`, ... between the hypothesis and the data, and warns when a hypothesis has none (`W-NO-QUESTION`).",
    },
    prevents: "A hidden decision. What a claim needs in order to be tested is a choice; recorded as questions, a reviewer can see it and disagree with it.",
    commands: ['paperflow new question --hypothesis H-001 --title "..."'],
    skill: "draft-questions",
  },
  {
    id: "rule",
    kind: "stage",
    name: "Decision rule",
    short: "Rule",
    summary: "Write what counts as support and what counts as refutation, and freeze it before the data exists.",
    roles: {
      person: "Approves the rule and the name it is frozen under.",
      llm: "Proposes tests for each question, with `support_if` and `refute_if`, and reads them back in plain words.",
      cli: "`freeze` records a hash. A later change needs a higher `version` and a change entry (`E-RULE-FROZEN`), and a rule frozen after the data shows `W-RULE-LATE`.",
    },
    prevents: "A standard set after the result. Once the rule is frozen, the data cannot move it without leaving a trace.",
    commands: ["paperflow freeze H-001 --by kun-yu"],
    skill: "draft-hypothesis",
  },
  {
    id: "data",
    kind: "stage",
    name: "Data",
    short: "Data",
    summary: "Collect or derive the data each question needs, and record its hashes.",
    roles: {
      person: "Decides what data counts and what is excluded.",
      llm: "Records the method and collects the data with the study's own scripts.",
      cli: "`manifest` writes the file hashes and `dir_sha256`. A changed or missing file fails validation (`E-HASH-DATA`). The CLI never collects data.",
    },
    prevents: "Data that changes under a conclusion without anyone noticing.",
    commands: ['paperflow new dataset --title "..."', "paperflow manifest D-001"],
    skill: "design-product",
  },
  {
    id: "products",
    kind: "stage",
    name: "Products",
    short: "Products",
    summary: "Build tables, statistics and charts from the data and the rules, with stated limits.",
    roles: {
      person: "Approves the limits and any partial result.",
      llm: "Designs the product and builds it with the study's own tools, outside Paperflow.",
      cli: "`seal` fills in the hashes of inputs, rules and outputs, and a product built from older inputs shows as stale (`W-STALE`). The CLI never builds a product.",
    },
    prevents: "Computation mixed into presentation, and numbers without limits. A product with no stated limits cannot go into a report (`E-LIMITS`).",
    commands: ["paperflow new product --kind table", "paperflow seal P-001"],
    skill: "design-product",
  },
  {
    id: "verdict",
    kind: "stage",
    name: "Verdict",
    short: "Verdict",
    summary: "Compare the values with the frozen rule, and record the result together with who judged it.",
    roles: {
      person: "Confirms the verdict, names who judged it, and decides on `mixed` or on a rule change.",
      llm: "Compares the product values with the frozen rule exactly as registered, and drafts the verdict.",
      cli: "Checks that the verdict is complete (`E-VERDICT`) and that the evidence it cites exists and is not retired (`E-EVIDENCE-RETIRED`). It never computes or judges a verdict.",
    },
    prevents: "A conclusion with no rule and no judge behind it. A verdict takes one of six values, such as `supported`, `refuted` or `inconclusive`, and names who wrote it.",
    commands: ["paperflow status"],
    skill: "judge-hypothesis",
  },
  {
    id: "report",
    kind: "stage",
    name: "Report",
    short: "Report",
    summary: "Write the section that answers the hypothesis. Every number in it is a reference to a product cell.",
    roles: {
      person: "Reads the prose and approves its claims.",
      llm: "Writes the section and puts each number in as a reference such as `{{cell:P-001#key@column}}`.",
      cli: "Rejects a bare number in the text (`E-NUMBER`) and checks every reference. `trace` walks a number back to its data, rule and hypothesis.",
    },
    prevents: "Conclusions that are scattered and whose origin is unclear. Every number leads back to a product, its data, its rule and its hypothesis.",
    commands: ['paperflow new section --title "..."', 'paperflow trace "P-001#key@column"'],
    skill: "write-section",
  },
  {
    id: "presentation",
    kind: "stage",
    name: "Presentation",
    short: "Present",
    summary: "Generate the overview, open the study in the browser, and state the remaining warnings.",
    roles: {
      person: "Decides which warnings to accept and whether to publish.",
      llm: "Lists the remaining warnings as facts and offers to open the study in Paperflow Viewer.",
      cli: "`readme` writes the overview and the relationship graph. `viewer` shows the study in a browser and never writes to it.",
    },
    prevents: "Missing work that quietly disappears. A hypothesis with no evidence shows as untested, and a failed or partial product is labelled as such.",
    commands: ["paperflow readme --out-dir <dir>", "paperflow viewer"],
    skill: "read-status",
  },
  {
    id: "next",
    kind: "stage",
    name: "Next loop",
    short: "Next",
    summary: "Ask what the result makes you want to test next, and start again from a new hypothesis.",
    roles: {
      person: "Chooses whether to start another loop or to stop.",
      llm: "Offers follow-ups that the verdicts suggest: an inconclusive result, a limit that was named, a control.",
      cli: "`impact` lists what a reused rule, dataset or source would reach before anything changes.",
    },
    prevents: "Studies that end at one answer. A new hypothesis can reuse sources and datasets, and anything it would make stale is shown first.",
    commands: ["paperflow impact <id>"],
    skill: "guide-study",
  },
]

export const GATE: CycleItem = {
  id: "gate",
  kind: "gate",
  name: "The gate: validate",
  short: "validate",
  summary: "Every change at every stage passes the same gate before the next one starts.",
  roles: {
    person: "Decides which warnings to accept instead of fixing them, and says so.",
    llm: "Runs `validate` after each change and fixes every error until the exit code is `0`, then reads the warnings.",
    cli: "Reports each issue with a stable code, a severity, the object and the file. Exit codes: `0` ok, `1` validation errors, `2` usage error, `3` internal error.",
  },
  prevents: "Passing the gate by loosening the truth. Do not invent a quote, do not mark a source verified to silence a warning, and do not change a frozen rule without a new version.",
  commands: ["paperflow validate --json", "paperflow status", "paperflow verify"],
  skill: "guide-study",
}

export const OUTSIDE: CycleItem[] = [
  {
    id: "viewer",
    kind: "outside",
    name: "Paperflow Viewer",
    short: "Viewer",
    summary: "Shows a study as a site in the browser. It reads the records and never writes to them.",
    roles: {
      person: "Reads the study without building it: the map, the stage of each hypothesis, the rule tests and the numbers.",
      llm: "Offers the viewer at the presentation stage and starts it only when you ask.",
      cli: "`viewer` runs the published image in a throwaway Docker or Podman container, with the study mounted read-only.",
    },
    prevents: "A study that only the person who built it can read. A reviewer sees each rule test drawn against its data, and hovering a number shows where it comes from.",
    commands: ["paperflow viewer path/to/study", "paperflow viewer status"],
    skill: "read-status",
  },
  {
    id: "paper",
    kind: "outside",
    name: "Paper flow",
    short: "Paper",
    summary: "Turns one or more finished studies into a paper, in a folder of its own that never writes to a study.",
    roles: {
      person: "Chooses the main claim and the hypotheses to use, whatever their verdicts, and answers the review comments.",
      llm: "Sorts the material, drafts sections whose numbers are cell references, and handles the review comments.",
      cli: "Checks the references into the studies, records the hash of everything the paper uses, and writes an export index. It never typesets.",
    },
    prevents:
      "A paper that drifts away from its studies. A study that changed after the snapshot shows as stale on the paper side (`W-PAPER-STALE`), and export is refused while comments are pending.",
    commands: ["paperflow paper init --study a=../study", "paperflow paper validate", "paperflow paper snapshot"],
    skill: "write-paper",
  },
]

export const ALL_ITEMS: CycleItem[] = [...STAGES, GATE, ...OUTSIDE]
