// Quoting a quotation (2026-12-16). An objection is shown in quotation marks; when its own words already quote
// someone ("This is my body"), those inner marks become single ones, so the text never ends with doubled marks (”").

/** The text in double quotation marks, with any double quotation marks inside it made single. */
export function quoted(text: string) {
  const inner = text
    .replace(/“/g, "‘")
    .replace(/”/g, "’")
    .replace(/(^|[\s(—–-])"/g, "$1‘")
    .replace(/"/g, "’");
  return `“${inner}”`;
}
