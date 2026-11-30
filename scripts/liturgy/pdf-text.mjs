// Minimal, dependency-free PDF text extraction, written for the USCCB annual liturgical calendar PDFs only
// (FlateDecode content streams, object streams, Type0/TrueType fonts with ToUnicode maps). It returns each page's
// text in content-stream order. It is not a general PDF reader: anything it cannot decode is reported, never guessed.
// Used by scripts/liturgy/transcribe.mjs. The PDFs and their text are copyrighted and are never written to the repo.
import { inflateSync } from "node:zlib";

const latin1 = (b) => Buffer.from(b).toString("latin1");

function streamOf(body) {
  const i = body.indexOf("stream");
  if (i < 0) return null;
  let j = i + 6;
  if (body[j] === 0x0d && body[j + 1] === 0x0a) j += 2;
  else if (body[j] === 0x0a || body[j] === 0x0d) j += 1;
  const e = body.lastIndexOf("endstream");
  const raw = body.subarray(j, e);
  if (!/\/FlateDecode/.test(latin1(body.subarray(0, i)))) return raw;
  try {
    return inflateSync(raw, { finishFlush: 2 });
  } catch {
    return null;
  }
}

/** @returns {Map<number, Buffer>} every object body, including objects packed in object streams */
function readObjects(pdf) {
  const objs = new Map();
  const text = latin1(pdf);
  const re = /(\d+) 0 obj/g;
  let m;
  const starts = [];
  while ((m = re.exec(text))) starts.push([Number(m[1]), m.index + m[0].length]);
  for (const [n, s] of starts) {
    const e = text.indexOf("endobj", s);
    if (e > 0) objs.set(n, pdf.subarray(s, e));
  }
  for (const body of [...objs.values()]) {
    const head = latin1(body.subarray(0, Math.max(0, body.indexOf("stream"))));
    if (!/\/Type\s*\/ObjStm/.test(head)) continue;
    const first = Number(/\/First (\d+)/.exec(head)[1]);
    const s = streamOf(body);
    if (!s) continue;
    const nums = latin1(s.subarray(0, first)).trim().split(/\s+/).map(Number);
    for (let k = 0; k < nums.length; k += 2) {
      const end = k + 3 < nums.length ? nums[k + 3] : s.length - first;
      if (!objs.has(nums[k])) objs.set(nums[k], s.subarray(first + nums[k + 1], first + end));
    }
  }
  return objs;
}

function parseCMap(s) {
  const map = new Map();
  const t = latin1(s);
  const hex = (h) => Buffer.from(h.length % 2 ? `0${h}` : h, "hex");
  const u16 = (h) => {
    const b = hex(h);
    let out = "";
    for (let i = 0; i + 1 < b.length; i += 2) out += String.fromCharCode((b[i] << 8) | b[i + 1]);
    return out;
  };
  for (const blk of t.matchAll(/beginbfchar([\s\S]*?)endbfchar/g))
    for (const [, a, u] of blk[1].matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g)) map.set(parseInt(a, 16), u16(u));
  for (const blk of t.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
    for (const [, a, b, u] of blk[1].matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g)) {
      const base = parseInt(u, 16);
      for (let k = parseInt(a, 16); k <= parseInt(b, 16); k++) map.set(k, String.fromCharCode(base + k - parseInt(a, 16)));
    }
    // The array form maps each code in the range to its own string: <first> <last> [<u1> <u2> …].
    for (const [, a, list] of blk[1].matchAll(/<([0-9A-Fa-f]+)>\s*<[0-9A-Fa-f]+>\s*\[([^\]]*)\]/g))
      [...list.matchAll(/<([0-9A-Fa-f]+)>/g)].forEach(([, u], i) => map.set(parseInt(a, 16) + i, u16(u)));
  }
  return map;
}

// Literal-string escapes (PDF 32000-1 §7.3.4.2).
function unescapeLiteral(s) {
  const out = [];
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c !== "\\") { out.push(s.charCodeAt(i)); continue; }
    const n = s[++i];
    if (/[0-7]/.test(n)) {
      let o = n;
      while (o.length < 3 && /[0-7]/.test(s[i + 1])) o += s[++i];
      out.push(parseInt(o, 8) & 0xff);
    } else if (n === "n") out.push(10);
    else if (n === "r") out.push(13);
    else if (n === "t") out.push(9);
    else if (n === "b") out.push(8);
    else if (n === "f") out.push(12);
    else if (n === "\r" || n === "\n") { if (n === "\r" && s[i + 1] === "\n") i++; }
    else out.push(s.charCodeAt(i));
  }
  return out;
}

// WinAnsi bytes 0x80–0x9f that matter in these calendars (quotes, dashes); the rest of the range is Latin-1.
const WIN = { 0x91: "‘", 0x92: "’", 0x93: "“", 0x94: "”", 0x96: "–", 0x97: "—", 0x85: "…", 0x95: "•" };

const TOKEN = /\/([\w.+-]+)\s+-?[\d.]+\s+Tf|\[((?:\((?:[^()\\]|\\[\s\S])*\)|<[0-9A-Fa-f\s]*>|[^\]\(<])*)\]\s*TJ|<([0-9A-Fa-f\s]*)>\s*Tj|\(((?:[^()\\]|\\[\s\S])*)\)\s*(?:Tj|'|")|(T\*|-?[\d.]+\s+-?[\d.]+\s+T[dD]|(?:-?[\d.]+\s+){6}Tm)/g;
const PART = /<([0-9A-Fa-f\s]*)>|\(((?:[^()\\]|\\[\s\S])*)\)/g;

/** Extracts the text of every page, in page-tree order. */
export function pdfPages(pdf) {
  const objs = readObjects(pdf);
  const body = (n) => latin1(objs.get(n) ?? Buffer.alloc(0));
  const ref = (b, key) => { const m = new RegExp(`/${key}\\s*(\\d+) 0 R`).exec(b); return m ? Number(m[1]) : null; };
  const cmaps = new Map();
  const fontMap = (fo) => {
    if (!cmaps.has(fo)) {
      const t = ref(body(fo), "ToUnicode");
      const map = t && objs.has(t) ? parseCMap(streamOf(objs.get(t)) ?? Buffer.alloc(0)) : null;
      cmaps.set(fo, map ? { map, two: /\/Subtype\s*\/Type0/.test(body(fo)) } : null);
    }
    return cmaps.get(fo);
  };
  const dictOf = (b, key) => {
    const r = ref(b, key);
    if (r) return body(r);
    const i = b.indexOf(`/${key}`);
    if (i < 0) return "";
    let depth = 0, j = b.indexOf("<<", i), k = j;
    for (; k < b.length; k++) { if (b.startsWith("<<", k)) { depth++; k++; } else if (b.startsWith(">>", k)) { depth--; k++; if (!depth) break; } }
    return b.slice(j, k + 1);
  };
  const pageFonts = (pageBody, inherited) => {
    const res = dictOf(pageBody, "Resources") || inherited;
    const fonts = dictOf(res, "Font");
    return { res, fonts: Object.fromEntries([...fonts.matchAll(/\/([\w.+-]+)\s+(\d+) 0 R/g)].map(([, k, v]) => [k, Number(v)])) };
  };
  const root = ref(latin1(pdf.subarray(pdf.lastIndexOf("trailer") > 0 ? pdf.lastIndexOf("trailer") : 0)), "Root")
    ?? [...objs.keys()].find((n) => /\/Type\s*\/Catalog/.test(body(n)));
  const pages = [];
  const walk = (n, inheritedRes) => {
    const b = body(n);
    if (/\/Type\s*\/Pages/.test(b)) {
      const res = dictOf(b, "Resources") || inheritedRes;
      const kids = /\/Kids\s*\[([^\]]*)\]/.exec(b)[1];
      for (const [, k] of kids.matchAll(/(\d+) 0 R/g)) walk(Number(k), res);
    } else pages.push([n, inheritedRes]);
  };
  const catalogPages = ref(body(root ?? [...objs.keys()].find((n) => /\/Type\s*\/Catalog/.test(body(n)))), "Pages");
  walk(catalogPages, "");
  return pages.map(([n, inh]) => {
    const b = body(n);
    const { fonts } = pageFonts(b, inh);
    let contents = [];
    const one = ref(b, "Contents");
    if (one && !/\/Contents\s*\[/.test(b)) contents = [one];
    else { const arr = /\/Contents\s*\[([^\]]*)\]/.exec(b); if (arr) contents = [...arr[1].matchAll(/(\d+) 0 R/g)].map((x) => Number(x[1])); }
    let map = null, two = false;
    const out = [];
    const decode = (hex, lit) => {
      if (hex != null) {
        const h = hex.replace(/\s+/g, "");
        const bytes = Buffer.from(h.length % 2 ? `${h}0` : h, "hex");
        if (!map) return [...bytes].map((c) => WIN[c] ?? String.fromCharCode(c)).join("");
        let s = "";
        if (two) for (let i = 0; i + 1 < bytes.length; i += 2) s += map.get((bytes[i] << 8) | bytes[i + 1]) ?? "";
        else for (const c of bytes) s += map.get(c) ?? String.fromCharCode(c);
        return s;
      }
      const codes = unescapeLiteral(lit);
      if (map) return codes.map((c) => map.get(c) ?? String.fromCharCode(c)).join("");
      return codes.map((c) => WIN[c] ?? String.fromCharCode(c)).join("");
    };
    for (const c of contents) {
      const s = streamOf(objs.get(c) ?? Buffer.alloc(0));
      if (!s) continue;
      for (const m of latin1(s).matchAll(TOKEN)) {
        if (m[1]) { const f = fonts[m[1]] ? fontMap(fonts[m[1]]) : null; map = f?.map ?? null; two = f?.two ?? false; }
        else if (m[2] != null) {
          let piece = "";
          for (const p of m[2].matchAll(PART)) piece += decode(p[1] ?? null, p[2] ?? "");
          out.push(piece);
        } else if (m[3] != null) out.push(decode(m[3], ""));
        else if (m[4] != null) out.push(decode(null, m[4]));
        else if (m[5]) out.push(" ");
      }
    }
    return out.join(" ").replace(/\s+/g, " ").trim();
  });
}
