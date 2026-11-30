// The calendar calculator: deterministic rules of the Roman Rite as observed in the United States.
// It is used at build time only, (1) to compare every transcribed USCCB date independently and (2) to produce
// provisional dates where no USCCB calendar exists yet. It never overrides transcribed data.
//
// Sources (docs/evidence/dl1-calendar-verification.md): Universal Norms on the Liturgical Year and the General
// Roman Calendar (UNLY) §§5–7, 14–16, 18–47, 59–60; General Introduction to the Lectionary §§66–69 (cycles);
// USCCB complementary norms (holy days 1991/1993; Ascension by province 1999); canons 1246–1253; USCCB norms on
// fast and abstinence; the CDW notifications of 8 December 1998 (Immaculate Heart) and 24 March 2018 (Mary,
// Mother of the Church). Dates are civil dates ("YYYY-MM-DD"); arithmetic uses UTC so no time zone is involved.
import { sanctoral, type Color, type SanctoralEntry } from "../content/liturgy/sanctoral-us.ts";

export type { Color };
export type Rank = "solemnity" | "feast" | "memorial" | "optional" | "sunday" | "weekday" | "observance";
export type Season = "advent" | "christmas" | "ordinary" | "lent" | "triduum" | "easter";
export type Subdivision = "late-advent" | "octave-of-christmas" | "holy-week" | "octave-of-easter" | null;
export type Mass = { label: string | null; lectionary: string[] };
export type Celebration = {
  id: string;
  title: string;
  rank: Rank;
  /** Table of Liturgical Days group, UNLY §59 (1 = highest). */
  group: number;
  colors: Color[];
  /** Colours are alternatives ("violet or rose"), not one colour per celebration. */
  colorChoice?: true;
  kind: "temporal" | "sanctoral" | "observance";
  us?: true;
  lect?: string[];
  masses?: Mass[];
};
export type Region = "ascension-thursday" | "ascension-sunday";
export type Obligation = { mass: "sunday" | "holy-day" | "none" | "unresolved"; abrogated?: true; note?: string };
/**
 * penitentialSeason: Ash Wednesday to Holy Saturday, that is Lent (can. 1250) and the Triduum before the Easter
 * Vigil, when the paschal fast is kept (UNLY §20). fridayPenance: a Friday on which the law of Friday penance
 * applies (every Friday unless a solemnity falls on it, can. 1251). abstinence: "required" on Ash Wednesday and the
 * Fridays of Lent (age 14 and over); "encouraged" on other Fridays, where U.S. Catholics may choose another
 * penance (1966 Pastoral Statement §24). fast: Ash Wednesday and Good Friday (ages 18 to 59).
 */
export type Penance = { penitentialSeason: boolean; fridayPenance: boolean; abstinence: "required" | "encouraged" | null; fast: boolean };
export type CalculatedDay = {
  date: string;
  liturgicalYear: number;
  season: Season;
  subdivision: Subdivision;
  week: number | null;
  psalter: string | null;
  sundayCycle: "A" | "B" | "C";
  weekdayCycle: "I" | "II" | null;
  celebration: Celebration;
  optional: Celebration[];
  /** Celebrations that fall on this date but are omitted this year (UNLY §60). */
  omitted: string[];
  transferredFrom?: string;
  masses: Mass[];
  obligation: Obligation;
  penance: Penance;
  regional?: Partial<Record<Region, { celebration: Celebration; optional: Celebration[]; masses: Mass[]; obligation: Obligation; psalter: string | null }>>;
};

// ---- Civil-date helpers -------------------------------------------------------------------------------------
const MS = 86400000;
export const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);
export const isoOf = (d: Date) => d.toISOString().slice(0, 10);
export const addDays = (iso: string, n: number) => isoOf(new Date(toDate(iso).getTime() + n * MS));
export const dayDiff = (a: string, b: string) => Math.round((toDate(a).getTime() - toDate(b).getTime()) / MS);
export const dow = (iso: string) => toDate(iso).getUTCDay();
const ymd = (y: number, m: number, d: number) => isoOf(new Date(Date.UTC(y, m - 1, d)));
const sundayOnOrAfter = (iso: string) => addDays(iso, (7 - dow(iso)) % 7);
const sundayOnOrBefore = (iso: string) => addDays(iso, -dow(iso));

/** Gregorian Easter (the "Anonymous Gregorian" computus). */
export function easter(y: number): string {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return ymd(y, month, day);
}
/** First Sunday of Advent in civil year y: the Sunday from 27 November to 3 December (UNLY §40). */
export const advent1 = (y: number) => sundayOnOrAfter(ymd(y, 11, 27));
/** The liturgical year is named for the civil year in which it ends (as the USCCB calendars are). */
export const liturgicalYearOf = (iso: string) => (iso >= advent1(Number(iso.slice(0, 4))) ? Number(iso.slice(0, 4)) + 1 : Number(iso.slice(0, 4)));
/** Sunday cycle: Year C when the year divides by three (General Introduction to the Lectionary §66). */
export const sundayCycle = (ly: number) => (["C", "A", "B"] as const)[ly % 3];
/** Weekday cycle in Ordinary Time: Year I in odd years, Year II in even years (§69). */
export const weekdayCycle = (ly: number) => (ly % 2 ? "I" : "II") as "I" | "II";

/** The U.S. moveable dates of one liturgical year (UNLY §§6–7; Epiphany on the Sunday from 2 to 8 January). */
export function keyDates(ly: number) {
  const E = easter(ly);
  const epiphany = sundayOnOrAfter(ymd(ly, 1, 2));
  const pentecost = addDays(E, 49);
  return {
    advent1: advent1(ly - 1),
    christmas: ymd(ly - 1, 12, 25),
    epiphany,
    // The Baptism is the Sunday after Epiphany, or the Monday after it when Epiphany is 7 or 8 January.
    baptism: Number(epiphany.slice(8)) >= 7 ? addDays(epiphany, 1) : addDays(epiphany, 7),
    ashWednesday: addDays(E, -46),
    palmSunday: addDays(E, -7),
    easter: E,
    ascensionThursday: addDays(E, 39),
    ascensionSunday: addDays(E, 42),
    pentecost,
    trinity: addDays(pentecost, 7),
    corpusChristi: addDays(pentecost, 14),
    sacredHeart: addDays(pentecost, 19),
    immaculateHeart: addDays(pentecost, 20),
    christTheKing: addDays(advent1(ly), -7),
    nextAdvent: advent1(ly),
  };
}

const ORD = ["", "FIRST", "SECOND", "THIRD", "FOURTH", "FIFTH", "SIXTH", "SEVENTH", "EIGHTH", "NINTH", "TENTH", "ELEVENTH", "TWELFTH", "THIRTEENTH", "FOURTEENTH", "FIFTEENTH", "SIXTEENTH", "SEVENTEENTH", "EIGHTEENTH", "NINETEENTH", "TWENTIETH", "TWENTY-FIRST", "TWENTY-SECOND", "TWENTY-THIRD", "TWENTY-FOURTH", "TWENTY-FIFTH", "TWENTY-SIXTH", "TWENTY-SEVENTH", "TWENTY-EIGHTH", "TWENTY-NINTH", "THIRTIETH", "THIRTY-FIRST", "THIRTY-SECOND", "THIRTY-THIRD", "THIRTY-FOURTH"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const ROMAN = ["IV", "I", "II", "III"];
const psalterWeek = (week: number) => ROMAN[week % 4];
const cyc = (ly: number) => "ABC".indexOf(sundayCycle(ly));

type Temporal = { season: Season; subdivision: Subdivision; week: number | null; psalter: string | null; c: Celebration };
const T = (id: string, title: string, rank: Rank, group: number, colors: Color[], lect: string[], extra: Partial<Celebration> = {}): Celebration =>
  ({ id, title, rank, group, colors, kind: "temporal", lect, ...extra });

/** The Proper of Time for one date: season, week and the temporal celebration (before any saint is applied). */
export function temporal(iso: string): Temporal {
  const ly = liturgicalYearOf(iso);
  const k = keyDates(ly);
  const c = cyc(ly);
  const wd = dow(iso);
  const month = Number(iso.slice(5, 7)), day = Number(iso.slice(8));
  // Advent (UNLY §§39–42)
  if (iso < k.christmas) {
    const week = Math.floor(dayDiff(iso, k.advent1) / 7) + 1;
    const late = month === 12 && day >= 17;
    if (wd === 0) {
      return { season: "advent", subdivision: late ? "late-advent" : null, week, psalter: psalterWeek(week),
        c: T(`advent-${week}`, `${ORD[week]} SUNDAY OF ADVENT`, "sunday", 2, week === 3 ? ["violet", "rose"] : ["violet"], [String(3 * (week - 1) + c + 1)], week === 3 ? { colorChoice: true } : {}) };
    }
    const lect = late ? String(193 + day - 17) : String(175 + 6 * (week - 1) + wd - 1);
    return { season: "advent", subdivision: late ? "late-advent" : null, week, psalter: psalterWeek(week),
      c: T(late ? `advent-dec-${day}` : `advent-${week}-${wd}`, "Advent Weekday", "weekday", late ? 9 : 13, ["violet"], [lect]) };
  }
  // Christmas Time, to the Baptism of the Lord (UNLY §§32–38)
  if (iso <= k.baptism) {
    const holyFamily = (() => { for (let d = 26; d <= 31; d++) { const x = ymd(ly - 1, 12, d); if (dow(x) === 0) return x; } return ymd(ly - 1, 12, 30); })();
    const octave = iso <= ymd(ly, 1, 1);
    const base = { season: "christmas" as Season, subdivision: (octave ? "octave-of-christmas" : null) as Subdivision, week: null, psalter: "Prop" };
    if (iso === k.christmas) return { ...base, c: T("christmas", "THE NATIVITY OF THE LORD (Christmas)", "solemnity", 2, ["white"], ["13", "14", "15", "16"], { masses: [{ label: "Vigil", lectionary: ["13"] }, { label: "Night", lectionary: ["14"] }, { label: "Dawn", lectionary: ["15"] }, { label: "Day", lectionary: ["16"] }] }) };
    if (iso === holyFamily) return { ...base, c: T("holy-family", "THE HOLY FAMILY OF JESUS, MARY AND JOSEPH", "feast", 5, ["white"], ["17"]) };
    if (iso === ymd(ly, 1, 1)) return { ...base, c: T("mary-mother-of-god", "SOLEMNITY OF MARY, THE HOLY MOTHER OF GOD The Octave Day of the Nativity of the Lord", "solemnity", 3, ["white"], ["18"]) };
    if (octave) {
      const n = day - 24;
      return { ...base, c: T(`christmas-octave-${n}`, `${["", "", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh"][n]} Day within the Octave of the Nativity of the Lord`, "weekday", 9, ["white"], n >= 5 ? [String(197 + n)] : []) };
    }
    if (iso === k.epiphany) return { ...base, c: T("epiphany", "THE EPIPHANY OF THE LORD", "solemnity", 2, ["white"], ["20"]) };
    if (iso === k.baptism) return { ...base, c: T("baptism-of-the-lord", "THE BAPTISM OF THE LORD", "feast", 5, ["white"], ["21"]) };
    const lect = iso < k.epiphany ? String(205 + day - 2) : String(211 + wd);
    return { ...base, psalter: null, c: T(`christmas-weekday-${iso.slice(5)}`, "Christmas Weekday", "weekday", 13, ["white"], [lect]) };
  }
  // Lent, Holy Week and the Paschal Triduum (UNLY §§18–21, 27–31)
  if (iso >= k.ashWednesday && iso < k.easter) {
    const fromSunday = dayDiff(iso, addDays(k.ashWednesday, 4));
    if (fromSunday < 0) {
      if (iso === k.ashWednesday) return { season: "lent", subdivision: null, week: 0, psalter: "IV", c: T("ash-wednesday", "ASH WEDNESDAY", "weekday", 2, ["violet"], ["219"]) };
      return { season: "lent", subdivision: null, week: 0, psalter: "IV", c: T(`after-ash-wednesday-${wd}`, `${DAYS[wd]} after Ash Wednesday`, "weekday", 9, ["violet"], [String(216 + wd)]) };
    }
    const week = Math.floor(fromSunday / 7) + 1;
    if (week === 6) {
      const ps = psalterWeek(6);
      if (wd === 0) return { season: "lent", subdivision: "holy-week", week, psalter: ps, c: T("palm-sunday", "PALM SUNDAY OF THE PASSION OF THE LORD", "sunday", 2, ["red"], ["37", "38"]) };
      if (wd <= 3) return { season: "lent", subdivision: "holy-week", week, psalter: ps, c: T(`holy-week-${wd}`, `${DAYS[wd]} of Holy Week`, "weekday", 2, ["violet"], [String(256 + wd)]) };
      if (wd === 4) return { season: "lent", subdivision: "holy-week", week, psalter: "Prop", c: T("holy-thursday", "Thursday of Holy Week (Holy Thursday)", "weekday", 1, ["white"], ["260", "39"], { masses: [{ label: "Chrism Mass", lectionary: ["260"] }, { label: "Evening Mass of the Lord's Supper", lectionary: ["39"] }] }) };
      if (wd === 5) return { season: "triduum", subdivision: "holy-week", week, psalter: "Prop", c: T("good-friday", "Friday of the Passion of the Lord (Good Friday)", "weekday", 1, ["red"], ["40"]) };
      return { season: "triduum", subdivision: "holy-week", week, psalter: "Prop", c: T("holy-saturday", "Holy Saturday", "weekday", 1, ["white"], ["41"], { masses: [{ label: "Easter Vigil", lectionary: ["41"] }] }) };
    }
    if (wd === 0) return { season: "lent", subdivision: null, week, psalter: psalterWeek(week), c: T(`lent-${week}`, `${ORD[week]} SUNDAY OF LENT`, "sunday", 2, week === 4 ? ["violet", "rose"] : ["violet"], [String(22 + 3 * (week - 1) + c), ...(week >= 3 && c ? [String(22 + 3 * (week - 1))] : [])], week === 4 ? { colorChoice: true } : {}) };
    // (Third to Fifth Sundays of Lent: the Year A readings may be used in Years B and C, notably with the scrutinies.)
    return { season: "lent", subdivision: null, week, psalter: psalterWeek(week), c: T(`lent-${week}-${wd}`, "Lenten Weekday", "weekday", 9, ["violet"], [String([224, 230, 237, 244, 251][week - 1] + wd - 1)]) };
  }
  // Easter Time (UNLY §§22–26)
  if (iso >= k.easter && iso <= k.pentecost) {
    const week = Math.floor(dayDiff(iso, k.easter) / 7) + 1;
    if (iso === k.easter) return { season: "easter", subdivision: "octave-of-easter", week, psalter: "Prop", c: T("easter", "EASTER SUNDAY OF THE RESURRECTION OF THE LORD", "solemnity", 1, ["white"], ["42", "41", "46"]) };
    if (week === 1) return { season: "easter", subdivision: "octave-of-easter", week, psalter: "Prop", c: T(`easter-octave-${wd}`, `${DAYS[wd]} within the Octave of Easter`, "solemnity", 2, ["white"], [String(260 + wd)]) };
    if (iso === k.pentecost) return { season: "easter", subdivision: null, week: null, psalter: "Prop", c: T("pentecost", "PENTECOST SUNDAY", "solemnity", 2, ["red"], ["62", "63"], { masses: [{ label: "Vigil", lectionary: ["62"] }, { label: "Day", lectionary: ["63"] }] }) };
    if (wd === 0) {
      const title = week === 2 ? "SECOND SUNDAY OF EASTER (OR SUNDAY OF DIVINE MERCY)" : `${ORD[week]} SUNDAY OF EASTER`;
      return { season: "easter", subdivision: null, week, psalter: week === 2 ? "Prop" : psalterWeek(week), c: T(`easter-${week}`, title, "sunday", 2, ["white"], [String(week === 7 ? 59 + c : 43 + 3 * (week - 2) + c)]) };
    }
    return { season: "easter", subdivision: null, week, psalter: psalterWeek(week), c: T(`easter-${week}-${wd}`, "Easter Weekday", "weekday", 13, ["white"], [String(267 + 6 * (week - 2) + wd - 1)]) };
  }
  // Ordinary Time (UNLY §§43–44): weeks after the Baptism, then counted back from Christ the King (week 34).
  const week = iso < k.ashWednesday
    ? Math.floor(dayDiff(iso, sundayOnOrBefore(k.baptism)) / 7) + 1
    : 34 - Math.floor(dayDiff(k.christTheKing, sundayOnOrBefore(iso)) / 7);
  const ps = psalterWeek(week);
  if (iso === k.trinity) return { season: "ordinary", subdivision: null, week, psalter: "Prop", c: T("trinity", "THE MOST HOLY TRINITY", "solemnity", 3, ["white"], [String(164 + c)]) };
  if (iso === k.corpusChristi) return { season: "ordinary", subdivision: null, week, psalter: "Prop", c: T("corpus-christi", "THE MOST HOLY BODY AND BLOOD OF CHRIST (Corpus Christi)", "solemnity", 3, ["white"], [String(167 + c)]) };
  if (iso === k.sacredHeart) return { season: "ordinary", subdivision: null, week, psalter: "Prop", c: T("sacred-heart", "THE MOST SACRED HEART OF JESUS", "solemnity", 3, ["white"], [String(170 + c)]) };
  if (wd === 0) {
    if (week === 34) return { season: "ordinary", subdivision: null, week, psalter: "Prop", c: T("christ-the-king", "OUR LORD JESUS CHRIST, KING OF THE UNIVERSE", "solemnity", 3, ["white"], [String(160 + c)]) };
    return { season: "ordinary", subdivision: null, week, psalter: ps, c: T(`ordinary-${week}`, `${ORD[week]} SUNDAY IN ORDINARY TIME`, "sunday", 6, ["green"], [String(64 + 3 * (week - 2) + c)]) };
  }
  return { season: "ordinary", subdivision: null, week, psalter: ps, c: T(`ordinary-${week}-${wd}`, "Weekday", "weekday", 13, ["green"], [String(305 + 6 * (week - 1) + wd - 1)]) };
}

// ---- Sanctoral and precedence -------------------------------------------------------------------------------
const groupOf = (e: SanctoralEntry) =>
  e.rank === "solemnity" ? (e.us ? 4 : 3) : e.rank === "feast" ? (e.lord ? 5 : e.us ? 8 : 7) : e.rank === "memorial" ? (e.us ? 11 : 10) : e.rank === "optional" ? 12 : 13;
const fromTable = (e: SanctoralEntry): Celebration => ({ id: e.id, title: e.title, rank: e.rank, group: groupOf(e), colors: [e.color], kind: e.rank === "observance" ? "observance" : "sanctoral", ...(e.us ? { us: true } : {}), ...(e.lect ? { lect: e.lect } : {}) });
const BY_MD = new Map<string, SanctoralEntry[]>();
for (const e of sanctoral) BY_MD.set(e.md, [...(BY_MD.get(e.md) ?? []), e]);

/** Saints and other celebrations assigned to a date before precedence (including the moveable U.S. ones). */
function assigned(iso: string): Celebration[] {
  const y = Number(iso.slice(0, 4));
  const list = (BY_MD.get(iso.slice(5)) ?? []).filter((e) => !e.since || y >= e.since).map(fromTable);
  const ly = liturgicalYearOf(iso);
  const k = keyDates(ly);
  if (iso.slice(5) === "11-02") list.push({ id: "all-souls", title: "THE COMMEMORATION OF ALL THE FAITHFUL DEPARTED (All Souls’ Day)", rank: "solemnity", group: 3, colors: ["violet", "white", "black"], colorChoice: true, kind: "sanctoral", lect: ["668", "1011-1016"] });
  // Day of Prayer for the Legal Protection of Unborn Children: 22 January, or the 23rd when the 22nd is a Sunday.
  const jan22 = ymd(y, 1, 22);
  if (iso === (dow(jan22) === 0 ? ymd(y, 1, 23) : jan22)) list.push({ id: "day-of-prayer-unborn", title: "Day of Prayer for the Legal Protection of Unborn Children", rank: "observance", group: 13, colors: ["white", "violet"], colorChoice: true, kind: "observance", us: true });
  // Thanksgiving Day: the fourth Thursday of November.
  if (iso === addDays(ymd(y, 11, 1), ((4 - dow(ymd(y, 11, 1)) + 7) % 7) + 21)) list.push({ id: "thanksgiving-day", title: "Thanksgiving Day", rank: "observance", group: 13, colors: ["white"], kind: "observance", us: true });
  if (iso === addDays(k.pentecost, 1)) list.push({ id: "mary-mother-of-the-church", title: "The Blessed Virgin Mary, Mother of the Church", rank: "memorial", group: 10, colors: ["white"], kind: "sanctoral", lect: ["572A"] });
  if (iso === k.immaculateHeart) list.push({ id: "immaculate-heart", title: "The Immaculate Heart of the Blessed Virgin Mary", rank: "memorial", group: 10, colors: ["white"], kind: "sanctoral", lect: ["573"] });
  return list;
}

/** Solemnities impeded on their own date move to another day (UNLY §60, with the 2008 St Joseph rule). */
const movesCache = new Map<number, Map<string, { id: string; from: string; to: string }[]>>();
function solemnityMoves(ly: number): Map<string, { id: string; from: string; to: string }[]> {
  if (movesCache.has(ly)) return movesCache.get(ly)!;
  const k = keyDates(ly);
  const moves = new Map<string, { id: string; from: string; to: string }[]>();
  const blocks = (d: string) => temporal(d).c.group <= 2 || (temporal(d).c.group <= 8 && temporal(d).c.rank !== "sunday" && temporal(d).c.rank !== "weekday");
  for (const [id, md] of [["joseph-spouse", "03-19"], ["annunciation", "03-25"]] as const) {
    const year = ly;
    const from = `${year}-${md}`;
    if (!blocks(from)) continue;
    let to: string;
    if (id === "annunciation" && from >= k.palmSunday && from <= addDays(k.easter, 7)) to = addDays(k.easter, 8);
    else if (id === "joseph-spouse" && from >= k.palmSunday) to = addDays(k.palmSunday, -1);
    else { to = addDays(from, 1); while (blocks(to)) to = addDays(to, 1); }
    moves.set(to, [...(moves.get(to) ?? []), { id, from, to }]);
  }
  const ic = `${ly - 1}-12-08`;
  if (blocks(ic)) { const to = addDays(ic, 1); moves.set(to, [...(moves.get(to) ?? []), { id: "immaculate-conception", from: ic, to }]); }
  movesCache.set(ly, moves);
  return moves;
}

const omittedOwnDate = (iso: string) => {
  const ly = liturgicalYearOf(iso);
  for (const list of solemnityMoves(ly).values()) for (const m of list) if (m.from === iso) return m.id;
  return null;
};

function resolve(iso: string, t: Temporal, region: Region | null) {
  const ly = liturgicalYearOf(iso);
  const k = keyDates(ly);
  let tc = t.c;
  // Ascension: Thursday of the sixth week of Easter in five provinces, the Seventh Sunday elsewhere (1999 decree).
  if (region === "ascension-thursday" && iso === k.ascensionThursday) tc = T("ascension", "THE ASCENSION OF THE LORD", "solemnity", 2, ["white"], ["58"]);
  if (region !== "ascension-thursday" && iso === k.ascensionSunday) tc = T("ascension", "THE ASCENSION OF THE LORD", "solemnity", 2, ["white"], ["58"]);
  const movedOut = omittedOwnDate(iso);
  const movedIn = (solemnityMoves(ly).get(iso) ?? []).map((m) => ({ ...fromTable(sanctoral.find((e) => e.id === m.id)!), from: m.from }));
  const saints = assigned(iso).filter((s) => s.id !== movedOut);
  const all: (Celebration & { from?: string })[] = [tc, ...movedIn, ...saints];
  const memorials = saints.filter((s) => s.rank === "memorial");
  const motherOfChurch = memorials.find((m) => m.id === "mary-mother-of-the-church");
  // The Immaculate Heart becomes optional when another obligatory memorial falls the same day (CDW, 1998).
  const immaculateHeartConflict = memorials.some((m) => m.id === "immaculate-heart") && memorials.length > 1;
  // Highest group wins (UNLY §59). Obligatory memorials do not displace a weekday of group 9 (Lent, 17–24
  // December, the Christmas octave), where they may be kept as optional (§14); observances never displace anything.
  const ranked = [...all].filter((s) => s.kind !== "observance" && s.rank !== "optional").sort((a, b) => a.group - b.group);
  let principal = ranked[0];
  if (principal !== tc && principal.rank === "memorial" && (tc.group === 9 || immaculateHeartConflict)) principal = tc;
  // Mary, Mother of the Church takes precedence over another obligatory memorial that day (CDW, 2018).
  if (motherOfChurch && principal.group >= 10) principal = motherOfChurch;
  const optional: Celebration[] = [];
  const omitted: string[] = [];
  const weekdayPrincipal = principal === tc && (tc.group === 9 || tc.group === 13);
  for (const s of all) {
    if (s === principal || s === tc || s.kind === "observance") continue;
    if (weekdayPrincipal && (s.rank === "optional" || s.rank === "memorial")) {
      optional.push(s.rank === "memorial" ? { ...s, rank: "optional", group: 12 } : s);
      // When the Immaculate Heart conflicts with another memorial, the calendars list it first.
      if (s.id === "immaculate-heart") optional.unshift(optional.pop()!);
    } else omitted.push(s.id);
  }
  // Saturday memorial of the Blessed Virgin Mary: Saturdays in Ordinary Time with no obligatory memorial (§15).
  if (dow(iso) === 6 && t.season === "ordinary" && principal === tc && tc.group === 13 && !all.some((s) => s.id === "day-of-prayer-unborn"))
    optional.push({ id: "bvm-saturday", title: "BVM", rank: "optional", group: 12, colors: ["white"], kind: "sanctoral" });
  // U.S. observances are not celebrations of a saint. The Day of Prayer for the Legal Protection of Unborn
  // Children names the weekday it falls on; Independence Day and Thanksgiving Day are listed beside the weekday,
  // as the USCCB calendars print them.
  for (const o of all.filter((s) => s.kind === "observance")) {
    if (!(principal === tc && tc.group === 13)) omitted.push(o.id);
    else if (o.id === "day-of-prayer-unborn") principal = { ...o, lect: tc.lect, group: tc.group };
    else optional.splice(dow(iso) === 6 ? optional.length - (optional.at(-1)?.id === "bvm-saturday" ? 1 : 0) : optional.length, 0, o);
  }
  // Memorials with proper readings list the weekday readings and the proper ones; feasts and solemnities their own.
  const ownLect = principal.lect?.length ? ((principal.rank === "memorial" || principal.rank === "optional" || principal.kind === "observance") && principal.id !== "mary-mother-of-the-church" ? [...(tc.lect ?? []), ...principal.lect] : principal.lect) : tc.lect ?? [];
  const lect = [...ownLect, ...optional.flatMap((o) => o.lect ?? [])];
  const masses: Mass[] = principal.masses ?? (principal.id === "nativity-of-john-the-baptist" ? [{ label: "Vigil", lectionary: ["586"] }, { label: "Day", lectionary: ["587"] }]
    : principal.id === "peter-and-paul" ? [{ label: "Vigil", lectionary: ["590"] }, { label: "Day", lectionary: ["591"] }]
    : principal.id === "assumption" ? [{ label: "Vigil", lectionary: ["621"] }, { label: "Day", lectionary: ["622"] }]
    : iso.slice(5) === "12-24" ? [{ label: "Morning", lectionary: lect }] : [{ label: null, lectionary: lect }]);
  const psalter = principal.rank === "solemnity" || principal.rank === "feast" ? "Prop" : t.psalter;
  return { celebration: principal, optional, omitted, masses, transferredFrom: (principal as { from?: string }).from, psalter };
}

// ---- Obligations and penance --------------------------------------------------------------------------------
/** Mass obligation (cann. 1246–1248; USCCB complementary norm to can. 1246 §2). */
export function obligation(iso: string, c: Celebration, region: Region | null): Obligation {
  if (dow(iso) === 0) return { mass: "sunday" };
  const md = iso.slice(5), wd = dow(iso);
  if (["01-01", "08-15", "11-01"].includes(md) && ["mary-mother-of-god", "assumption", "all-saints"].includes(c.id))
    return wd === 6 || wd === 1 ? { mass: "none", abrogated: true } : { mass: "holy-day" };
  if (md === "12-25" && c.id === "christmas") return { mass: "holy-day" };
  if (md === "12-08" && c.id === "immaculate-conception") return { mass: "holy-day" };
  // A transferred Immaculate Conception (8 December on a Sunday of Advent): no rule was verified for the obligation.
  if (c.id === "immaculate-conception") return { mass: "unresolved", note: "transferred-holy-day" };
  if (c.id === "ascension") return region === "ascension-thursday" ? { mass: "holy-day" } : { mass: "none" };
  return { mass: "none" };
}

/** Days of penance, abstinence and fasting (cann. 1250–1253; USCCB norms; 1966 Pastoral Statement §§17, 24). */
export function penance(iso: string, c: Celebration, season: Season): Penance {
  const lent = season === "lent" || c.id === "good-friday" || c.id === "holy-saturday";
  if (c.id === "ash-wednesday" || c.id === "good-friday") return { penitentialSeason: true, fridayPenance: c.id === "good-friday", abstinence: "required", fast: true };
  if (dow(iso) !== 5 || c.rank === "solemnity") return { penitentialSeason: lent, fridayPenance: false, abstinence: null, fast: false };
  return { penitentialSeason: lent, fridayPenance: true, abstinence: lent ? "required" : "encouraged", fast: false };
}

/** The complete calculated day: base observance plus regional alternatives where the Ascension differs. */
export function calculateDay(iso: string): CalculatedDay {
  const ly = liturgicalYearOf(iso);
  const t = temporal(iso);
  const k = keyDates(ly);
  const base = resolve(iso, t, "ascension-sunday");
  const day: CalculatedDay = {
    date: iso,
    liturgicalYear: ly,
    season: t.season,
    subdivision: t.subdivision,
    week: t.week,
    psalter: base.psalter,
    sundayCycle: sundayCycle(ly),
    weekdayCycle: t.season === "ordinary" && dow(iso) !== 0 ? weekdayCycle(ly) : null,
    celebration: base.celebration,
    optional: base.optional,
    omitted: base.omitted,
    ...(base.transferredFrom ? { transferredFrom: base.transferredFrom } : {}),
    masses: base.masses,
    obligation: obligation(iso, base.celebration, "ascension-sunday"),
    penance: penance(iso, base.celebration, t.season),
  };
  if (iso === k.ascensionThursday || iso === k.ascensionSunday) {
    day.regional = {};
    for (const r of ["ascension-thursday", "ascension-sunday"] as const) {
      const x = r === "ascension-sunday" ? base : resolve(iso, t, r);
      day.regional[r] = { celebration: x.celebration, optional: x.optional, masses: x.masses, obligation: obligation(iso, x.celebration, r), psalter: x.psalter };
    }
  }
  return day;
}
