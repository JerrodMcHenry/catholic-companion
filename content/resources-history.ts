// NE4D–NE4E: primary sources and articles added for Church History and Beliefs Through History. Each drafting file
// lists the resources it introduced (newResources), each link fetched and its title, author and date confirmed on
// 2026-12-14; this module registers them once. "verified" is a link check, not a content review.
import { newResources as b1 } from "./beliefs/beliefs-1";
import { newResources as b2 } from "./beliefs/beliefs-2";
import { newResources as b3 } from "./beliefs/beliefs-3";
import { newResources as p1 } from "./church-history/periods-1";
import { newResources as p2 } from "./church-history/periods-2";
import { newResources as p3 } from "./church-history/periods-3";
import { newResources as p4 } from "./church-history/periods-4";
import type { Resource } from "./types";

const byId = new Map<string, Resource>();
for (const r of [...p1, ...p2, ...p3, ...p4, ...b1, ...b2, ...b3]) {
  const seen = byId.get(r.id);
  if (seen && seen.url !== r.url) throw new Error(`Content error: the history resource "${r.id}" is listed twice with different links`);
  byId.set(r.id, { ...r, verified: "2026-12-14" });
}
export const historyLibrary: Resource[] = [...byId.values()];
