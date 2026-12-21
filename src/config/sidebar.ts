import { existsSync, readdirSync, statSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

// Sidebar builder for the Paperflow docs.
// A group appears only when its directory holds at least one page, so an empty category never renders.

const DOCS_CONTENT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../content/docs")
const PAGE_EXTENSIONS = new Set([".md", ".mdx"])

export type SidebarLink = { label: string; link: string }
export type SidebarGroup = { label: string; items: [{ autogenerate: { directory: string } }] }
export type SidebarItem = SidebarLink | SidebarGroup

export type Section = { kind: "link"; slug: string; label: string } | { kind: "group"; directory: string; label: string }

// Order of the sidebar. The reader's path is: learn what it is, use it, understand how it works, see why, get answers.
export const DOCS_SECTIONS: Section[] = [
  { kind: "group", directory: "guide", label: "Guide" },
  { kind: "group", directory: "architecture", label: "Architecture" },
  { kind: "group", directory: "decisions", label: "Decision Records" },
  { kind: "group", directory: "faq", label: "FAQ" },
]

function hasPages(directory: string): boolean {
  if (!existsSync(directory) || !statSync(directory).isDirectory()) {
    return false
  }
  return readdirSync(directory, { withFileTypes: true }).some((entry) => {
    if (entry.isFile()) {
      return PAGE_EXTENSIONS.has(path.extname(entry.name)) && !entry.name.startsWith("_")
    }
    return entry.isDirectory() && hasPages(path.join(directory, entry.name))
  })
}

// Builds the sidebar from the given content root. Exported so the test can run it on a fixture.
export function buildDocsSidebar(contentRoot: string = DOCS_CONTENT_ROOT, sections: Section[] = DOCS_SECTIONS): SidebarItem[] {
  const items: SidebarItem[] = []
  for (const section of sections) {
    if (section.kind === "link") {
      if (existsSync(path.join(contentRoot, `${section.slug}.mdx`)) || existsSync(path.join(contentRoot, `${section.slug}.md`))) {
        items.push({ label: section.label, link: `/${section.slug}/` })
      }
      continue
    }
    if (hasPages(path.join(contentRoot, section.directory))) {
      items.push({ label: section.label, items: [{ autogenerate: { directory: section.directory } }] })
    }
  }
  return items
}

export const DOCS_SIDEBAR = buildDocsSidebar()
