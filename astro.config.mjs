import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://nandhag29.github.io",
  redirects: {},

  vite: {
    plugins: [tailwindcss()],
  },
});
