# Paperflow.Docs

> Paperflow: the research flow for a new era. Every number traced, every rule frozen first, every change checked.

The documentation site of Paperflow. It holds the usage guide, the architecture notes, the decision records and the FAQ.

The product itself is at [NEU-DataSpark/paperflow](https://github.com/NEU-DataSpark/paperflow).

## Develop

The site is built with Astro and Starlight. It uses pnpm and Node 22 or later.

```sh
pnpm install
pnpm run dev          # local preview
pnpm run build:ci     # build, then check the built site
pnpm run typecheck
pnpm run verify:residue && pnpm run test
```

Everything in this repository is in English. See [AGENTS.md](AGENTS.md) for the structure, the content rules and the deployment, and [PRODUCT.md](PRODUCT.md) for who the site is for.

## License

Apache-2.0, see [LICENSE](LICENSE) and [NOTICE](NOTICE).
