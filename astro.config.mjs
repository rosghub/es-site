import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import { home, origin } from "./src/config/site.mjs";

const mode = process.env.SITE_MODE || "preview";
if (!["preview", "staging", "production"].includes(mode))
  throw Error("Unknown SITE_MODE");
export default defineConfig({
  site: origin,
  output: "static",
  build: { format: "file" },
  integrations: [
    mdx(),
    react(),
    ...(mode === "preview"
      ? [
          {
            name: "editor-preview",
            hooks: {
              "astro:config:setup": ({ command, injectRoute, updateConfig }) => {
                if (command === "dev")
                  updateConfig({
                    redirects: { "/": { status: 302, destination: home } },
                  });
                // Serve the same standalone copy as Cloudflare Pages.
                if (command === "preview")
                  updateConfig({
                    outDir: new URL("./.vitepress/dist/", import.meta.url),
                  });
                injectRoute({
                  pattern: "/gallery",
                  entrypoint: "./src/Gallery.astro",
                });
              },
            },
          },
        ]
      : []),
  ],
  vite: {
    css: { postcss: { plugins: [] } },
    define: { __SITE_MODE__: JSON.stringify(mode) },
  },
});
