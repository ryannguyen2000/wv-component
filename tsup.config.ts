import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  platform: "browser",
  target: "es2020",
  external: ["react", "react-dom"],
  clean: true,
  esbuildOptions(options) {
    options.jsx = "automatic"; // dùng react/jsx-runtime tự động
    options.jsxImportSource = "react";
  },
});
