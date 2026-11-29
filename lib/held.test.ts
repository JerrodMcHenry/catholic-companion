// Held recordings (docs/evidence/held-recordings.json) must not appear anywhere users can reach them: not in the
// resource registry (which feeds search, Saved, the resources directory and Watch & Learn), not in any topic,
// tradition or homepage list, and not hard-coded in a page or component. Run with `npm test`.

import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

type Held = { id: string; url: string; youtubeId: string | null; reasonAndCondition: string };
const held: Held[] = JSON.parse(readFileSync("docs/evidence/held-recordings.json", "utf8")).recordings;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.(ts|tsx)$/.test(name) ? [path] : [];
  });
}
const sources = ["content", "app", "components"].flatMap(files).map((path) => ({ path, text: readFileSync(path, "utf8") }));

test("held list: every entry has an id, a URL and a stated reason and condition", () => {
  assert.ok(held.length > 0);
  for (const h of held) {
    assert.ok(h.id && h.url, `incomplete entry ${JSON.stringify(h)}`);
    assert.ok(h.reasonAndCondition?.length > 20, `${h.id} needs its reason and condition`);
  }
  assert.equal(new Set(held.map((h) => h.id)).size, held.length, "a recording is listed twice");
});

test("held recordings: no id appears in content, pages or components", () => {
  for (const h of held) {
    const hit = sources.find((s) => s.text.includes(`"${h.id}"`));
    assert.equal(hit, undefined, `${h.id} is still referenced in ${hit?.path}`);
  }
});

test("held recordings: no held video is linked under another id", () => {
  for (const h of held.filter((x) => x.youtubeId)) {
    const hit = sources.find((s) => s.text.includes(`v=${h.youtubeId}`));
    assert.equal(hit, undefined, `${h.id} (${h.youtubeId}) is still linked in ${hit?.path}`);
  }
});
