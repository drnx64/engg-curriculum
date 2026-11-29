import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SOURCE_PATH = "index.html";
const OUTPUT_DIRECTORY = "dist";
const DATA_DIRECTORY = "data";
const ASSET_FILES = ["inter-latin-variable.woff2"];
const SLUGS_PATTERN = /const PROGRAM_SLUGS = \[([^\]]*)\];/;
const PLACEHOLDER_PATTERN =
  /<script type="application\/json" id="program-data">[\s\S]*?<\/script>/;

const source = readFileSync(SOURCE_PATH, "utf-8");

const slugMatch = source.match(SLUGS_PATTERN);
if (!slugMatch) {
  throw new Error("Could not find PROGRAM_SLUGS in index.html");
}
const declaredSlugs = [...slugMatch[1].matchAll(/"([^"]+)"/g)].map((match) => match[1]);

const fileSlugs = readdirSync(DATA_DIRECTORY)
  .filter((name) => name.endsWith(".json"))
  .map((name) => name.slice(0, -".json".length))
  .sort();

const missingFiles = declaredSlugs.filter((slug) => !fileSlugs.includes(slug));
const undeclaredFiles = fileSlugs.filter((slug) => !declaredSlugs.includes(slug));
if (missingFiles.length > 0 || undeclaredFiles.length > 0) {
  throw new Error(
    "data/ and PROGRAM_SLUGS disagree. " +
      `Missing JSON: ${missingFiles.join(", ") || "none"}. ` +
      `Not listed in PROGRAM_SLUGS: ${undeclaredFiles.join(", ") || "none"}.`,
  );
}

const programs = Object.fromEntries(
  declaredSlugs.map((slug) => {
    const data = JSON.parse(readFileSync(join(DATA_DIRECTORY, `${slug}.json`), "utf-8"));
    if (!Array.isArray(data.years) || data.years.length === 0) {
      throw new Error(`data/${slug}.json does not contain any years`);
    }
    return [slug, data];
  }),
);

// Escape "<" so course text can never terminate the script block early.
const inlined = JSON.stringify(programs).replace(/</g, "\\u003c");
const bundled = source.replace(
  PLACEHOLDER_PATTERN,
  `<script type="application/json" id="program-data">${inlined}</script>`,
);
if (bundled === source) {
  throw new Error('Could not find the id="program-data" placeholder in index.html');
}

mkdirSync(OUTPUT_DIRECTORY, { recursive: true });
writeFileSync(join(OUTPUT_DIRECTORY, "index.html"), bundled);
ASSET_FILES.forEach((file) => cpSync(file, join(OUTPUT_DIRECTORY, file)));
console.log(
  `Wrote ${OUTPUT_DIRECTORY}/index.html with ${declaredSlugs.length} program(s) ` +
    `and ${ASSET_FILES.length} asset file(s)`,
);
