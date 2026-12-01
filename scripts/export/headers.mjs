// Parses a Cloudflare Pages _headers file and applies it the way Pages documents: every matching rule adds its
// headers in file order, repeated headers are joined with ", ", and "! Name" detaches what earlier rules added.
// Patterns: one "*" splat and ":name" placeholders. Used by serve.mjs and verify.mjs; not shipped.

export function parseHeaders(text) {
  const rules = [];
  for (const raw of text.split("\n")) {
    if (!raw.trim() || raw.trim().startsWith("#")) continue;
    if (!/^\s/.test(raw)) { rules.push({ pattern: raw.trim(), ops: [] }); continue; }
    const line = raw.trim();
    const rule = rules.at(-1);
    if (!rule) throw new Error(`header line before any path: ${line}`);
    if (line.startsWith("!")) rule.ops.push({ detach: line.slice(1).trim().toLowerCase() });
    else { const i = line.indexOf(":"); rule.ops.push({ name: line.slice(0, i).trim(), value: line.slice(i + 1).trim() }); }
  }
  return rules;
}

export function matcher(pattern) {
  const re = pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/:[A-Za-z]\w*/g, "[^/]+");
  return new RegExp(`^${re}$`);
}

export function headersFor(rules, path) {
  const out = new Map(); // lower-case name -> [display name, value]
  for (const r of rules) {
    if (!matcher(r.pattern).test(path)) continue;
    for (const op of r.ops) {
      if (op.detach) { out.delete(op.detach); continue; }
      const k = op.name.toLowerCase();
      out.set(k, out.has(k) ? [op.name, `${out.get(k)[1]}, ${op.value}`] : [op.name, op.value]);
    }
  }
  return Object.fromEntries([...out.values()]);
}
