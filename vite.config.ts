import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // Relative asset URLs work on GitHub Pages project paths, a root domain, and Vercel alike.
  base: "./",
  plugins: [react()],
});
