// Starlight route middleware: the home page's <title> and social title carry the slogan from site.config.mjs.
import { defineRouteMiddleware } from "@astrojs/starlight/route-data"
import { SITE_SLOGAN } from "../site.config.mjs"

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute
  if (route.id !== "") return
  const title = `${route.siteTitle}: ${SITE_SLOGAN}`
  for (const tag of route.head) {
    if (tag.tag === "title") tag.content = title
    else if (tag.tag === "meta" && tag.attrs && (tag.attrs.property === "og:title" || tag.attrs.name === "twitter:title")) tag.attrs.content = title
  }
})
