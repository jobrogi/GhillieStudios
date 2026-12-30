import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:4294/GhillieStudios/";
export default defineConfig({
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4294 --strictPort",
    url: baseURL,
  },
  use: { baseURL, actionTimeout: 5000 },
  timeout: 180000,
  expect: { timeout: 5000 },
  projects: [
    {
      name: "Chrome",
      use: { channel: "chrome", viewport: { width: 1440, height: 960 } },
    },
    {
      name: "Firefox",
      use: { browserName: "firefox", viewport: { width: 768, height: 1024 } },
    },
    {
      name: "WebKit",
      use: {
        browserName: "webkit",
        viewport: { width: 375, height: 812 },
        hasTouch: true,
      },
    },
  ],
  workers: 3,
  reporter: "list",
});
