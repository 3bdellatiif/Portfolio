export default defineNuxtConfig({
  compatibilityDate: "2026-12-01",
  routeRules: {
    "/": { prerender: true },
    "/links": { prerender: true },
  },
  modules: ["@nuxtjs/tailwindcss", "@nuxt/icon"],
  css: ["~/assets/css/main.css"],

  typescript: { strict: true },

  runtimeConfig: {
    public: { siteUrl: "" }, // set with NUXT_PUBLIC_SITE_URL
  },
  nitro: {
    preset: "cloudflare_module",
    cloudflare: { deployConfig: true, nodeCompat: true },
  },
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      link: [
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
        },
        {
          rel: "icon",
          type: "image/svg+xml",
          href: "/favicon.svg",
        },
      ],
    },
  },
});
