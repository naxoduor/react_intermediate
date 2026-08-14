import { defineConfig, transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";

const transformJsxInJs = () => ({
  name: "transform-jsx-in-js",
  enforce: "pre",
  async transform(code, id) {
    if (!id.includes("/src/") || !id.endsWith(".js")) {
      return null;
    }

    return transformWithOxc(code, id, {
      lang: "jsx",
      jsx: {
        runtime: "automatic",
        importSource: "react",
      },
    });
  },
});

export default defineConfig({
  plugins: [
    transformJsxInJs(),
    react({
      include: /\.[jt]sx?$/,
    }),
  ],
  server: {
    host: "0.0.0.0",
    port: 8000,
    strictPort: true,
    allowedHosts: ["localhost", "127.0.0.1", ".vm-provider.internal"],
  },
  build: {
    target: "es2022",
    rolldownOptions: {
      moduleTypes: {
        "**/*.js": "jsx",
      },
    },
  },
  oxc: {
    include: /\.[jt]sx?$/,
    exclude: /node_modules/,
    jsx: {
      runtime: "automatic",
      importSource: "react",
    },
  },
  optimizeDeps: {
    entries: [],
    rolldownOptions: {
      moduleTypes: {
        "**/*.js": "jsx",
      },
    },
  },
  test: {
    environment: "happy-dom",
    globals: true,
    setupFiles: "./src/setupTests.js",
    reporters: ["default", "junit"],
    outputFile: {
      junit: "./junit.xml",
    },
  },
});
