import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Inline all CSS and JS into one self-contained dist/index.html.
export default defineConfig({
  plugins: [viteSingleFile()],
});
