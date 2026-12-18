import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
export default defineConfig({
  base: "./",
  plugins: [
    react(),
    {
      name: "local-offline",
      apply: "build",
      closeBundle() {
        const files = readdirSync("dist", {
          recursive: true,
          withFileTypes: true,
        })
          .filter((d) => d.isFile() && d.name !== "sw.js")
          .map(
            (d) =>
              d.parentPath.replace(/^dist/, ".").replaceAll("\\", "/") +
              "/" +
              d.name,
          );
        const worker = readFileSync("sw.js", "utf8");
        const hash = createHash("sha256").update(worker);
        for (const f of files.sort())
          hash.update(f).update(readFileSync("dist/" + f));
        writeFileSync(
          "dist/sw.js",
          worker
            .replace("__CACHE__", hash.digest("hex").slice(0, 16))
            .replace("__FILES__", JSON.stringify(files)),
        );
      },
    },
  ],
});
