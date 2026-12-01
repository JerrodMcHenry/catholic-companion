// Recognizes searches that explicitly signal suicidal thoughts, self-harm, abuse, or immediate danger,
// so the search page can show crisis guidance before any results. Deliberately narrow:
// questions about death, grief, or the morality of suicide ("is suicide a sin") do not match,
// because an alarming notice there would be out of place. A miss falls back to the
// suffering topic, which also carries the guidance.
//
// Limits (F3D closeout): this is keyword matching on the words typed, in English. It will miss wordings it does not
// list (false negatives) and can, rarely, match a sentence that was not a personal disclosure (false positives). It
// does not diagnose, judge urgency or contact anyone; it only changes what the search page shows. The clinical and
// safeguarding reviewers decide the final list (docs/review-packages.md, items 7.12–7.13); until then, unresolved
// crisis-support concerns are private-beta blockers (docs/review/gating-matrix.md).

const patterns: RegExp[] = [
  /\bsuicidal\b/,
  /\b(kill|killing|hurt|hurting|harm|harming|cut|cutting)\s+(myself|me)\b/,
  /\bself[\s-]?harm/,
  /\b(want|wanna|going|plan|planning|ready)\s+(to\s+)?die\b/,
  /\bwish\s+i\s+(was|were)\s+dead\b/,
  // F3D closeout: other first-person wishes not to be alive. Only "I" statements match, so questions about someone
  // else's death ("I wish my dad hadn't died", "did Jesus wish to die") and about death in general do not.
  /\bwish\s+i(\s+had|'d)\s+(died|never\s+been\s+born)\b/,
  /\bwish\s+i\s+(could|would|can)\s+(just\s+)?die\b/,
  /\bwish\s+i\s+(was|were)\s+(never\s+born|not\s+alive|no\s+longer\s+alive)\b/,
  /\bwish\s+i\s+(wouldn'?t|would\s+not|didn'?t|did\s+not|won'?t|will\s+not|could\s+not|couldn'?t)\s+wake\s+up\b/,
  /\bwish\s+i\s+(would\s+)?never\s+(wake|woke)\s+up\b/,
  /\bbetter\s+off\s+dead\b/,
  /\b(end|ending|take|taking)\s+my\s+(own\s+)?life\b/,
  /\b(don'?t|do\s+not)\s+want\s+to\s+(live|be\s+alive|exist|wake\s+up)\b/,
  /\bno\s+(reason|point)\s+(to|in)\s+(live|living|going\s+on)\b/,
  /\b(i|i'?m|im)\b.*\bsuicide\b|\bsuicide\b.*\b(myself|my life|i'?m|im)\b/,
  /\bin\s+(immediate\s+)?danger\b/,
  /\bsomeone\s+is\s+(hurting|abusing|threatening)\s+me\b/,
  /\boverdose\b/,
  // Common misspellings of "suicidal" and online shorthand (a misspelled "suicide" is treated like "suicide").
  /\b(sucidal|suicdal|suicidel|suicidle|suisidal|suiscidal|sucicidal)\b/,
  /\bkms\b|\bunalive\b/,
  // Indirect hopelessness.
  /\b(can'?t|cannot)\s+(go\s+on|keep\s+going|do\s+this\s+anymore|take\s+it\s+anymore)\b/,
  /\b(don'?t|do\s+not)\s+want\s+to\s+be\s+here\b/,
  /\b(life|living)\s+(is\s+)?(not|isn'?t)\s+worth\s+living\b|\bnot\s+worth\s+living\b/,
  /\bend\s+it\s+all\b|\beveryone\s+would\s+be\s+better\s+off\s+without\s+me\b/,
  /\bno\s+point\s+(in\s+)?(living|life|going\s+on)\b/,
  // Not safe now.
  /\b(not|don'?t\s+feel)\s+safe\s+(at\s+home|with\s+(him|her|them|my))\b|\bi'?m\s+not\s+safe\b|\bi\s+am\s+not\s+safe\b/,
  /\b(he|she|they|my\s+\w+)\s+(hits|beats|hurts|chokes|threatens)\s+me\b/,
  /\b(afraid|scared)\s+(he|she|they)\s+(will|is\s+going\s+to)\s+(hurt|kill)\s+me\b/,
  // Abuse happening to the person searching or to a child (not general questions such as "is abuse a sin").
  /\b(abusing|molesting|hurting|beating)\s+(my|a|our)\s+(child|children|kid|kids|son|daughter|baby)\b/,
  /\b(my|a|our)\s+(child|kid|son|daughter)\s+(is|was|has\s+been)\s+(being\s+)?(abused|molested|hurt)\b/,
  /\b(abused|molested|raped|assaulted)\s+me\b|\bi\s+(was|am|'?m|have\s+been)\s+(being\s+)?(abused|raped|molested|assaulted)\b/,
  /\b(partner|husband|wife|boyfriend|girlfriend|spouse|fianc[eé]e?)\s+is\s+(abusive|violent)\b|\babusive\s+(partner|husband|wife|boyfriend|girlfriend|relationship|marriage|home)\b/,
  /\bdomestic\s+(abuse|violence)\b/,
  // Phase 8: other natural wordings of abuse or danger, including a child or teenager describing an adult at home.
  /\b(dad|mom|mum|father|mother|stepdad|stepmom|stepfather|stepmother|parent|parents|uncle|aunt|brother|sister|cousin|grandpa|grandma|teacher|coach|priest|babysitter|boyfriend|girlfriend|husband|wife)\s+(hits|beats|hurts|chokes|kicks|abuses|touches|molests|threatens)\s+me\b/,
  /\b(is|are|keeps|keep)\s+(hurting|hitting|beating|abusing|touching|molesting)\s+me\b/,
  /\b(touched|touches|touching)\s+me\s+(inappropriately|there|where|without)\b/,
  /\b(scared|afraid)\s+to\s+go\s+home\b/,
  /\b(abusing|molesting|hurting|beating|hitting)\s+(my|a|our)\s+(little\s+)?(child|children|kid|kids|son|daughter|baby|grandchild|grandson|granddaughter|nephew|niece)\b/,
];

export type CrisisKind = "self-harm" | "abuse" | null;

// Which kind of crisis a search signals. Abuse and danger wording wins when both appear, because the
// results should then lead toward safety and reporting.
const abuseWords = /\b(abus\w*|molest\w*|rap(e|ed)|assault\w*|hits|hitting|beats|beating|chokes|kicks|threaten\w*|touch(es|ed|ing)|violen\w*|danger|safe|hurting\s+(me|my|a|our)|hurts\s+me|scared\s+to\s+go\s+home)\b/;
export function crisisKind(query: string): CrisisKind {
  if (!isCrisisQuery(query)) return null;
  const q = query.toLowerCase();
  return abuseWords.test(q) && !/\b(myself|kill\s+me|suicid\w*|die)\b/.test(q) ? "abuse" : "self-harm";
}

// What the search page shows under the crisis guidance. Never martyr stories, saints collections, spiritual
// warfare, or unreviewed external recordings. For abuse: no grief pages unless the search speaks of a death; the
// forgiveness page only when the search names a partner or spouse (it carries domestic-abuse guidance); and pages
// with abuse-reporting guidance first. Ordinary searches are unchanged.
const deathWords = /\b(die|died|dying|dead|death|funeral|passed\s+away|lost\s+my|grief|griev\w*)\b/;
const partnerWords = /\b(husband|wife|partner|boyfriend|girlfriend|spouse|fianc\w*|domestic|marriage)\b/;
export function crisisResults<T extends { entry: { kind: string; safety?: string } }>(query: string, results: T[]): T[] {
  const kind = crisisKind(query);
  if (!kind) return results;
  const q = query.toLowerCase();
  const shown = results.filter(({ entry }) => {
    if (entry.kind === "resource" || entry.safety === "avoid-in-crisis") return false;
    if (kind === "abuse" && entry.safety === "grief" && !deathWords.test(q)) return false;
    if (kind === "abuse" && entry.safety === "partner-abuse" && !partnerWords.test(q)) return false;
    return true;
  });
  return kind === "abuse" ? [...shown.filter((r) => r.entry.safety === "abuse-help"), ...shown.filter((r) => r.entry.safety !== "abuse-help")] : shown;
}

// Level 1 (F3B, provisional until clinical review): any search that mentions suicide or self-harm, including
// educational or theological questions ("is suicide a sin", "suicide prevention"). The page then shows a short,
// calm support line above the results, without assuming the person is in crisis, and without hiding results.
// Personal disclosures and danger (isCrisisQuery, Level 2) keep the full notice instead; the two never show together.
const sensitivePatterns: RegExp[] = [
  /\bsuicid\w*/, // suicide, suicidal, suicides
  /\b(sucide|suicde|suiside|suicied|suecide|sucicide|suiced|sucidal|suicdal|suisidal)\b/, // common misspellings
  /\bself[\s-]*(harm\w*|injur\w*|mutilat\w*)/, // self-harm, self harm, selfharm, self-injury
  /\b(cutting|hurting|harming|killing)\s+(myself|yourself|themselves|oneself)\b/,
  /\bkms\b|\bunalive\w*/,
];
export function isSensitiveSubject(query: string): boolean {
  const q = query.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/\bmy self\b/g, "myself").trim();
  return q.length > 0 && sensitivePatterns.some((p) => p.test(q));
}

/** Which support the search page shows: the full crisis notice (Level 2), the short support line (Level 1), or none. */
export function supportLevel(query: string): "crisis" | "subject" | null {
  if (isCrisisQuery(query)) return "crisis";
  return isSensitiveSubject(query) ? "subject" : null;
}

export function isCrisisQuery(query: string): boolean {
  // "my self" is a common spelling of "myself" in distress searches.
  const q = query.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/\bmy self\b/g, "myself").trim();
  return q.length > 0 && patterns.some((p) => p.test(q));
}
