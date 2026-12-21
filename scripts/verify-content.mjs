import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { findContentProblems } from "./content-rules.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const problems = findContentProblems(path.join(root, "src/content/docs"))
if (problems.length > 0) {
  for (const problem of problems) console.error(`${problem.file}: ${problem.message}`)
  console.error(`Content check failed: ${problems.length} problem(s).`)
  process.exit(1)
}
const count = fs.existsSync(path.join(root, "src/content/docs")) ? "all" : "no"
console.log(`Content check passed: ${count} pages have a title, a description, English text and no hard-coded hosts.`)
