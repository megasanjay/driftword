import { SITE_URL } from "./shared/utils/site";

const title = "Driftword: a calm word puzzle";
const description =
  "A calm word puzzle. Spell words from a ring of letters to find every hidden one. Endless games, no timer and no account.";

export default defineNuxtConfig({
  modules: ["@nuxt/ui"],

  routeRules: {
    // Plain HTML, so search engines and link previews can read it
    "/": { prerender: true },
    // The game lives in the browser
    "/play": { ssr: false },
  },

  devtools: { enabled: true },

  // Light only
  ui: {
    colorMode: false,
  },

  app: {
    head: {
      title,
      htmlAttrs: { lang: "en" },
      meta: [
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1, viewport-fit=cover",
        },
        { name: "description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Driftword" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: `${SITE_URL}/og.png` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        {
          property: "og:image:alt",
          content: "Driftword spelled in letter tiles over soft waves",
        },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "theme-color", content: "#afc0bc" },
        { name: "apple-mobile-web-app-title", content: "Driftword" },
        { name: "mobile-web-app-capable", content: "yes" },
        {
          name: "apple-mobile-web-app-status-bar-style",
          content: "default",
        },
      ],
      link: [
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        { rel: "manifest", href: "/site.webmanifest" },
      ],
    },
  },

  css: ["~/assets/css/main.css"],

  compatibilityDate: "2026-12-01",
});
