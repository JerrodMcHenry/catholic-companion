// Field-by-field comparison of one transcribed USCCB day with the independent calculation.
// Used by build-calendar.mjs and scripts/checks/liturgy.mjs. Only fields the calendar actually prints are
// compared; season, penance and most obligations are not printed and are checked elsewhere.

/** Title identity for comparison: case, accents, punctuation, a "USA:" prefix and printed week notes ignored. */
export const normTitle = (s) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/\((?:[A-Za-z-]+\s*-?\s*)+Week in Ordinary Time\)/gi, " ")
    .replace(/\(Patronal Feastday of the United States of America\)/i, " ")
    .replace(/USA:/g, " ")
    .toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();

const ROMAN = { I: "I", II: "II", III: "III", IV: "IV", Prop: "Prop" };

/** Lectionary numbers that count for comparison: single numbers, not ranges of commons or alternatives. */
const lectSet = (masses) => [...new Set(masses.flatMap((m) => m.lectionary).filter((n) => !n.includes("-")))].sort();

function printedColors(calc, r) {
  const c = r.celebration;
  if (c.kind === "temporal" && c.group === 13 || c.kind === "observance") return [...c.colors.slice(0, c.colorChoice ? c.colors.length : 1), ...r.optional.map((o) => o.colors[0])];
  return c.colors;
}
function printedRank(c) {
  if (c.kind === "observance" || c.rank === "sunday" || c.rank === "weekday" || c.rank === "optional") return null;
  if (c.id.startsWith("easter-octave-") || c.id === "all-souls") return null;
  return c.rank;
}

export function compareDay(iso, rec, calc) {
  const differences = [];
  const fieldsChecked = [];
  const pairs = rec.regional
    ? Object.entries(rec.regional).map(([region, e]) => [region, e, calc.regional?.[region]])
    : [[null, rec.base, calc]];
  if (rec.regional && !calc.regional) differences.push({ date: iso, field: "regional", source: Object.keys(rec.regional), calculated: null });
  if (!rec.regional && calc.regional) differences.push({ date: iso, field: "regional", source: null, calculated: Object.keys(calc.regional) });
  for (const [region, e, r] of pairs) {
    if (!r) continue;
    const add = (field, source, calculated) => {
      fieldsChecked.push(field);
      if (JSON.stringify(source) !== JSON.stringify(calculated)) differences.push({ date: iso, region, field, source, calculated });
    };
    add("title", normTitle(e.title), normTitle(r.celebration.title));
    add("rank", e.rank, printedRank(r.celebration));
    add("colors", e.colors, printedColors(calc, r));
    add("optional", e.optional.map(normTitle), r.optional.map((o) => normTitle(o.title)));
    add("lectionary", lectSet(e.masses), lectSet(r.masses.length ? r.masses : calc.masses));
    // The psalter week printed on Sundays checks the calculated week of the season (Liturgy of the Hours).
    if (e.psalter && iso && new Date(`${iso}T00:00:00Z`).getUTCDay() === 0) add("psalter", ROMAN[e.psalter] ?? e.psalter, r.psalter);
    const marker = e.obligation.join(" ");
    if (marker) {
      const printed = /\bnot\b/i.test(marker) ? "none" : "holy-day";
      add("obligation", printed, r.obligation.mass === "sunday" ? "holy-day" : r.obligation.mass);
    }
  }
  return { differences, fieldsChecked };
}
