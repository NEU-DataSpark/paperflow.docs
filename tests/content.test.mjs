import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { findContentProblems } from "../scripts/content-rules.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

test("the real content tree passes every content rule", () => {
  assert.deepEqual(findContentProblems(path.join(root, "src/content/docs")), [])
})

test("a page without a description, with non-English text or with a host is reported", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "paperflow-content-"))
  try {
    const host = "https" + "://example.org" // built at runtime so this test file names no host
    fs.writeFileSync(path.join(tmp, "a.mdx"), "---\ntitle: A\n---\nbody\n", "utf8")
    fs.writeFileSync(path.join(tmp, "b.mdx"), "---\ntitle: B\ndescription: ok\n---\n\u4f60\u597d\n", "utf8")
    fs.writeFileSync(path.join(tmp, "c.mdx"), `---\ntitle: C\ndescription: ok\n---\nsee ${host}/x\n`, "utf8")
    fs.writeFileSync(path.join(tmp, "d.mdx"), "---\ntitle: D\ndescription: fine\n---\nplain\n", "utf8")
    const problems = findContentProblems(tmp)
    assert.deepEqual(
      problems.map((problem) => `${problem.file}: ${problem.message}`),
      ["a.mdx: missing description", "b.mdx: contains non-English text; the docs are English only", "c.mdx: names a host; import the link from site.config.mjs"],
    )
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
})
