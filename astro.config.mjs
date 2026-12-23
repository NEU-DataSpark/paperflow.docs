import { defineConfig } from "astro/config"
import starlight from "@astrojs/starlight"
import sitemap from "@astrojs/sitemap"
import mdx from "@astrojs/mdx"
import rehypeExternalLinks from "rehype-external-links"
import { unified } from "@astrojs/markdown-remark"

import { DOCS_SIDEBAR } from "./src/config/sidebar.ts"
import { DOCS_REPO_URL, REPO_URL, SITE_BASE, SITE_URL } from "./site.config.mjs"

// https://astro.build/config
// English only: one locale at the root. Hosts and project links come from site.config.mjs.
export default defineConfig({
  site: SITE_URL,
  base: SITE_BASE,
  build: {
    inlineStylesheets: "never",
  },
  markdown: {
    processor: unified({ rehypePlugins: [[rehypeExternalLinks, { target: "_blank", rel: ["noopener", "noreferrer"] }]] }),
  },
  integrations: [
    starlight({
      title: "Paperflow",
      // The mark next to the title: three stacked sheets fading from signal cyan to paper. The light file is for the light theme.
      logo: { dark: "./src/assets/logo-dark.svg", light: "./src/assets/logo-light.svg" },
      description: "Documentation for Paperflow: a command-line tool and a set of Skills that keep a research study structured, referenced and checkable.",
      social: [{ icon: "github", label: "GitHub", href: REPO_URL }],
      editLink: { baseUrl: `${DOCS_REPO_URL}/edit/main/` },
      lastUpdated: true,
      sidebar: DOCS_SIDEBAR,
      customCss: ["./src/styles/starlight-override.css"],
      // The slogan from site.config.mjs: next to the site title, under every page, in the home page <title>, and in the home page hero.
      components: {
        SiteTitle: "./src/components/site/SiteTitle.astro",
        Footer: "./src/components/site/Footer.astro",
        Hero: "./src/components/site/Hero.astro",
      },
      routeMiddleware: "./src/routeData.ts",
    }),
    mdx(),
    sitemap(),
  ],
  scopedStyleStrategy: "where",
})
