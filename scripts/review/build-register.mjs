// Builds the consolidated qualified-review register (F4A) from the existing sources of truth, so identifiers and
// wording are never retyped by hand:
//   docs/review-packages.md   items 1.1 … 12.11 (one table per reviewer package)
//   docs/release-readiness.md the P0 and P1 release blockers (Phase 8 consolidated inventory)
// Writes docs/review/register.md (readable) and docs/review/register.csv (for a spreadsheet tracker).
// Run: npm run review:register. It adds risk tier, discipline, severity and beta/public gating by the rules
// documented in the output; it never marks anything reviewed.
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { ABOUT, VIEW, RECORD, PACKAGES as PKGDEFS } from "./packages.mjs";

const R = new URL("../../", import.meta.url).pathname.replace(/\/$/, "");
const read = (f) => readFileSync(`${R}/${f}`, "utf8");

// ---- 1. Items from the review packages -------------------------------------------------------------------------
const PACKAGES = {
  1: "Catholic priest (pastoral)", 2: "Catholic theologian or qualified catechist", 3: "OCIA director", 4: "Liturgical specialist",
  5: "Canon law specialist", 6: "Church historian and interreligious readers", 7: "Licensed mental-health professional",
  8: "Safeguarding professional", 9: "Priest experienced in authorized deliverance ministry", 10: "Copyright and permissions reviewer",
  11: "Academic reviewers (Advanced Catholic Studies)", 12: "Accessibility and usability testers",
};
const items = [];
{
  let pkg = null, hdr = null;
  for (const line of read("docs/review-packages.md").split("\n")) {
    const m = line.match(/^## (\d+)\. /);
    if (m) { pkg = Number(m[1]); hdr = null; continue; }
    if (line.startsWith("## ")) { pkg = null; continue; }
    if (pkg && line.startsWith("| #")) { hdr = line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()); continue; }
    if (pkg && hdr && /^\| \d+\.\d+ \|/.test(line)) {
      let cells = line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      if (cells.length === hdr.length - 1 && hdr.includes("Where")) cells.splice(hdr.indexOf("Where"), 0, ""); // 10.13–10.16
      const row = Object.fromEntries(hdr.map((h, i) => [h, cells[i] ?? ""]));
      items.push({
        id: row["#"], pkg,
        subject: row.Page || row.Material || row.Item || "",
        content: row["Passage or resource"] || row.Item || row.Where || "",
        reason: row.Reason || row.Why || "",
        sources: row.Sources || row.Reference || "",
        question: row["Questions for the reviewer"] || row.Questions || row.Question || "",
        priority: (row.Priority || "").replace(/\*/g, ""),
        required: row["Required before publication"] || row.Required || "",
        status: row.Status || "Not started",
      });
    }
  }
}

// ---- 2. Release blockers ------------------------------------------------------------------------------------------
const blockers = [];
{
  const rr = read("docs/release-readiness.md");
  const section = rr.slice(rr.indexOf("### P0: release blockers"), rr.indexOf("### P2: optional or post-launch"));
  for (const line of section.split("\n")) {
    const m = line.match(/^\| (P[01]-\d+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \| ([^|]+) \| ([^|]+)(?: \| ([^|]+))? \|/);
    if (m) blockers.push({ id: m[1], subject: m[2].trim(), owner: m[3].trim(), action: m[4].trim(), acceptance: m[5].trim(), status: (m[7] ?? m[6]).trim() });
  }
}

// ---- 3. Classification rules (documented in the output) ---------------------------------------------------------
const SAFETY = /suicid|self-harm|crisis|abuse|safeguard|child|young|minor|scrupul|ocd|anxiety|depress|grief|eating disorder|deliveran|exorcis|demon|danger|988|held youth|youth examination/i;
const SACRAMENTAL = /confession|communion|eucharist|obligation|holy day|fasting|abstinence|eligib|annul|marri|baptis|anointing|absolution|scrutin|ocia/i;
const discipline = (it) => {
  if ([7, 8, 9].includes(it.pkg)) return "Safety-critical";
  if (it.pkg === 1 && SAFETY.test(`${it.subject} ${it.content} ${it.reason}`)) return "Safety-critical";
  if ([3, 4, 5].includes(it.pkg)) return "Liturgical and canonical";
  if (it.pkg === 1) return "Pastoral suitability";
  if ([2, 11].includes(it.pkg)) return "Doctrinal accuracy";
  if (it.pkg === 6) return "Historical and interreligious accuracy";
  if (it.pkg === 10) return "Copyright and permissions";
  if (it.pkg === 12) return "Human accessibility and usability";
  return "General editorial";
};
const p0 = (p) => /^P0/.test(p);
const severity = (it, d) => {
  if (d === "Safety-critical" && (p0(it.priority) || /P0-beta/.test(it.priority))) return "Critical";
  if (p0(it.priority) && (d === "Liturgical and canonical" || SACRAMENTAL.test(`${it.subject} ${it.content}`))) return "High (sacramental or obligation)";
  if (p0(it.priority)) return "High";
  if (/P2/.test(it.priority)) return "Low";
  return "Medium";
};
const blocksBeta = (it, sev) => {
  if (/P0-beta/.test(it.priority)) return "Yes";
  if (sev === "Critical") return "Yes";
  const cond = it.priority.match(/\(before ([^)]+)\)/);
  if (cond) {
    if (/^release$/.test(cond[1])) return "No (before public release)";
    const feature = cond[1].replace(/ (is|are) (public|linked|recommended publicly)$/, "").replace(/ appear on Today$/, " on Today").replace(/^DL1C$/, "the liturgical calendar");
    return `If ${feature} is in the beta`;
  }
  return "No";
};
const blocksPublic = (it) => (p0(it.priority) ? "Yes" : "No (recommended)");
const routes = (s) => [...new Set([...s.matchAll(/`?(\/[a-z0-9][a-z0-9\-/#[\]]*)`?/g)].map((m) => m[1]).filter((r) => !r.startsWith("//")))].slice(0, 6);
// Topic and subject routes → source files (content is data, so reviewers can be shown exactly where text lives).
const topicFile = new Map();
// A topic is defined where `slug:` opens a line; a `slug:` later in a line (an objection list) only refers to one.
for (const f of readdirSync(`${R}/content/topics`)) for (const m of read(`content/topics/${f}`).matchAll(/^\s*slug: "([a-z0-9-]+)"/gm)) topicFile.set(m[1], `content/topics/${f}`);
const sourceFor = (rs) => [...new Set(rs.map((r) => { const t = r.match(/^\/topic\/([a-z0-9-]+)/); return t ? topicFile.get(t[1]) : null; }).filter(Boolean))].join(", ");
const PRIOR = {
  "Safety-critical": "Automated: crisis-search suite (70 cases + 66 early-index + 18 support-level), held-recording check, F3B browser tests. AI-assisted drafting and editorial checks. No clinical, safeguarding or deliverance review",
  "Liturgical and canonical": "Automated: calendar checks (33,910; 1,432 dates compared with the USCCB calendars), Today, Bible Study and journey checks; sources quoted and cited. No liturgist or canonist review",
  "Pastoral suitability": "AI-assisted drafting and editorial review; sources cited. No pastoral review",
  "Doctrinal accuracy": "Automated: Catechism quotations matched to vatican.va (Batch 8 onward); citation and link checks; AI-assisted editorial review. No theological review",
  "Historical and interreligious accuracy": "Sources cited and quotations checked where machine-readable; AI-assisted editorial review. No historian or interreligious review",
  "Copyright and permissions": "Permissions inventory compiled from the rights holders' published policies; reproduction minimized (links preferred). No legal advice; no inquiry sent",
  "Human accessibility and usability": "Automated: axe-core WCAG 2.2 AA, 200% text, targets and keyboard checks in Chrome emulation (DL9–F3B, 0 violations). No human or assistive-technology testing",
};
const QUAL = {
  1: "Catholic priest with parish experience", 2: "Catholic theologian (licentiate or doctorate) or experienced diocesan catechist", 3: "Parish or diocesan OCIA director",
  4: "Liturgist (degree in liturgy) or diocesan worship office", 5: "Canon lawyer (JCL)", 6: "Church historian; Catholic–Jewish relations reader; readers from the traditions concerned",
  7: "Licensed mental-health clinician (psychologist, LPC, LCSW) with crisis-response experience; ideally Catholic-literate", 8: "Diocesan safeguarding coordinator or equivalent professional",
  9: "Priest appointed or experienced in deliverance ministry", 10: "Copyright attorney or experienced permissions professional; rights holders", 11: "Professors of philosophy and theology (by subject)", 12: "Accessibility specialist; screen-reader users; testers from the beta plan",
};

const rows = items.map((it) => {
  const d = discipline(it), sev = severity(it, d), rs = routes(`${it.subject} ${it.content}`);
  return { ...it, package: `${it.pkg}. ${PACKAGES[it.pkg]}`, discipline: d, severity: sev, beta: blocksBeta(it, sev), public: blocksPublic(it), routes: rs.join(" "), source: sourceFor(rs), prior: PRIOR[d] ?? "", qualifications: QUAL[it.pkg], uncertainty: it.question };
});
const order = { Critical: 0, "High (sacramental or obligation)": 1, High: 2, Medium: 3, Low: 4 };
rows.sort((a, b) => order[a.severity] - order[b.severity] || a.pkg - b.pkg || a.id.localeCompare(b.id, undefined, { numeric: true }));

// ---- 4. Output --------------------------------------------------------------------------------------------------
mkdirSync(`${R}/docs/review`, { recursive: true });
const esc = (s) => String(s ?? "").replace(/\|/g, "/").replace(/\n/g, " ");
const count = (k) => Object.entries(rows.reduce((m, r) => ((m[r[k]] = (m[r[k]] ?? 0) + 1), m), {})).sort((a, b) => b[1] - a[1]);
let md = `# Consolidated qualified-review register (F4A, generated)

**Generated** by \`scripts/review/build-register.mjs\` (\`npm run review:register\`) from \`docs/review-packages.md\` (items) and \`docs/release-readiness.md\` (release blockers). **Do not edit this file by hand:** edit the source and regenerate. Spreadsheet copy: \`docs/review/register.csv\`.

**Nothing here is reviewed.** Every item stays *Not started* until a qualified reviewer records a written outcome in \`docs/review-packages.md\` (and \`docs/review-checklist.md\`). Automated checks are listed as prior verification only. No ecclesiastical approval is claimed or implied.

## Totals

- **Review items:** ${rows.length} (packages 1–12). **Release blockers:** ${blockers.length} (P0 and P1 in release readiness), of which several are operational rather than reviews.
- **By severity:** ${count("severity").map(([k, v]) => `${k} ${v}`).join("; ")}.
- **By discipline:** ${count("discipline").map(([k, v]) => `${k} ${v}`).join("; ")}.
- **Blocks private beta:** ${count("beta").map(([k, v]) => `${k}: ${v}`).join("; ")}.
- **Blocks public release:** ${count("public").map(([k, v]) => `${k}: ${v}`).join("; ")}.

## How items are prioritized (rules applied by the generator)

Risk, not volume, decides the order:

1. **Critical** — safety-critical material marked P0 or P0-beta: crisis and suicide guidance, depression and hardship search, abuse and safeguarding, children and young people, scrupulosity, grief, spiritual warfare and deliverance (packages 7, 8, 9, and package 1 items on those subjects). A mistake here can harm a vulnerable person directly. All Critical items block a private beta.
2. **High (sacramental or obligation)** — P0 items on Confession, Communion, eligibility, obligations, fasting, marriage and OCIA, and all liturgical and canonical P0 items. Errors change what people do in the sacraments or whether they think they sin.
3. **High** — other P0 items: doctrine stated as Church teaching, historical and interreligious claims, permissions that prevent public distribution, human accessibility.
4. **Medium** — P1: important, recommended before public release, not blocking.
5. **Low** — P2.

**Private beta:** blocks when P0-beta, Critical, or conditional on a feature being included ("If … is in the beta"). **Public release:** blocks when P0 (any form).

**Disciplines:** Safety-critical; Doctrinal accuracy; Pastoral suitability; Liturgical and canonical; Historical and interreligious accuracy; Copyright and permissions; Human accessibility and usability. General editorial improvements are not tracked as review items.

## Release blockers (docs/release-readiness.md)

| ID | Subject | Owner or reviewer | Required action | Acceptance | Status |
|---|---|---|---|---|---|
${blockers.map((b) => `| ${b.id} | ${esc(b.subject)} | ${esc(b.owner)} | ${esc(b.action)} | ${esc(b.acceptance)} | ${esc(b.status)} |`).join("\n")}

## Review items (most severe first)

| ID | Severity | Discipline | Package | Subject and routes | Content to review | Why | Sources | Prior verification | Remaining uncertainty (reviewer question) | Reviewer qualifications | Beta | Public | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
${rows.map((r) => `| ${r.id} | ${r.severity} | ${r.discipline} | ${r.pkg} | ${esc(r.subject)}${r.source ? ` (source: \`${r.source}\`)` : ""} | ${esc(r.content)} | ${esc(r.reason)} | ${esc(r.sources)} | ${esc(r.prior)} | ${esc(r.uncertainty)} | ${esc(r.qualifications)} | ${esc(r.beta)} | ${r.public} | ${esc(r.status)} |`).join("\n")}
`;
writeFileSync(`${R}/docs/review/register.md`, md);
const csvq = (s) => `"${String(s ?? "").replace(/"/g, '""')}"`;
const cols = ["id", "severity", "discipline", "package", "subject", "routes", "source", "content", "reason", "sources", "prior", "uncertainty", "qualifications", "beta", "public", "status"];
writeFileSync(`${R}/docs/review/register.csv`, [cols.join(","), ...rows.map((r) => cols.map((c) => csvq(r[c])).join(","))].join("\n") + "\n");
console.log(`Register: ${rows.length} items, ${blockers.length} release blockers`);
for (const k of ["severity", "discipline", "beta", "public"]) console.log(`  ${k}: ${count(k).map(([a, b]) => `${a} ${b}`).join("; ")}`);

// ---- 5. Reviewer-ready packages and the owner's tracker --------------------------------------------------------
const MIN = { Critical: 40, "High (sacramental or obligation)": 25, High: 25, Medium: 12, Low: 6 };
const minutes = (r) => (r.pkg === 11 ? 90 : MIN[r.severity]);
mkdirSync(`${R}/docs/review/packages`, { recursive: true });
const trackerRows = [];
for (const p of PKGDEFS) {
  const its = rows.filter((r) => p.pkgs.includes(r.pkg));
  const total = its.reduce((s, r) => s + minutes(r), 0);
  const hours = p.effort ?? `${Math.max(1, Math.round((total * 0.75) / 60))}–${Math.max(2, Math.round((total * 1.5) / 60))} hours`;
  const sev = Object.entries(its.reduce((m, r) => ((m[r.severity] = (m[r.severity] ?? 0) + 1), m), {})).map(([k, v]) => `${k} ${v}`).join("; ");
  const beta = its.filter((r) => r.beta === "Yes").length;
  const doc = `# ${p.title}

**Package for:** ${p.reviewers}
**Priority:** ${p.priority}. **Items:** ${its.length} (${sev}); ${beta} block a private beta. **Estimated time:** ${hours} (planning estimate only).
**Status:** not started. This package is a request for review; it is not a review.\n**Content version:** the owner names the commit or date when sending this package; review that version (see \`docs/review/feedback-process.md\`).

## About Catholic Companion

${ABOUT}

## Purpose of this review

${p.purpose}

${VIEW}

${p.detail ? `## Background for this package\n\n${p.detail}\n` : ""}
## Items to review (most severe first)

| ID | Severity | Beta / public | What and where | Content to review | Question for you |
|---|---|---|---|---|---|
${its.map((r) => `| ${r.id} | ${r.severity} | ${esc(r.beta)} / ${r.public} | ${esc(r.subject)}${r.source ? ` (\`${r.source}\`)` : ""} | ${esc(r.content)} | ${esc(r.uncertainty)} |`).join("\n")}

**Common questions for every item:** Is anything stated as Church teaching that is only opinion? Is anything inaccurate, unfair, or likely to mislead someone in distress? What exact correction do you recommend?

## Authoritative references

${p.references}

## Known limitations

${p.limitations}

${RECORD}

## If these items stay unresolved

${p.consequence}

*Generated from \`docs/review/register.md\` by \`scripts/review/build-register.mjs\`; item wording comes from \`docs/review-packages.md\`.*
`;
  writeFileSync(`${R}/docs/review/packages/${p.file}`, doc);
  trackerRows.push({ p, n: its.length, beta, hours });
}
const trackerPath = `${R}/docs/review/tracker.md`;
if (!existsSync(trackerPath)) {
  writeFileSync(trackerPath, `# Review tracker (owner)

Created once by \`npm run review:register\` and then **edited by hand**; regenerating never overwrites it. Assign reviewers only after you have spoken with them. Record outcomes item by item in \`docs/review-packages.md\` (and \`docs/review-checklist.md\`); this sheet is the overview.

**Status values:** Not started · Materials sent · In review · Corrections in progress · Re-review · Closed (with written outcome). **Disposition:** Approved · Approved with corrections · Not approved (restrict or remove) · Deferred.

| Reviewer type | Package (materials) | Priority | Items (beta-blocking) | Estimated effort | Materials ready | Reviewer assigned | Review status | Corrections required | Follow-up required | Final disposition |
|---|---|---|---|---|---|---|---|---|---|---|
${trackerRows.map(({ p, n, beta, hours }) => `| ${p.role} | [${p.title}](packages/${p.file}) | ${p.priority.split(" (")[0]} | ${n} (${beta}) | ${hours} | Yes (F4A) | — | Not started | — | — | — |`).join("\n")}
| Owner (release operations) | [Release blockers](register.md#release-blockers-docsrelease-readinessmd) | High | P0-4, P0-6, P0-7, P0-10, P1-1 to P1-3, P1-6 | — | Yes | Owner | Not started | — | — | — |
`);
}
console.log(`Packages: ${PKGDEFS.length} written to docs/review/packages/`);
