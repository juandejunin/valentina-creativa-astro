import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://valentinacreativa.es",
  output: "static",
  build: {
    format: "directory"
  }
});
