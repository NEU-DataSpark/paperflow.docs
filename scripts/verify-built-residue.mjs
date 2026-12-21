import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { RESIDUE_PATTERNS } from "./residue-patterns.mjs"

// Scans the built site for residue and for internal links that point at no built page.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dist = path.join(root, "dist")
if (!fs.existsSync(dist)) {
  console.error("Built residue check failed: dist/ does not exist. Run `pnpm run build` first.")
  process.exit(1)
}

const htmlFiles = []
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (/\.(html|js|mjs|css|json|xml|txt|svg)$/.test(entry.name)) htmlFiles.push(full)
  }
}
walk(dist)

const problems = []
for (const file of htmlFiles) {
  const rel = path.relative(dist, file)
  const text = fs.readFileSync(file, "utf8")
  for (const pattern of RESIDUE_PATTERNS) {
    if (pattern.regex.test(text)) problems.push(`${rel}: residue (${pattern.name})`)
  }
  if (!file.endsWith(".html")) continue
  for (const match of text.matchAll(/\shref="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    const href = match[1]
    if (href.startsWith("//")) continue
    const target = path.join(dist, decodeURIComponent(href))
    const exists = fs.existsSync(target) && fs.statSync(target).isFile() ? true : fs.existsSync(path.join(target, "index.html"))
    if (!exists) problems.push(`${rel}: broken internal link ${href}`)
  }
}

if (problems.length > 0) {
  for (const problem of [...new Set(problems)]) console.error(problem)
  console.error(`Built residue check failed: ${new Set(problems).size} problem(s).`)
  process.exit(1)
}
console.log(`Built residue check passed: ${htmlFiles.length} built files, no residue and no broken internal link.`)
