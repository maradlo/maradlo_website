import { defineConfig } from "astro/config";
import { ORIGIN } from "./src/lib/site.js";

export default defineConfig({
  site: ORIGIN,
  outDir: "./build",
  trailingSlash: "always",
  devToolbar: { enabled: false },
});
