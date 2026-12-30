import { defineConfig, devices } from "@playwright/test";
import path from "node:path";

const root = path.join(__dirname, "../..");
const baseURL = process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3000";

export default defineConfig({
  testDir: root,
  testMatch: ["e2e/**/*.spec.ts", "tests/e2e/**/*.spec.ts"],
  fullyParallel: false,
  retries: 0,
  workers: 1,
  reporter: [
    ["list"],
    ["json", { outputFile: path.join(root, "artifacts/phase-9/e2e-firefox/results.json") }],
  ],
  timeout: 120_000,
  expect: { timeout: 15_000 },
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    ...devices["Desktop Firefox"],
  },
  outputDir: path.join(root, "artifacts/phase-9/e2e-firefox/test-results"),
});
