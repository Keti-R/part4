import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.js";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      setupFiles: ["allure-vitest/setup"],
      reporters: [
        "default",
        ["allure-vitest/reporter", { resultsDir: "allure-results" }],
      ],
    },
  }),
);
