import { defineConfig } from "vite";
import path from "node:path";

export default defineConfig({
  test: {
    globals: true,
    execArgv: [
      "--require",
      path.resolve(__dirname, "./tests/slowDownNodeFork.js"),
    ],
  },
});
