import { defineConfig } from "@playwright/test";

// Same path as GitHub Pages, so a broken asset URL fails here first.
const url = "http://localhost:4199/portfolio/";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  use: { baseURL: url },
  projects: [
    { name: "chrome", use: { browserName: "chromium", channel: "chrome" } },
    { name: "firefox", use: { browserName: "firefox" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
  webServer: {
    command: "npm run build && npm run preview -- --base /portfolio/ --port 4199 --strictPort",
    url,
  },
});
