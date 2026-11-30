// Search index delivery (F2, approved by the owner 2026-11-30). Two static JSON files built from content/search-entries.ts:
//  1. /search-index.json: Catholic Companion's own pages (not outside resources), with their strongest fields
//     (title, alternative names, keywords, context: weight 3 and above), each with its position in the full list.
//  2. /search-rest.json: everything else, by position: the remaining fields of those pages, and every resource.
// Merged, they rebuild the original entries in their original order, so the final results are the same as before.
import { WEIGHT, type SearchEntry } from "./search";

type Field = [string, number];
export type FirstStage = { n: number; entries: [number, SearchEntry][] };
export type RestStage = (Field[] | SearchEntry)[]; // by position: extra fields for a first-stage entry, or a whole entry
const inFirst = (e: SearchEntry) => e.kind !== "resource";
const strong = ([, w]: Field) => w >= WEIGHT.context;

export function splitEntries(all: SearchEntry[]): { first: FirstStage; rest: RestStage } {
  const first: FirstStage = { n: all.length, entries: [] };
  const rest: RestStage = all.map((e, i) => {
    if (!inFirst(e)) return e;
    first.entries.push([i, { ...e, fields: e.fields.filter(strong) }]);
    return e.fields.filter((f) => !strong(f));
  });
  return { first, rest };
}

/** The first stage alone (searchable at once, in original order). */
export const firstEntries = (first: FirstStage) => first.entries.map(([, e]) => e);

/** Both stages merged back into the original list, fields in their original order. */
export function mergeEntries(first: FirstStage, rest: RestStage): SearchEntry[] {
  const byPos = new Map(first.entries);
  return rest.map((r, i) => {
    if (!Array.isArray(r)) return r;
    const e = byPos.get(i)!;
    return { ...e, fields: [...e.fields, ...r] };
  });
}
