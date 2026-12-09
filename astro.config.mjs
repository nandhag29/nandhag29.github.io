import { defineConfig, envField } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://nandhag.com",
  redirects: {
    "/life/pokemon": "/life/travel",
  },

  env: {
    schema: {
      COC_API_TOKEN: envField.string({ context: "server", access: "secret", optional: true }),
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
