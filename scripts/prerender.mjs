// Renders the app to static HTML and injects it into dist/index.html, so crawlers and
// link-preview bots get the page content without running JS. Runs after both vite builds.
import {readFileSync, rmSync, writeFileSync} from "node:fs";
import {fileURLToPath, pathToFileURL} from "node:url";
import {resolve} from "node:path";

const root = resolve(fileURLToPath(import.meta.url), "../..");
const indexPath = resolve(root, "dist/index.html");
const ssrDir = resolve(root, "dist-ssr");

const {render} = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);
const template = readFileSync(indexPath, "utf-8");
const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) throw new Error(`${placeholder} not found in dist/index.html`);

writeFileSync(indexPath, template.replace(placeholder, `<div id="root">${render()}</div>`));
rmSync(ssrDir, {recursive: true, force: true});
console.log("prerendered dist/index.html");
