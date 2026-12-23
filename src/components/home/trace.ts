// The one number the home page follows, copied from the ASR demo study (ASR_DEMO_REPO_URL in site.config.mjs) on 2026-12-23.
// Every value comes from a file in that repository; re-check them there when the study changes:
//   products/P-001/data.csv      speed 1.5: wer_rel_increase 0.194462 (CI 0.156407 to 0.235593)
//   products/P-001/product.json  inputs D-002 sha256 9f2f14d1...
//   hypotheses/H-001.yaml        rule version 1 frozen before any recording was transcribed; version 2 frozen on 2026-12-22, after
//                                the data (W-RULE-LATE), same verdict; verdict refuted, judged_by kun-yu
//   `paperflow validate`         exit 0, 0 errors, 18 warnings
// `paperflow trace "P-001#1.5@wer_rel_increase"` walks this cell to D-002, the rule and H-001.
// The screenshots and the paper page in src/assets/home/ show the same number; retake them when it changes.

export const TRACE_SNAPSHOT_DATE = "2026-12-23"
export const TRACE_COMMAND = 'paperflow trace "P-001#1.5@wer_rel_increase"'

export type TraceStep = {
  kind: string
  role: "cli" | "person"
  head: string
  detail: string
}

// The chain in the order a reader walks it back. Inline `code` is rendered as code.
export const TRACE: TraceStep[] = [
  { kind: "Number", role: "cli", head: "19.4%", detail: "At 1.5× speed the word error rate is 19.4% higher (95% interval 15.6% to 23.6%)." },
  { kind: "Table cell", role: "cli", head: "P-001, row 1.5", detail: "The report cites the cell. Nobody retypes the number." },
  { kind: "Data", role: "cli", head: "`D-002`", detail: "The table records the hash of its input, `9f2f14d1…`." },
  { kind: "Rule", role: "cli", head: "H-001, version 2", detail: "Changed after the data arrived, and flagged `W-RULE-LATE`. Version 1 gave the same verdict." },
  { kind: "Verdict", role: "person", head: "`refuted`", detail: "Judged by kun-yu. Paperflow records a verdict and never computes one." },
]
