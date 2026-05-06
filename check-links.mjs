import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const files = [
  ...readdirSync(root).filter((file) => file.endsWith(".html")).map((file) => path.join(root, file)),
  ...readdirSync(path.join(root, "en")).filter((file) => file.endsWith(".html")).map((file) => path.join(root, "en", file)),
];

const missing = [];

for (const file of files) {
  const html = readFileSync(file, "utf8");
  const attrs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);

  for (const href of attrs) {
    if (/^(https?:|tel:|mailto:|#)/.test(href)) continue;

    const target = path.resolve(path.dirname(file), href.split("#")[0]);
    if (!existsSync(target)) {
      missing.push(`${path.relative(root, file)} -> ${href}`);
    }
  }
}

if (missing.length) {
  console.log("MISSING");
  console.log(missing.join("\n"));
  process.exit(1);
}

console.log(`Checked ${files.length} HTML files: all local links/assets exist.`);
