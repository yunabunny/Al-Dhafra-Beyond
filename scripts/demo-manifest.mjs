// Give the presentation build its own install name and cache, so it never mixes with the main app.
import { readFileSync, writeFileSync } from "node:fs";
const dir = "dist/demo";
const manifest = JSON.parse(readFileSync(`${dir}/manifest.webmanifest`, "utf8"));
manifest.name = "BEYOND · Presentation demo";
manifest.short_name = "BEYOND Demo";
writeFileSync(`${dir}/manifest.webmanifest`, JSON.stringify(manifest, null, 2));
const sw = readFileSync(`${dir}/sw.js`, "utf8").replace('const CACHE = "beyond-v1";', 'const CACHE = "beyond-demo-v1";');
writeFileSync(`${dir}/sw.js`, sw);
console.log("demo manifest + service worker updated");
