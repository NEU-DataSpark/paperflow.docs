import fs from "node:fs"
import path from "node:path"

// Content rules for the docs pages. Everything in this repository is English (the Paperflow repository rule),
// every page needs a title and a description, and a page names a host only through site.config.mjs.
const CJK = /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af\uff00-\uffef]/u
const HOST = /https?:\/\/[a-z0-9-]+(\.[a-z0-9-]+)+/i

export function listPages(dir) {
  if (!fs.existsSync(dir)) return []
  const pages = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) pages.push(...listPages(full))
    else if (/\.mdx?$/.test(entry.name) && !entry.name.startsWith("_")) pages.push(full)
  }
  return pages.sort()
}

export function frontmatter(text) {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(text)
  if (!match) return null
  const fields = {}
  for (const line of match[1].split("\n")) {
    const field = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line)
    if (field) fields[field[1]] = field[2].replace(/^["']|["']$/g, "")
  }
  return fields
}

// Returns [{file, message}] for every page that breaks a rule.
export function findContentProblems(dir) {
  const problems = []
  for (const file of listPages(dir)) {
    const rel = path.relative(dir, file)
    const text = fs.readFileSync(file, "utf8")
    const fields = frontmatter(text)
    if (!fields) {
      problems.push({ file: rel, message: "missing front matter" })
      continue
    }
    if (!fields.title) problems.push({ file: rel, message: "missing title" })
    if (!fields.description) problems.push({ file: rel, message: "missing description" })
    else if (fields.description.length > 200) problems.push({ file: rel, message: `description is ${fields.description.length} characters, keep it at 200 or fewer` })
    if (CJK.test(text)) problems.push({ file: rel, message: "contains non-English text; the docs are English only" })
    if (HOST.test(text)) problems.push({ file: rel, message: "names a host; import the link from site.config.mjs" })
  }
  return problems
}
