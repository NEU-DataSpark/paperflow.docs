# Paperflow Docs: agent guide

For people, see `README.md`. For who the site is for and what it must preserve, see `PRODUCT.md`. This repository is a child repository of paperflow-mono: commit inside it, never in the root repository.

## Background

This is the documentation site of Paperflow (`paperflow-org/paperflow`, in the monorepo `repos/paperflow`). It documents the product and holds no product code. The facts come from the product repository. Its `docs/README.md` and the use cases in `docs/use-cases/` (UC-1 Reader, UC-2 Driver, UC-3 Author, UC-4 Coordinator), the Skills in `skills/paperflow/`, the CLI `--help` and its `AGENTS.md` are authoritative over everything written here. The decision log and the spec copy that this site was first written from were removed from that repository on 2026-12-20, so `decisions/index.mdx` lists only decisions that can be checked in the current code and Skills.

The site skeleton (architecture) is taken from the Pinshuo docs site (`pinshuo-mono/repos/Pinshuo.Docs`): an Astro and Starlight site with a `src/content/docs/` tree grouped by topic, a sidebar builder that hides empty groups, residue and content checks, registry neutrality, and a GitHub Actions deploy to `gh-pages` that a Cloudflare Worker serves. The content is all Paperflow's own. This repository did not take over the shared header, footer, promotion card or analytics plugin of that site, and none of them is configured here.

## Language

**Everything in this repository is in English**, following the Paperflow repository rule: pages, code, comments, commit messages, branch names and pull request text. `pnpm run verify:content` fails on non-English text in a page. This site has one locale at the root and no translation layer.

## Layout

| Path | Purpose |
| --- | --- |
| `src/content/docs/` | The pages. Groups: `guide/`, `architecture/`, `decisions/`, `faq/`. The home page is `index.mdx` |
| `src/config/sidebar.ts` | Sidebar builder. The order of groups is `DOCS_SECTIONS`. A group with no page is not shown |
| `site.config.mjs` | The only file that may name a host or a project link. Also holds `SITE_SLOGAN`, `SITE_SLOGAN_FEATURES`, `WORKERS_DEV_HOST`, `PACKAGE_NAME`, `PACKAGE_PUBLISHED`, `NODE_MIN_VERSION` and the project links. Pages import from it |
| `src/components/site/` | Starlight overrides `SiteTitle`, `Footer` and `Hero`: they add the slogan to the header (wide screens) and to the foot of every page, and `Hero` swaps in the home page hero |
| `src/components/home/` | Home page parts: the hero (`HomeHero.astro`), the scrolling story (`StoryScroll.astro`, steps and pictures in `story.ts`), the screenshots, the trace chain and the paper section (`Proof.astro`, `Shot.astro`, facts in `trace.ts`). Also the interactive phases shown on `guide/how-it-works.mdx` (`PaperflowCycle.astro`; the research cycle in `cycle.ts`, the paper and poster flows in `flows.ts`) |
| `src/assets/home/` | The pictures of the home page: generated illustrations, Paperflow Viewer screenshots and a page of the demo paper. Raster pictures are AVIF, as source files and as served. Its `README.md` says how each was made and how to add one |
| `src/routeData.ts` | Route middleware: puts the slogan in the home page `<title>` and social title |
| `astro.config.mjs` | Astro and Starlight configuration |
| `src/styles/starlight-override.css` | Site CSS. Defines the brand colours `--pf-indigo` (night indigo: the icon and the tint of Starlight's grays) and `--pf-cyan` (signal cyan: Paperflow, the record and its checks; also the Starlight accent), and the role colour `--pf-amber` (the person and the verdict), for both themes. Components use these tokens and do not define their own copies |
| `src/assets/logo-dark.svg`, `src/assets/logo-light.svg` | The logo next to the site title (Starlight `logo` in `astro.config.mjs`): three stacked sheets fading from signal cyan at the back to paper at the front, with a cyan fold. The gaps between the sheets are cut out with masks, so the mark sits on any ground. The dark file is paper and bright cyan; the light file is night indigo and deep cyan |
| `public/favicon.svg` | The icon: the same three sheets on a night indigo tile. Paperflow Viewer uses the same file, and the monorepo repository icon (`.hagicode/icons/paperflow.svg`, `.avif`) is the same drawing on a full-bleed square |
| `scripts/` | `verify-residue`, `verify-content` (rules in `content-rules.mjs`), `verify-built-residue`, `check-registry-neutrality`, `warm-deployment-domains` |
| `tests/` | Node tests for the scripts and the sidebar |
| `.github/workflows/` | `docs-ci.yml` (pull requests and `main`) and `docs-deploy-gh-pages.yml` (publish) |
| `.github/gh-pages/wrangler.jsonc` | Worker configuration published to `gh-pages` next to `dist/` |
| `.gitea/workflows/sync-main.yml` | Fast-forwards `main` from the NAS to GitHub. It needs the secret `GH_SYNC_TOKEN` |

## Commands

Run them at the repository root.

```bash
pnpm install
pnpm run dev
pnpm run build
pnpm run build:ci          # build, then built-residue and content checks
pnpm run check             # format and lint (Vite Plus: no semicolons, printWidth 200)
pnpm run typecheck
pnpm run verify:residue
pnpm run test              # residue, content, sidebar, warm-up and registry tests
pnpm run check:registry
```

pnpm is pinned in `package.json` (`packageManager`). `pnpm-lock.yaml` is the only lockfile. The local registry mirror belongs only in `~/.npmrc`; never commit a `registry=` line or a mirror address. `pnpm run check:registry` checks that. If the mirror is unreachable, install with `pnpm install --registry https://registry.npmjs.org/`; the lockfile does not record the registry.

## Content rules

- Write only facts that the product repository supports. Planned or undecided items are written as such. Do not invent users, benchmarks, download counts or screenshots.
- The CLI never builds products and never judges conclusions. Do not write a page that suggests it does. This boundary must stay visible.
- `@paperflow-org/paperflow` is on npm (first version 2026-12-23), so `PACKAGE_PUBLISHED` in `site.config.mjs` is `true` and the install text on the home page, the getting-started page and the FAQ uses `npx`.
- The poster flow in `flows.ts` follows `docs/design/posters.md` and the Skill `write-poster` of the product repository. It is marked as planned and names no command, Skill or issue code, because posters are not released. When they are, check the steps against the product, add the commands and remove the planned marks.
- The home page follows one real value from the ASR demo study (`ASR_DEMO_REPO_URL`). It lives in `src/components/home/trace.ts`, whose header names the file each value comes from; re-check it, and retake the screenshots, when that study changes.
- A generated illustration is labelled "Illustration" and never shows the product. A picture of the product is a real screenshot.
- `src/content/docs/guide/issue-codes.mdx` mirrors `skills/paperflow/references/issues.md` in the product repository, and `guide/cli-reference.mdx` mirrors the CLI help. When a command, option or issue code changes there, change these pages in the same round.
- Commands shown in pages must work. Run them against a scratch study before writing them down.
- Every page has a `title` and a `description` of at most 200 characters. Quote them in the front matter, because a colon breaks unquoted YAML.
- Links to the product repository, issues and demo come from `site.config.mjs`. In MDX use `<a href={REPO_URL}>`, because an expression does not work inside the `(...)` of a Markdown link.
- The names of the sibling documentation sites must not appear in files other than `AGENTS.md`, `PRODUCT.md`, `LICENSE` and `NOTICE` (`verify:residue` checks this, and `verify:built-residue` checks the built pages).

## Site domain and deployment

- Domain: `https://paperflow.hagicode.com`, set in `site.config.mjs` (`SITE_URL`). The canonical links and the sitemap follow it.
- Flow: a push to `main` runs `docs-ci.yml` and `docs-deploy-gh-pages.yml`. Both run `check:registry`, `check` (format and lint), `verify:residue`, `test` and `build:ci`. The deploy workflow publishes `dist/` plus `.github/gh-pages/wrangler.jsonc` as an orphan commit to the `gh-pages` branch, then warms the deployment domains with `scripts/warm-deployment-domains.mjs`. The workflow never calls Cloudflare itself.
- The Cloudflare Worker `paperflow-docs` watches `gh-pages` through Workers Builds and runs `npx wrangler deploy` (connected, see the status below).

### Deployment status (2026-12-21)

- Done: the Worker `paperflow-docs` exists, and the custom domain `paperflow.hagicode.com` is bound to it (Cloudflare created the proxied `AAAA 100::` record). The site returns 200. The first version was uploaded by hand with `cf deploy --prebuilt` (see below), so it shows whatever `dist/` was current at that time, not necessarily `main`.
- Done: the repository moved from `NEU-DataSpark` to `paperflow-org` on 2026-12-23. The Cloudflare GitHub App is installed on `paperflow-org` and the Worker is reconnected to `paperflow-org/paperflow.docs`; Workers Builds deployed `gh-pages` successfully after the move.
- Done: the watched branch is `gh-pages`, the deploy command is `npx wrangler deploy`, the build command is empty and Previews are off. To change the branch or Previews later use `cf builds workers edit <Worker id> --git-repository-branch <branch> --previews-enabled=false`; the repository fields are already set and are not accepted as flags. Do not enable Previews: the preview deploy command `npx wrangler preview` always fails.
- Not done: `WORKERS_DEV_HOST` in `site.config.mjs` is empty. The first `wrangler deploy` from Workers Builds turns on the workers.dev address (`workers_dev: true`); put that host there afterwards so the warm-up checks it too. Until then the warm-up checks only the site domain.

Manual deploy, when Workers Builds is not available: build, copy `dist/` to a scratch folder, run `cf deploy . --dry-run` there once to generate `.cloudflare/output/v1/workers/default/worker.config.json`, set it to `{"name":"paperflow-docs","compatibilityDate":"<date from the generated file>","domains":["paperflow.hagicode.com"]}`, then run `cf deploy --prebuilt`. Add `--dry-run` first. Check the result with `cf workers list` and by opening the site.

Account ids, emails and tokens never go into the repository.

## Repository workflow

This repository is `local-hub-source`: the NAS Gitea is the source (`origin`), and GitHub is the remote `github`. Push only to `origin`, never to `github`, and never force-push. `.gitea/workflows/sync-main.yml` fast-forwards `main` to GitHub; that is also what triggers the deploy workflow.
