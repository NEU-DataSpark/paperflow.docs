// The one place that holds the site domain and the project links (verify:residue allows hosts only here).
// Served by a Cloudflare Worker on this custom domain (see AGENTS.md, deployment status).
export const SITE_URL = "https://paperflow.hagicode.com"
export const SITE_BASE = "/"

// The site slogan. The header, the home page (its heading and <title>) and the footer of every page read it from here.
export const SITE_SLOGAN = "The research flow for a new era"
// The features shown under the slogan on the home page. Each one must stay true of the product:
// `paperflow trace` walks a number to its data, a rule is frozen before the data (`W-RULE-LATE` otherwise), and `paperflow validate` runs after every change.
export const SITE_SLOGAN_FEATURES = ["Every number traced", "Every rule frozen first", "Every change checked"]

// The Worker's workers.dev address, used only to warm the deployment. Empty until the Worker exists (see AGENTS.md);
// when set, give the bare host such as "paperflow-docs.<account>.workers.dev".
export const WORKERS_DEV_HOST = ""

// The product repository (CLI and Skills): source and issues. Pages import these instead of writing the address.
export const REPO_URL = "https://github.com/NEU-DataSpark/paperflow"
export const ISSUES_URL = "https://github.com/NEU-DataSpark/paperflow/issues"
// Product design documents: the folder README and the use cases (UC-1 Reader, UC-2 Driver, UC-3 Author, UC-4 Coordinator).
export const DESIGN_DOCS_URL = "https://github.com/NEU-DataSpark/paperflow/tree/main/docs"
export const USE_CASE_READER_URL = "https://github.com/NEU-DataSpark/paperflow/blob/main/docs/use-cases/uc-1-reader.md"
export const USE_CASE_DRIVER_URL = "https://github.com/NEU-DataSpark/paperflow/blob/main/docs/use-cases/uc-2-driver.md"
export const USE_CASE_AUTHOR_URL = "https://github.com/NEU-DataSpark/paperflow/blob/main/docs/use-cases/uc-3-author.md"
export const USE_CASE_TEAM_URL = "https://github.com/NEU-DataSpark/paperflow/blob/main/docs/use-cases/uc-4-team.md"
export const SKILLS_URL = "https://github.com/NEU-DataSpark/paperflow/tree/main/skills/paperflow"
// The example study (and the example paper under papers/) that Paperflow validates in its tests.
export const DEMO_REPO_URL = "https://github.com/NEU-DataSpark/paperflow-demo"
// The ASR demo study (does time-compressing audio speed up speech recognition?). The home page hero traces one of its numbers.
export const ASR_DEMO_REPO_URL = "https://github.com/NEU-DataSpark/paperflow-demo-asr-compressed-audio"
// Paperflow Viewer: the image that `paperflow viewer` runs, and its source.
export const VIEWER_REPO_URL = "https://github.com/NEU-DataSpark/paperflow-viewer"
export const DOCS_REPO_URL = "https://github.com/NEU-DataSpark/paperflow.docs"

// The npm package name decided in D20. The `@neu-dataspark` scope was not registered when the decision was logged (2026-12-20),
// so no page may say the package is published until PACKAGE_PUBLISHED is true. Flip it when the first release is on npm.
export const PACKAGE_NAME = "@neu-dataspark/paperflow"
export const PACKAGE_PUBLISHED = false
// Minimum Node version (`engines.node` in the product repository, decision D22).
export const NODE_MIN_VERSION = "22"
