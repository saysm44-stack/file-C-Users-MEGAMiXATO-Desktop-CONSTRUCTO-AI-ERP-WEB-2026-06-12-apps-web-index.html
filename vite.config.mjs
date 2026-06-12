import { cp, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";

const repositoryRoot = fileURLToPath(new URL(".", import.meta.url));
const webRoot = resolve(repositoryRoot, "apps/web");
const outputRoot = resolve(repositoryRoot, "dist");
const runtimeEntries = [
  "app.js",
  "firebase-config.js",
  "firebase-service.js",
  "ai-config.js",
  "assets",
  "i18n"
];

function copyRuntimeFiles() {
  return {
    name: "copy-constructo-runtime",
    apply: "build",
    async closeBundle() {
      await mkdir(outputRoot, { recursive: true });
      await Promise.all(
        runtimeEntries.map((entry) =>
          cp(resolve(webRoot, entry), resolve(outputRoot, entry), {
            recursive: true,
            force: true
          })
        )
      );
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, repositoryRoot, "");
  return {
    root: webRoot,
    base: "/",
    publicDir: false,
    plugins: [copyRuntimeFiles()],
    build: {
      outDir: outputRoot,
      emptyOutDir: true,
      target: "es2020"
    },
    server: {
      host: "0.0.0.0",
      port: 8137,
      strictPort: false,
      proxy: {
        "/api": {
          target: env.VITE_API_PROXY_TARGET || "http://127.0.0.1:8787",
          changeOrigin: true
        }
      }
    },
    preview: {
      host: "0.0.0.0",
      port: 8137,
      strictPort: false
    }
  };
});
