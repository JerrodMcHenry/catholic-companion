// Turns the text of one USCCB annual calendar (from pdf-text.mjs) into one factual record per civil date.
// Records keep only facts the app needs: the celebration's title as printed, rank, colours, optional memorials,
// obligation markers, Lectionary numbers and reading references. No introductions, notes or other prose are kept.
// Anything the parser cannot read is returned as a problem so transcribe.mjs can stop; nothing is guessed.

const MONTHS = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
const DOW = ["SUN", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const COLOR = "(?:violet|white|red|green|rose|black)";
const COLORS = new RegExp(`\\b${COLOR}(?:\\s*(?:/|or)\\s*${COLOR})*\\b`, "i");
const BOOKS = "Gn|Ex|Lv|Nm|Dt|Jos|Jgs|Ru|[12] Sm|[12] Kgs|[12] Chr|Ezr|Neh|Tb|Jdt|Est|[12] Mc|Jb|Pss?|Prv|Eccl|Sg|Wis|Sir|Is|Jer|Lam|Bar|Ez|Dn|Hos|Jl|Am|Ob|Jon|Mi|Na|Hb|Zep|Hg|Zec|Mal|Mt|Mk|Lk|Jn|Acts|Rom|[12] Cor|Gal|Eph|Phil|Col|[12] Thes|[12] Tm|Ti|Phlm|Heb|Jas|[12] Pt|[123] Jn|Jude|Rv|Dan";
// Labels that introduce one Mass among several on a day (Christmas, Holy Thursday, the Easter Vigil, Pentecost and others).
const LABEL = "(?:Vigil|Night|Dawn|Day|Morning|Chrism Mass|Evening Mass of the Lord\\s?['’]\\s?s Supper|Easter Vigil|Extended Vigil|Vigil Mass|Mass during the Day|At the Vigil Mass)";
const READINGS_START = new RegExp(`(?:\\b${LABEL}\\s*:\\s*)?(?:\\b(?:${BOOKS})\\s+(?:[A-F]\\s?:|\\d+\\s?[:,\\-–]|\\d+\\s)|\\bAny readings\\b|\\bany readings\\b)`);
const LECT = /\(\s*(\d{1,4}[A-Z]?(?:\s*-\s*\d{1,4})?)\s*(?:,[^()]*)?\)/g;
// "Pss …" (the psalter week) closes an entry only right after a Lectionary number; footnotes also mention "Pss I".
const PSS = /(?<=\)\s*)Pss\s+(I{1,3}V?|IV|Prop)\b/;
const REGION_THURSDAY = /Ecclesiastical Provinces of Boston, Hartford, New York, Omaha,? (?:and )?Philadelphia\s*:/;
const REGION_OTHER = /All Other U\.S\. Ecclesiastical Provinces\s*:/;

const iso = (d) => d.toISOString().slice(0, 10);
const addDays = (d, n) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + n));

// Repairs the extraction's spacing artefacts: digits split by kerning ("20 24"), small capitals ("O UR L ADY"),
// a dropped capital ("S aint") and spaced hyphens in references ("2:1 - 5"). Text is otherwise kept as printed.
export function tidy(s) {
  return s
    .replace(/\b([A-Z]) ([A-Z]{2,})\b/g, "$1$2")
    .replace(/\b(S) (aint|aints)\b/g, "$1$2")
    // Known kerning splits in short words and book abbreviations (letters unchanged).
    .replace(/\bf or\b/g, "for").replace(/\bt he\b/g, "the").replace(/\bPh il\b/g, "Phil")
    .replace(/\s*-\s*(?=\d|[a-z]\b)/g, (m, off, str) => (/\d[a-z]?$/.test(str.slice(0, off)) ? "-" : m))
    .replace(/\s*—\s*/g, "—")
    .replace(/\(\s+/g, "(").replace(/\s+\)/g, ")")
    .replace(/\s+([,;:])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** Liturgical-year boundaries printed in the calendar's "Cycles" box, plus cycles and the printing notes. */
export function readHeader(text, ly) {
  const t = text.replace(/(?<=\d) (?=\d)/g, "");
  const cyc = /Sunday Cycle\s+YEAR\s+([ABC])\s+([A-Z][a-z]+ \d{1,2}\s*,\s*\d{4})\s+to\s+([A-Z][a-z]+ \d{1,2}\s*,\s*\d{4})/.exec(t);
  const wk = /Weekday Cycle\s+CYCLE\s+(I{1,2}|[12])\b/.exec(t);
  const nextAdvent = /First Sunday of Advent\s+[A-Z][a-z]+ \d{1,2}\s*,\s*(\d{4})[\s\S]{0,400}?First Sunday of Advent\s+([A-Z][a-z]+ \d{1,2}\s*,\s*\d{4})/.exec(t);
  // Printing history: every printing and every emendation, with the dates it changed ("Sept. 5, 2025").
  const fix = (s) => s.replace(/\b([A-Z][a-z]+) ([a-z]+)\b/g, (m, a, b) => (/^(Februar|Feb|Septemb|Octob|Novemb|Decemb)$/.test(a) ? a + b : m)).replace(/\(\s*([A-Z]) ([a-z])/g, "($1$2").replace(/\(\s+/g, "(").replace(/\s+/g, " ").trim();
  const printings = [...t.matchAll(/\b(First|Second|Third|Fourth) printing,\s*([A-Z][a-z]+ \d{4})/g)].map((m) => `${m[1]} printing, ${m[2]}`);
  const emendations = [...t.slice(0, 4000).matchAll(/Emendation,\s*([A-Z][a-z]+\s?[a-z]*\s+\d{4})\s*(\([^)]*\))?/g)].map((m) => fix(`${m[1]}${m[2] ? ` ${m[2]}` : ""}`));
  const date = (s) => new Date(`${s.replace(/\s*,\s*/, ", ")} UTC`);
  if (!cyc || !wk) return null;
  const start = date(cyc[2]);
  const lastSunday = date(cyc[3]);
  return {
    liturgicalYear: ly,
    sundayCycle: cyc[1],
    weekdayCycle: { I: "I", 1: "I", II: "II", 2: "II" }[wk[1]],
    start: iso(start),
    // The year ends on the Saturday after its last Sunday (Christ the King), the day before the next Advent.
    end: iso(addDays(lastSunday, 6)),
    nextAdvent: nextAdvent ? iso(date(nextAdvent[2])) : null,
    printings,
    emendations,
  };
}

function parseEntry(raw) {
  const problems = [];
  let s = raw.replace(/\(\s+/g, "(").replace(/\s+/g, " ").trim();
  let usProper = false;
  // Find where the readings start; everything before is the heading (title, colours, rank, brackets).
  const rs = READINGS_START.exec(s);
  if (!rs) return { problems: [`no readings found in "${s.slice(0, 80)}"`] };
  let head = s.slice(0, rs.index);
  let rest = s.slice(rs.index);
  // The readings end at "Pss …" when present, otherwise after the first Lectionary number that is not followed by
  // an alternative ("or …") or another reading. What follows is page furniture or footnotes, which are dropped.
  let readings, pss = null, tail;
  const p = PSS.exec(rest);
  if (p) {
    readings = rest.slice(0, p.index);
    pss = p[1];
    tail = rest.slice(p.index + p[0].length);
  } else {
    let end = -1;
    for (const m of rest.matchAll(LECT)) {
      end = m.index + m[0].length;
      const after = rest.slice(end, end + 40);
      if (!/^\s*(?:or\b|\/|;|,? at\b)/.test(after) && !new RegExp(`^\\s*${LABEL}\\s*:`).test(after) && !/^\s*\(/.test(after)) break;
    }
    if (end < 0) return { problems: [`no Lectionary number in "${s.slice(0, 80)}"`] };
    readings = rest.slice(0, end);
    tail = rest.slice(end);
  }
  // Brackets in the heading: optional memorials (printed in italics within brackets) and obligation notes.
  const brackets = [...head.matchAll(/\[([^\]]*)\]/g)].map((m) => tidy(m[1]));
  head = head.replace(/\[[^\]]*\]/g, " ");
  let colorMatch = COLORS.exec(head);
  let colorText = colorMatch?.[0];
  if (colorMatch) head = head.slice(0, colorMatch.index) + " " + head.slice(colorMatch.index + colorMatch[0].length);
  else {
    // A few entries print the colour after the readings (layout); accept it only immediately after.
    const c = new RegExp(`^\\s*(?:\\d{1,2}\\s+)?(${COLORS.source})`, "i").exec(tail);
    if (c) colorText = c[1];
  }
  if (!colorText) problems.push(`no colour in "${s.slice(0, 80)}"`);
  const colors = colorText ? colorText.toLowerCase().split(/\s*(?:\/|or)\s*/).filter(Boolean) : [];
  const colorAlternatives = /\bor\b/i.test(colorText ?? "");
  const rankM = /\b(Solemnity|Feast|Memorial)\b/.exec(head);
  const rank = rankM ? rankM[1].toLowerCase() : null;
  if (rankM) head = head.slice(0, rankM.index) + " " + head.slice(rankM.index + rankM[0].length);
  if (/\bUSA:\s*/.test(head)) { usProper = true; head = head.replace(/\bUSA:\s*/, " "); }
  // Footnote reference numbers printed after titles ("Lenten Weekday 7").
  head = head.replace(/(?<=[A-Za-z)])\s+\d{1,2}(?=\s|$)/g, " ");
  const title = tidy(head);
  const obligation = [];
  const optional = [];
  for (const b of brackets) {
    if (/holy ?day of obligation/i.test(b)) obligation.push(b);
    else for (const name of b.split(/;\s*/)) if (name.trim()) optional.push(tidy(name));
  }
  // Masses: split the readings at labels. Each Mass keeps its references and Lectionary numbers.
  const masses = [];
  const parts = readings.split(new RegExp(`\\b(${LABEL})\\s*:\\s*`));
  if (parts[0].trim()) masses.push({ label: null, text: parts[0] });
  for (let i = 1; i < parts.length; i += 2) masses.push({ label: parts[i], text: parts[i + 1] ?? "" });
  const out = masses.map((m) => ({
    label: m.label && m.label.replace(/\s?['’]\s?s\b/, "'s"),
    // A connector left before the next label ("… or, for the Extended Vigil:") is not part of the references.
    refs: tidy(m.text.replace(/\s*\/\s*/g, "/")).replace(/[\s,]*\bor,? for the\s*$/i, ""),
    lectionary: [...m.text.matchAll(LECT), ...m.text.matchAll(/\bno\. (\d{1,4}[A-Z]?)\b/g)].map((x) => x[1].replace(/\s+/g, "")),
  }));
  if (!out.some((m) => m.lectionary.length)) problems.push(`no Lectionary number in "${s.slice(0, 80)}"`);
  return { title, rank, colors, colorAlternatives, usProper, optional, obligation, masses: out, psalter: pss, problems };
}

/**
 * One record per civil date in [start, end]. Dates with regional alternatives get a `regional` record for the
 * provinces that keep the Ascension on Thursday and one for all other provinces, exactly as printed.
 */
export function parseDays(pages, header) {
  // Page markers let every record cite the PDF page it was read from; they are removed before parsing an entry.
  const text = pages.map((p, i) => ` ⟦${i + 1}⟧ ${p}`).join(" ");
  const M = MONTHS.join("|");
  const t = text
    // Kerning artefacts that would hide an entry: a year split in a month heading ("DECEMBER 20 24"), a split
    // weekday ("S UN"), a split book abbreviation ("I s 42:1") and split colour words ("gree n", "re d").
    .replace(new RegExp(`\\b((?:${M})\\b[A-Z \\-–]{0,16}?)\\s?2 ?0 ?(\\d) ?(\\d)\\b`, "g"), "$1 20$2$3")
    .replace(/\bS UN\b/g, "SUN")
    .replace(/\b([A-Z]) ([a-z]{1,3}) (?=\d)/g, "$1$2 ")
    .replace(/\b(vio ?let|whi ?te|r ?e ?d|gre ?e ?n|ro ?se|bla ?ck)\b/g, (m) => m.replace(/ /g, ""));
  const problems = [];
  const days = {};
  let cursor = 0;
  let month = -1;
  const start = new Date(`${header.start}T00:00:00Z`);
  const end = new Date(`${header.end}T00:00:00Z`);
  const starts = [];
  for (let d = start; d <= end; d = addDays(d, 1)) {
    if (d.getUTCMonth() !== month) {
      month = d.getUTCMonth();
      // Month headings are an anchor only ("NOVEMBER DECEMBER 2025" heads a page spanning two months).
      const mh = new RegExp(`\\b${MONTHS[month]}\\b[A-Z \\-–]{0,16}${d.getUTCFullYear()}\\b`).exec(t.slice(cursor))
        ?? (starts.length ? null : new RegExp(`\\b${d.getUTCDate()} SUN FIRST SUNDAY OF ADVENT\\b`).exec(t.slice(cursor)));
      if (mh && (mh.index < 6000 || !starts.length)) cursor += mh.index;
      else if (!starts.length) problems.push(`${iso(d)}: first month heading not found`);
    }
    // Kerning can split a two-digit day ("1 0 Tue").
    const dayRe = (x) => new RegExp(`(?<=^|\\s|:)${String(x.getUTCDate()).split("").join(" ?")} ${DOW[x.getUTCDay()]}(?=\\s)`, "g");
    const re = dayRe(d);
    re.lastIndex = cursor;
    const found = [];
    let m;
    // A date can appear twice (regional alternatives); collect each occurrence before the next date.
    const next = addDays(d, 1);
    const nextRe = dayRe(next);
    nextRe.lastIndex = cursor + 1;
    const nm = nextRe.exec(t);
    // Entries are a few hundred characters; a match far ahead belongs to another month with the same pattern.
    const limit = Math.min(nm ? nm.index : t.length, cursor + 5000);
    while ((m = re.exec(t)) && m.index < limit) found.push(m.index);
    if (!found.length) { problems.push(`${iso(d)}: entry not found`); continue; }
    starts.push(...found.map((i) => ({ date: iso(d), index: i, len: new RegExp(re.source).exec(t.slice(i))[0].length })));
    cursor = found[found.length - 1] + 1;
  }
  // The last entry stops where the next liturgical year's first day begins.
  const after = addDays(end, 1);
  const afterRe = new RegExp(`(?<=^|\\s|:)${String(after.getUTCDate()).split("").join(" ?")} ${DOW[after.getUTCDay()]}(?=\\s)`, "g");
  afterRe.lastIndex = cursor;
  const tailStop = afterRe.exec(t)?.index ?? t.length;
  for (let k = 0; k < starts.length; k++) {
    const { date, index, len } = starts[k];
    const stop = k + 1 < starts.length ? starts[k + 1].index : tailStop;
    const pageMarks = [...t.slice(0, index).matchAll(/⟦(\d+)⟧/g)];
    const page = pageMarks.length ? Number(pageMarks[pageMarks.length - 1][1]) : null;
    let raw = t.slice(index + len, stop).replace(/\s*⟦\d+⟧\s*/g, " ");
    const before = t.slice(Math.max(0, index - 140), index).replace(/\s*⟦\d+⟧\s*/g, " ");
    const region = REGION_THURSDAY.test(before.slice(-110)) && /:\s*$/.test(before) ? "ascension-thursday" : REGION_OTHER.test(before.slice(-60)) && /:\s*$/.test(before) ? "ascension-sunday" : null;
    // Region headings belong to the next entry, not to the tail of this one.
    raw = raw.replace(REGION_THURSDAY, " ").replace(REGION_OTHER, " ").replace(/\b[A-Z]{3,9}\s+\d{4}\s*$/, " ");
    const e = parseEntry(raw);
    for (const pr of e.problems) problems.push(`${date}: ${pr}`);
    delete e.problems;
    e.page = page;
    const rec = (days[date] ??= {});
    if (region) (rec.regional ??= {})[region] = e;
    else if (rec.base) problems.push(`${date}: printed twice without a regional heading`);
    else rec.base = e;
  }
  return { days, problems };
}
