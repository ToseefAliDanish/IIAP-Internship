import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",

  fullyParallel: false,

  reporter: "list",

  use: {
    baseURL: "http://127.0.0.1:5173",
    browserName: "chromium",
    headless: false
  },

  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:5173",
    reuseExistingServer: !process.env.CI,
    timeout: 30000
  }
});