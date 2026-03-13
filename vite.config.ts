import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { resolve } from "path";

export default defineConfig({
  plugins: [
    react(),
    dts({
      include:     ["src"],
      exclude:     ["src/**/*.test.tsx", "src/demo"],
      rollupTypes: true,
    }),
  ],
  build: {
    lib: {
      entry:    resolve(__dirname, "src/index.ts"),
      name:     "DhxReactSuite",
      fileName: (format) =>
        format === "es" ? "dhx-react-suite.js" : "dhx-react-suite.umd.cjs",
    },
    rollupOptions: {
      external: ["react", "react/jsx-runtime", "react-dom", "recharts", "@dhx/trial-richtext"],
      output: {
        globals: {
          react:                  "React",
          "react/jsx-runtime":    "ReactJSXRuntime",
          "react-dom":            "ReactDOM",
          recharts:               "Recharts",
          "@dhx/trial-richtext":  "DhxRichtext",
        },
      },
    },
    sourcemap:   false,
    emptyOutDir: true,
  },
  resolve: {
    alias: { "@": resolve(__dirname, "src") },
  },
});
