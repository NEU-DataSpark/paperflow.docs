# Paperflow Docs: agent guide

For people, see `README.md`. For who the site is for and what it must preserve, see `PRODUCT.md`. This repository is a child repository of the NEU-DataSpark monorepo: commit inside it, never in the root repository.

## Background

This is the documentation site of Paperflow (`NEU-DataSpark/paperflow`, in the monorepo `repos/paperflow`). It documents the product and holds no product code. The facts come from the product repository, and `docs/decisions.md` there is authoritative over everything written here.

The site skeleton (architecture) is taken from the Pinshuo docs site (`pinshuo-mono/repos/Pinshuo.Docs`): an Astro and Starlight site with a `src/content/docs/` tree grouped by topic, a sidebar builder that hides empty groups, residue and content checks, registry neutrality, and a GitHub Actions deploy to `gh-pages` that a Cloudflare Worker serves. The content is all Paperflow's own. This repository did not take over the shared header, footer, promotion card or analytics plugin of that site, and none of them is configured here.

## Language

**Everything in this repository is in English**, following the Paperflow repository rule: pages, code, comments, commit messages, branch names and pull request text. `pnpm run verify:content` fails on non-English text in a page. This site has one locale at the root and no translation layer.

## Layout

| Path | Purpose |
| --- | --- |
| `src/content/docs/` | The pages. Groups: `guide/`, `architecture/`, `decisions/`, `faq/`. The home page is `index.mdx` |
| `src/config/sidebar.ts` | Sidebar builder. The order of groups is `DOCS_SECTIONS`. A group with no page is not shown |
| `site.config.mjs` | The only file that may name a host or a project link. Also holds `PACKAGE_NAME`, `PACKAGE_PUBLISHED` and `NODE_MIN_VERSION`. Pages import from it |
| `astro.config.mjs` | Astro and Starlight configuration |
| `src/styles/starlight-override.css` | Site CSS. The colours are a neutral placeholder, because no brand palette has been decided |
| `public/favicon.svg` | A placeholder letter mark. Replace it when a logo is decided |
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
- Do not say the package is published until it is. `PACKAGE_PUBLISHED` in `site.config.mjs` is `false`; flip it when `@neu-dataspark/paperflow` is on npm, and the install text on the home page, the getting-started page and the FAQ changes with it. The `@neu-dataspark` scope was not registered when decision D20 was logged.
- `src/content/docs/guide/issue-codes.mdx` mirrors `skills/paperflow/references/issues.md` in the product repository, and `guide/cli-reference.mdx` mirrors the CLI help. When a command, option or issue code changes there, change these pages in the same round.
- Commands shown in pages must work. Run them against a scratch study before writing them down.
- Every page has a `title` and a `description` of at most 200 characters. Quote them in the front matter, because a colon breaks unquoted YAML.
- Links to the product repository, issues and demo come from `site.config.mjs`. In MDX use `<a href={REPO_URL}>`, because an expression does not work inside the `(...)` of a Markdown link.
- The names of the sibling documentation sites must not appear in files other than `AGENTS.md`, `PRODUCT.md`, `LICENSE` and `NOTICE` (`verify:residue` checks this, and `verify:built-residue` checks the built pages).

## Site domain and deployment

- Domain: `https://paperflow.hagicode.com`, set in `site.config.mjs` (`SITE_URL`). The canonical links and the sitemap follow it.
- Flow: a push to `main` runs `docs-ci.yml` and `docs-deploy-gh-pages.yml`. Both run `check:registry`, `verify:residue`, `test` and `build:ci`. The deploy workflow publishes `dist/` plus `.github/gh-pages/wrangler.jsonc` as an orphan commit to the `gh-pages` branch, then warms the deployment domains with `scripts/warm-deployment-domains.mjs`. The workflow never calls Cloudflare itself.
- A Cloudflare Worker named `paperflow-docs` is meant to watch `gh-pages` through Workers Builds and run `npx wrangler deploy`.

### Deployment status (2026-12-20)

Configured in this repository only. Nothing on Cloudflare or GitHub has been created or changed. Still to do, by someone with the account:

1. Create the Worker `paperflow-docs` (the name in `wrangler.jsonc`).
2. Connect it to `NEU-DataSpark/paperflow.docs` with Workers Builds: branch `gh-pages`, build command empty, deploy command `npx wrangler deploy`. Install the Cloudflare GitHub App on the organisation if it is not installed.
3. Attach the custom domain `paperflow.hagicode.com` to the Worker in Cloudflare (it is not written in `wrangler.jsonc`).
4. Put the Worker's workers.dev host into `WORKERS_DEV_HOST` in `site.config.mjs`, so that the warm-up also checks it. Until then the warm-up checks only the site domain, which fails until step 3 is done.
5. Check the result with `cf builds list` and by opening the site, and update this section.

Account ids, emails and tokens never go into the repository.

## Repository workflow

This repository is `local-hub-source`: the NAS Gitea is the source (`origin`), and GitHub is the remote `github`. Push only to `origin`, never to `github`, and never force-push. `.gitea/workflows/sync-main.yml` fast-forwards `main` to GitHub; that is also what triggers the deploy workflow.
