import { defineConfig } from "vite";
import { readFileSync, existsSync, mkdirSync, copyFileSync } from "fs";

const fileNames = [
  "style.css",
  "responsive.css",
  "animation.css",
  "theme.js",
  "language.js",
  "main.js",
];

function plainCopy() {
  return {
    name: "plain-copy",
    apply: "build",
    closeBundle() {
      mkdirSync("dist", { recursive: true });
      for (const f of fileNames) {
        if (existsSync(f)) copyFileSync(f, `dist/${f}`);
      }
    },
  };
}

const base = readFileSync("index.html", "utf8").includes('type="module" src="/main.js"')
  ? undefined
  : undefined;

export default defineConfig({
  plugins: [plainCopy()],
  build: {
    rollupOptions: {
      output: {
        // keep bundles minimal; the real scripts are plain-copied
        manualChunks: undefined,
      },
    },
  },
});
