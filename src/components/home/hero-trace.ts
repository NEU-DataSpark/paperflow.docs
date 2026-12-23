// The facts the home page hero shows, copied from the ASR demo study (ASR_DEMO_REPO_URL in site.config.mjs) on 2026-12-22.
// Every value comes from a file in that repository; re-check them there when the study changes:
//   products/P-001/data.csv        speed 2.0: wer_rel_increase 0.700441 (CI 0.609383 to 0.808057), time_saved 0.060301
//   products/P-001/product.json    inputs D-002 sha256 9f2f14d1...
//   hypotheses/H-001.yaml          rule version 1 frozen 2026-12-21 before any recording was transcribed; version 2 frozen after
//                                  the data (W-RULE-LATE), same verdict; verdict refuted, judged_by kun-yu
//   presentation/text.md           r-1: the popular tip (S-004), whisper-large-v3-turbo, three recordings, 30,369 reference words
//   `paperflow validate`           exit 0, 0 errors, 18 warnings
// `paperflow trace "P-001#2.0@wer_rel_increase"` walks this cell to D-002, the rule and H-001.

export type Benefit = "traced" | "frozen" | "checked"

export const HERO_SNAPSHOT_DATE = "2026-12-22"

export const HERO_CLAIM = {
  text: "Run audio at two or three times speed before transcription: it saves time and cost with almost no loss of quality.",
  source: "S-004",
}

export const HERO_RESULT = {
  speed: "2.0×",
  wer: { value: "+70.0%", low: "+60.9%", high: "+80.8%", cell: "P-001#2.0@wer_rel_increase" },
  time: { value: "6.0%", cell: "P-001#2.0@time_saved" },
  scope: "whisper-large-v3-turbo, three recordings, 30,369 reference words",
}

export type TraceStep = {
  kind: string
  benefit?: Benefit
  role: "cli" | "person"
  head: string
  detail: string
}

// The chain, top to bottom, in the order `paperflow trace` walks it. Inline `code` is rendered as code.
export const HERO_TRACE: TraceStep[] = [
  { kind: "Cell", benefit: "traced", role: "cli", head: "`P-001#2.0@wer_rel_increase = 0.700441`", detail: "The report cites this cell instead of retyping the number." },
  { kind: "Data", benefit: "traced", role: "cli", head: "`D-002` WER by speed factor", detail: "P-001 records the hash of its input, `sha256 9f2f14d1…`." },
  {
    kind: "Rule",
    benefit: "frozen",
    role: "cli",
    head: "H-001 rule frozen on 2026-12-21",
    detail: "Before any recording was transcribed. A later version is flagged `W-RULE-LATE`; it gave the same verdict.",
  },
  { kind: "Verdict", role: "person", head: "H-001 `refuted`, judged by kun-yu", detail: "A person judged it against the rule. Paperflow records the verdict and never computes one." },
  { kind: "Check", benefit: "checked", role: "cli", head: "`paperflow validate` exit 0", detail: "0 errors. 18 warnings are listed for review." },
]

export const HERO_BENEFITS: { benefit: Benefit; href: string; detail: string }[] = [
  { benefit: "traced", href: "/guide/reviewing-a-study/", detail: "`paperflow trace` names the dataset, its hash, the rule and the hypothesis behind any value in the report." },
  { benefit: "frozen", href: "/architecture/evidence-chain/", detail: "The pass mark is hashed before the data exists. A later change is flagged, not hidden." },
  { benefit: "checked", href: "/guide/issue-codes/", detail: "`paperflow validate` runs after each change, so a missing link shows up the day it appears." },
]
