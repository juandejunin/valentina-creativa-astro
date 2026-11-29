import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://valentinacreativa.example",
  output: "static",
  build: {
    format: "directory"
  }
});
