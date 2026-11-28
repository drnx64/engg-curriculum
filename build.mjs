import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SOURCE_PATH = "index.html";
const OUTPUT_DIRECTORY = "dist";
const ASSET_FILES = ["inter-latin-variable.woff2"];
const DATA_SCRIPT_PATTERN = /<script src="(data\/[^"]+)"><\/script>/g;

const source = readFileSync(SOURCE_PATH, "utf-8");
const bundled = source.replace(
  DATA_SCRIPT_PATTERN,
  (_match, dataPath) => `<script>\n${readFileSync(dataPath, "utf-8")}</script>`,
);

mkdirSync(OUTPUT_DIRECTORY, { recursive: true });
writeFileSync(`${OUTPUT_DIRECTORY}/index.html`, bundled);
ASSET_FILES.forEach((file) => cpSync(file, `${OUTPUT_DIRECTORY}/${file}`));
console.log(`Wrote ${OUTPUT_DIRECTORY}/index.html with ${ASSET_FILES.length} asset file(s)`);
