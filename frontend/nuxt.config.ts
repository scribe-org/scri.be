// SPDX-License-Identifier: AGPL-3.0-or-later
// https://nuxt.com/docs/api/configuration/nuxt-config

import tailwindcss from "@tailwindcss/vite";

import head from "./head";
import modules from "./modules";
import locales from "./shared/utils/locales";

export default defineNuxtConfig({
  typescript: {
    tsConfig: {
      exclude: ["../test", "../test/**/*"],
    },
  },
  app: {
    head,
  },

  modules: modules,

  ssr: false,

  devtools: {
    enabled: true,
  },

  $development: {
    routeRules: {
      // Note: Vite DevTools loads the "Inspect Vue component" script from /@id/ without Nuxt's /_nuxt/ base.
      "/@id/**": { redirect: "/_nuxt/@id/**" },
    },
  },

  plugins: ["~/plugins/i18n-head.ts"],

  content: {
    watch: { enabled: false },
  },

  imports: {
    dirs: ["./stores"],
  },

  vite: {
    plugins: [tailwindcss()],
    server: {
      // Note: Nuxt DevTools serves its WebSocket on port 9777 bound to this host.
      // Docker sets DEVTOOLS_HOST=0.0.0.0 so the browser on the host can reach it.
      // @ts-expect-error: Nuxt's types omit "host" from vite.server, but Vite DevTools reads it.
      host: process.env.DEVTOOLS_HOST || undefined,
      watch: {
        usePolling: true,
        ignored: [
          "**/test/**",
          "**/test-e2e/**",
          "**/test-results/**",
          "**/frontend/test-results/**",
          "**/frontend/test-results/accessibility-results/**",
        ],
      },
    },
  },

  colorMode: {
    classSuffix: "",
  },

  css: [
    "~/assets/css/tailwind.css",
    "~/assets/css/changelog.css",
    "reduced-motion/css",
  ],

  postcss: {
    plugins: {
      autoprefixer: {},
    },
  },

  i18n: {
    strategy: "prefix_and_default",
    restructureDir: "./",
    langDir: "./Scribe-i18n/i18n/locales",
    vueI18n: "./i18n.config.ts",
    baseUrl: "https://scri.be",
    defaultLocale: "en",
    locales,
    customRoutes: "config",
    pages: {},
    detectBrowserLanguage: {
      useCookie: false,
      redirectOn: "root",
    },
  },

  components: [
    {
      path: "~/components",
      global: true,
    },
  ],

  hooks: {
    "app:resolve": (_app) => {
      // Note: For future implementation.
    },
  },

  nitro: {
    preset: "netlify-static",
  },

  // plausible: {
  //   // Prevent tracking on localhost.
  //   ignoredHostnames: ["localhost"],
  // },
});
