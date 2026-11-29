const clubName = "Hamse Turnvereniging";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      titleTemplate: "%siteName | %s",
    },
  },
  compatibilityDate: "2026-02-01",
  css: ["~/assets/css/main.css"],
  experimental: {
    viewTransition: true,
  },
  fonts: {
    defaults: {
      weights: [400, 500, 600, 700],
    },
    families: [
      {
        name: "Open Sans",
        provider: "google",
      },
    ],
  },
  hub: {
    db: "sqlite",
  },
  image: {
    provider: process.env.NUXT_IMAGE_PROVIDER ?? "ipx",
    cloudflare: process.env.NUXT_IMAGE_CLOUDFLARE_BASE_URL
      ? {
          baseURL: process.env.NUXT_IMAGE_CLOUDFLARE_BASE_URL,
        }
      : undefined,
    quality: 90,
  },
  modules: [
    "@nuxt/content",
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/ui",
    "@nuxthub/core",
    "@nuxtjs/seo",
    "@vueuse/nuxt",
    "nuxt-qrcode",
  ],
  nitro: {
    preset: "cloudflare_module",
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
    rollupConfig: {
      external: ["handlebars-helpers"],
    },
  },
  routeRules: {
    // These forms cover past editions. Reopen indexing when publishing a new edition.
    "/eetdag": { robots: false },
    "/paaskamp": { robots: false },
    "/uitstap": { robots: false },
    "/wafels": { robots: false },
  },
  runtimeConfig: {
    public: {
      // Free GPLv3 key requested from contact@lightgalleryjs.com; falls back to
      // the vendor's own placeholder (shows a console warning) until it's set.
      lightGalleryLicenseKey: process.env.NUXT_PUBLIC_LIGHT_GALLERY_LICENSE_KEY ?? "0000-0000-000-0000",
    },
  },
  site: {
    defaultLocale: "nl-BE",
    name: clubName,
    url: "https://www.hamseturnvereniging.be",
  },
  schemaOrg: {
    identity: {
      type: "Organization",
      "@type": "SportsOrganization",
      name: clubName,
      logo: "/web-app-manifest-512x512.png",
      email: "info@hamseturnvereniging.be",
      areaServed: "Tessenderlo-Ham",
      sameAs: [
        "https://www.facebook.com/HamseTurnvereniging/",
        "https://www.instagram.com/hamse_turnvereniging",
        "https://www.gymfed.be/clubs/club/1406/hamse-turnvereniging",
      ],
    },
  },
  ui: {
    colorMode: false,
  },
  vite: {
    server: {
      // Allow ngrok tunnels to reach the dev server (dev only).
      allowedHosts: [".ngrok-free.app"],
    },
  },
});
