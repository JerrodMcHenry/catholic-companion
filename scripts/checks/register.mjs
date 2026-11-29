// Lets plain Node load the app's TypeScript content (extensionless imports and the "@/" alias) for the checks in
// this folder. No dependencies: Node 22.6+ strips TypeScript types itself. Use: node --import ./scripts/checks/register.mjs <check>
import { existsSync } from "node:fs";
import * as mod from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));

function rewrite(spec, parentURL) {
  let s = spec.startsWith("@/") ? pathToFileURL(ROOT + spec.slice(2)).href : spec;
  if ((s.startsWith(".") || s.startsWith("file:")) && parentURL) {
    const path = fileURLToPath(new URL(s, parentURL));
    if (!/\.[cm]?[jt]sx?$/.test(path)) for (const c of [`${path}.ts`, `${path}/index.ts`]) if (existsSync(c)) return pathToFileURL(c).href;
    return new URL(s, parentURL).href;
  }
  return s;
}

if (mod.registerHooks) {
  mod.registerHooks({ resolve: (spec, ctx, next) => next(rewrite(spec, ctx.parentURL), ctx) });
} else {
  const hooks = `export async function resolve(s, c, n) { return n((${rewrite.toString()})(s, c.parentURL), c); }`;
  mod.register(`data:text/javascript,${encodeURIComponent(`import { existsSync } from "node:fs"; import { fileURLToPath, pathToFileURL } from "node:url"; const ROOT = ${JSON.stringify(ROOT)}; ${hooks}`)}`);
}
