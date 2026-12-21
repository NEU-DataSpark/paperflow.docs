import { test } from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"

import { DOCS_SECTIONS, buildDocsSidebar } from "../src/config/sidebar.ts"

const SECTIONS = [
  { kind: "link", slug: "overview", label: "Overview" },
  { kind: "group", directory: "guide", label: "Guide" },
  { kind: "group", directory: "faq", label: "FAQ" },
]

test("a group with no pages is omitted from the sidebar, and groups with pages are kept", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "paperflow-sidebar-"))
  try {
    fs.writeFileSync(path.join(tmp, "overview.mdx"), "---\ntitle: x\n---\n", "utf8")
    fs.mkdirSync(path.join(tmp, "guide"))
    fs.writeFileSync(path.join(tmp, "guide", "a.mdx"), "---\ntitle: a\n---\n", "utf8")
    fs.mkdirSync(path.join(tmp, "faq")) // temporary empty category
    const items = buildDocsSidebar(tmp, SECTIONS)
    assert.deepEqual(
      items.map((item) => item.label),
      ["Overview", "Guide"],
    )
    assert.deepEqual(items[1].items, [{ autogenerate: { directory: "guide" } }])
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
})

test("a link entry is omitted when its page does not exist", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "paperflow-sidebar-link-"))
  try {
    assert.deepEqual(buildDocsSidebar(tmp, SECTIONS), [])
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
})

test("the real sidebar lists the four content groups in reading order", () => {
  assert.deepEqual(
    DOCS_SECTIONS.map((section) => section.label),
    ["Guide", "Architecture", "Decision Records", "FAQ"],
  )
})
