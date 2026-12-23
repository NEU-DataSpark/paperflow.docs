# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Greenfield: the repository holds only `README.md`, `LICENSE`, `NOTICE` and `.gitea/workflows/sync-main.yml`. The brief asks to follow the architecture of the Pinshuo docs site (`pinshuo-mono/repos/Pinshuo.Docs`: Astro + Starlight, `src/content/docs/` content tree, sidebar builder, verification scripts, GitHub Actions deploy to `gh-pages`, Cloudflare Worker). Delegated: Astro + Starlight, because the owner named that site as the structural reference. The exact toolchain and pnpm / Vite Plus versions are not separately confirmed and follow the Paperflow repository (pnpm, Vite Plus, no semicolons, `printWidth: 200`).

## Users

Primary: researchers who run basic research with an LLM and want to install the Paperflow CLI and Skills, set up a study, and keep it valid. Secondary (confirmed): reviewers and collaborators who must read a study's structure and check its evidence chain without having built it. Contributors who want design decisions are a likely third audience but were not confirmed. The product repository names the two roles Reader (reviews or relies on a study) and Driver (moves a study forward, usually with an LLM). Readers are English-speaking.

Job to be done: understand what Paperflow does and does not do, get a study running, and, as a reviewer, follow a claim back through products, hypotheses and sources.

## Product Purpose

The docs site is the usage and reference documentation for Paperflow (`paperflow-org/paperflow`): a TypeScript CLI (`@neu-dataspark/paperflow`, command `paperflow`) plus a matching set of Skills that support the construction process of basic research. The CLI manages folder structure, common definitions, queries and links between research objects, and validates that a study follows the agreed structure and is complete. The Skills guide an LLM through the research chain with the CLI. Success: a researcher can go from install to a valid study by reading the site, and a reviewer can read how a study is structured and how its evidence is checked.

## Positioning

Paperflow is a constraint gate and structure-and-relationship manager, not a builder or judge. The CLI never builds products and never computes or judges a verdict (Paperflow `AGENTS.md` and `docs/README.md`); it only checks structure, format, completeness, references and hashes. A neighbouring research tool that builds results or scores conclusions could not truthfully say this. The docs must keep that boundary visible.

## Operating Context

Readers work in a terminal and in a git repository per study, with an LLM doing most steps of the research chain (data code, analysis, interface, judgment). They use the CLI with `--json` and exit codes in scripts and CI, and the Skills in `skills/paperflow/` (register-source, draft-hypothesis, design-product, write-section, judge-hypothesis, read-status, migrate). A worked example study lives in the separate `paperflow-demo` repository. Node 22 or later is required; distribution is through npm and `npx` only, with no single-file binary.

## Capabilities and Constraints

- Confirmed CLI scope: folder structure (`init`, `new`, `retire`), common queries (`get`, `ls`, `refs`, `used-by`, `trace`, `impact`, `status`), links (`link`, `unlink`), validation (`validate`, `verify`, `freeze`), generated overview and graphs (`readme`, `graph`). Every command supports `--json`. Exit codes: `0` OK, `1` validation errors, `2` usage error, `3` internal error or not implemented. Issues carry stable codes such as `E-REF`.
- Terminology to keep: study, source, hypothesis, product, decision rule, verdict, freeze, issue code. Hypothesis verdict has six values: `untested`, `inconclusive`, `supported`, `refuted`, `mixed`, `not_supported`.
- Content groups confirmed for the site: guide, architecture, decision records, FAQ. Blog, research reports, download and release-notes pages were offered and not selected.
- Language: English only. The Paperflow repository requires all content in English. The current `README.md` of this repository is in Chinese and conflicts with that rule; whether to translate it was not decided.
- Delivery: GitHub Actions checks, publish to a `gh-pages` branch, Cloudflare Worker (the Pinshuo chain). Domain, Worker name and account details are not provided and are undecided. The repository is `local-hub-source`: NAS Gitea is the source and `.gitea/workflows/sync-main.yml` fast-forwards `main` to GitHub.
- Not confirmed: analytics, consent prompts, and any cross-site header or footer. The Pinshuo site inherits these from a shared plugin; do not assume Paperflow wants them.
- Licence Apache-2.0, copyright NEU DataSpark. Project links must come from one config file, not be hard-coded in content.
- Facts still unsettled in the product: the package `@neu-dataspark/paperflow` was not on the public npm registry on 2026-12-21 (a lookup returned 404), so install instructions must not claim it is published until it is.

## Brand Commitments

Name: Paperflow (docs repository: `Paperflow.Docs`, registered as "Paperflow Docs"). Owner: NEU DataSpark. Slogan: "The research flow for a new era" (`SITE_SLOGAN` in `site.config.mjs`), shown next to the site title in the header on wide screens, under the home page title, in the home page `<title>` and social title, and at the foot of every page. The home page follows it with three features (`SITE_SLOGAN_FEATURES`): "Every number traced", "Every rule frozen first", "Every change checked". The slogan leaves the LLM out on purpose: the owner wants the research flow, not the LLM, in front. A repository icon exists at `.hagicode/icons/paperflow.avif` in the monorepo root; the site logo, chosen by the owner on 2026-12-22, is three stacked sheets fading from signal cyan to paper (`src/assets/logo-*.svg`, also the favicon). Brand colours, decided by the owner on 2026-12-22 after comparing five directions (option C): night indigo (hue 280, the ground: the icon and a faint tint in the grays) and signal cyan (hue 210 to 228, Paperflow itself: the record and its checks, links, buttons and the Starlight accent). They are the colours of the repository icon, and the same pair is used by Paperflow Viewer, where the cyan stays at least 60 degrees of hue away from every verdict colour. Amber is kept as the colour of the person (decisions and verdicts) in the hero and the cycle, and the LLM lane of the cycle is violet so that the three roles remain distinct. The tokens are `--pf-indigo`, `--pf-cyan` and `--pf-amber` in `src/styles/starlight-override.css`. The brief asks to take over the Pinshuo site's design philosophy, which is recorded here as principles only; visual decisions belong to later design work.

## Evidence on Hand

- `repos/paperflow/docs/README.md` and `docs/use-cases/` (UC-1 Reader, UC-2 Driver, UC-3 Author): the product design, with expectation checks. The earlier decision log and spec copy were removed from the product repository on 2026-12-20.
- `repos/paperflow/skills/paperflow/`: the Skills and `references/issues.md`.
- `repos/paperflow-demo/`: example study (associativity of addition) with expected validation results.
- Structural reference: `pinshuo-mono/repos/Pinshuo.Docs` and its `PRODUCT.md`.
- Absent, and not to be invented: testimonials, named users, benchmarks, download counts, published package statistics, screenshots of a real research project.

## Product Principles

- Say plainly what is done and what is not; mark planned or undecided items as such.
- Keep the boundary visible: Paperflow checks structure and evidence, it never builds or judges.
- Contracts come before implementations: commands, JSON shapes, exit codes and issue codes are documented as stable contracts and checked against the repository.
- Every claim traces back to its source: pages cite the decision, command or Skill they come from, in the way a study cites its evidence.
- Facts live in one place; pages read them from one source instead of repeating them.

## Accessibility & Inclusion

Readers include non-native English speakers, so use plain, literal language and define terms on first use. Meet WCAG AA contrast, keyboard navigation and focus visibility, and respect `prefers-reduced-motion`. Code and terminal blocks must be readable and copyable.
