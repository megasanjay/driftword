export default defineNuxtConfig({
  modules: ["@nuxt/ui"],

  // Everything except the puzzles lives in the browser
  ssr: false,

  devtools: { enabled: true },

  // Light only
  ui: {
    colorMode: false,
  },

  app: {
    head: {
      title: "Driftword",
      htmlAttrs: { lang: "en" },
      meta: [
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1, viewport-fit=cover",
        },
        {
          name: "description",
          content: "A calm word puzzle. Spell words until every tile is spent.",
        },
        // A private game: keep it out of search results
        { name: "robots", content: "noindex" },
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
