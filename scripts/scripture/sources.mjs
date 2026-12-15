// Files that may quote Scripture, for the Douay-Rheims fixture builder and check (content and pages; not scripts or docs).
import { readdirSync, readFileSync } from "node:fs";
const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const walk = (dir) => readdirSync(`${R}/${dir}`, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(`${dir}/${d.name}`) : /\.(ts|tsx)$/.test(d.name) ? [`${dir}/${d.name}`] : []));
export const sourceFiles = () => ["content", "app", "components", "lib"].flatMap(walk).sort();
export const readSource = (f) => readFileSync(`${R}/${f}`, "utf8");
export const ROOT = R;
