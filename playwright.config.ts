import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  use: { baseURL: "http://localhost:4199", channel: "chrome" },
  webServer: {
    command: "npm run build && npm run preview -- --port 4199 --strictPort",
    url: "http://localhost:4199",
  },
});
