export default defineNuxtConfig({
  buildDir: ["build", "generate"].includes(
    process.env.npm_lifecycle_event || "",
  )
    ? ".nuxt-release"
    : ".nuxt",
  compatibilityDate: "2025-07-01",
  devtools: { enabled: false },
  modules: ["@pinia/nuxt"],
  components: [{ path: "~/components", pathPrefix: false }],
  css: ["~/assets/shop.css"],
  typescript: { strict: true },
  runtimeConfig: {
    public: {
      api: "http://127.0.0.1:3001",
      firebaseKey: "demo-key",
      firebaseProject: "demo-stanley",
      firebaseApp: "demo-app",
      emulate: true,
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      link: [
        {
          rel: "icon",
          type: "image/png",
          href: "/media/d81defbe5b76a64f185f.png",
        },
      ],
    },
    pageTransition: { name: "page", mode: "out-in" },
  },
  routeRules: {
    "/": { ssr: true },
    "/collections/**": { ssr: true },
    "/products/**": { ssr: true },
    "/customize/**": { ssr: true },
    "/brands/**": { ssr: true },
    "/explore": { ssr: true },
    "/search": { ssr: true },
    "/sale": { ssr: true },
    "/pages/**": { ssr: true },
    "/blogs/**": { ssr: true },
    "/policies/**": { ssr: true },
    "/about": { prerender: true },
    "/help": { prerender: true },
    "/returns": { prerender: true },
    "/terms": { prerender: true },
    "/privacy": { prerender: true },
    "/contact": { prerender: true },
    "/account": { ssr: false },
    "/account/**": { ssr: false },
    "/cart": { ssr: false },
    "/checkout/**": { ssr: false },
    "/login": { ssr: false },
    "/register": { ssr: false },
    "/reset": { ssr: false },
  },
  nitro: {
    ...(process.env.npm_lifecycle_event === "generate"
      ? { output: { dir: ".static" } }
      : {}),
    prerender: {
      crawlLinks: false,
      routes: [
        ...(process.env.npm_lifecycle_event === "generate" ? ["/"] : []),
        "/about",
        "/returns",
        "/privacy",
        "/help",
        "/contact",
        "/terms",
      ],
    },
  },
});
