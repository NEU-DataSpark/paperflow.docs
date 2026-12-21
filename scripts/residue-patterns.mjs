// Shared residue rules for the Paperflow docs.
// Brand strings are split in the source so that these rules do not match themselves.
import fs from "node:fs"
import path from "node:path"
import { execFileSync } from "node:child_process"

export const RESIDUE_PATTERNS = [
  // Names of the sibling documentation sites this repository's structure was taken from, and of other products.
  { name: "sibling product name (first)", regex: new RegExp("Pin" + "shuo", "i") },
  { name: "sibling product name (second)", regex: new RegExp("Mod" + "Sift", "i") },
  { name: "sibling product name (third)", regex: new RegExp("Super" + "Ducky", "i") },
  { name: "sibling product name (zh)", regex: new RegExp("拼" + "说") },
  // The parent brand domain is allowed only as this site's own host, which lives in site.config.mjs (the host check covers that).
  { name: "parent brand repository", regex: new RegExp("hagi" + "code-org", "i") },
]

// Files that may carry the residue words legitimately (structure source, product facts and attribution).
export const RESIDUE_EXEMPT_FILES = new Set(["AGENTS.md", "PRODUCT.md", "LICENSE", "NOTICE"])

// The only file that may hard-code a host.
export const SITE_CONFIG_FILE = "site.config.mjs"
// Registry-neutrality tooling and its tests name registry hosts on purpose.
export const HOST_EXEMPT_FILES = /^scripts\/check-registry-neutrality/

const TEXT_EXTENSIONS = new Set([".md", ".mdx", ".mjs", ".js", ".cjs", ".ts", ".tsx", ".astro", ".css", ".json", ".jsonc", ".yml", ".yaml", ".svg", ".txt", ".xml", ".html"])

export function listTrackedFiles(root) {
  try {
    const out = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "-z"], { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 })
    return out.split("\0").filter(Boolean)
  } catch {
    return walk(root, root)
  }
}

function walk(root, dir) {
  const files = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", "dist", ".git", ".astro"].includes(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...walk(root, full))
    else files.push(path.relative(root, full))
  }
  return files
}

export function isTextFile(relativePath) {
  return TEXT_EXTENSIONS.has(path.extname(relativePath).toLowerCase()) || path.basename(relativePath) === "CNAME"
}

// Scans text files under the given root and returns [{file, line, pattern}] for each residue hit.
export function scanResidue(root, files = listTrackedFiles(root), patterns = RESIDUE_PATTERNS) {
  const hits = []
  for (const file of files) {
    if (RESIDUE_EXEMPT_FILES.has(path.basename(file)) || !isTextFile(file)) continue
    const full = path.join(root, file)
    if (!fs.existsSync(full)) continue
    const lines = fs.readFileSync(full, "utf8").split("\n")
    lines.forEach((line, index) => {
      for (const pattern of patterns) {
        if (pattern.regex.test(line)) hits.push({ file, line: index + 1, pattern: pattern.name })
      }
    })
  }
  return hits
}

// Hard-coded host check: only site.config.mjs may name a host in source files.
export function scanHardcodedHosts(root, files = listTrackedFiles(root)) {
  const hostRegex = /https?:\/\/(?!www\.w3\.org\/|astro\.build\/)[a-z0-9-]+(\.[a-z0-9-]+)+/i
  const hits = []
  for (const file of files) {
    if (file === SITE_CONFIG_FILE || HOST_EXEMPT_FILES.test(file)) continue
    if (!/^(src|scripts|tests|public)\//.test(file) && file !== "astro.config.mjs") continue
    if (!isTextFile(file)) continue
    const full = path.join(root, file)
    if (!fs.existsSync(full)) continue
    fs.readFileSync(full, "utf8")
      .split("\n")
      .forEach((line, index) => {
        if (hostRegex.test(line)) hits.push({ file, line: index + 1, pattern: "hard-coded host" })
      })
  }
  return hits
}
