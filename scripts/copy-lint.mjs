#!/usr/bin/env node
// Copy linter for baodium.com.
// Scans user-visible text in content/ and in JSX text nodes / string props under src/.
// Fails (exit 1) on banned patterns from fix-pass writing standards (§1.2 / F11).
//
// Usage:  node scripts/copy-lint.mjs            (lint everything)
//         node scripts/copy-lint.mjs path ...   (lint given files)
// Add to package.json:  "copy:lint": "node scripts/copy-lint.mjs"

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname, relative } from "node:path";

const ROOTS = [
  "content",
  "src/app",
  "src/components",
  "src/lib",
  "src/data",
];
const EXT = new Set([".ts", ".tsx", ".md", ".mdx", ".json"]);
const IGNORE_DIRS = new Set([
  "node_modules",
  ".next",
  "dist",
  "__tests__",
  "tests",
  "generated",
]);
/** Path patterns that are redirects/routes, not prose. */
const IGNORE_FILES = [
  /(?:^|\/)redirects\.ts$/,
  /(?:^|\/)middleware\.ts$/,
];

/** JSON keys that hold code or machine ids, not prose. */
const CODEISH_KEYS = new Set([
  "starter",
  "solution",
  "solutions",
  "signature",
  "entrypoint",
  "expected",
  "code",
  "source",
  "id",
  "slug",
  "href",
  "path",
  "from",
  "to",
  "destination",
  "src",
  "alt", // checked separately when long; keep scanning alt if needed
]);

/** @type {{ id: string, re: RegExp, why: string }[]} */
const RULES = [
  { id: "verify", re: /\[verify/i, why: "Unresolved [verify] placeholder. Ask the owner." },
  { id: "triad-staccato", re: /\b([A-Z][a-z]+)\.\s+([A-Z][a-z]+)\.\s+([A-Z][a-z]+)\./, why: "Staccato triad (\"Engineer. Philanthropist. Author.\")." },
  { id: "not-x-but-y", re: /\bnot (just|only|merely) [^.]{1,40}\bbut\b/i, why: "\"Not just X but Y\" template." },
  { id: "x-not-y", re: /,\s+not\s+[a-z][^.]{0,40}\.$/im, why: "Trailing \", not Y.\" antithesis. State the measured relationship instead." },
  { id: "anthro", re: /\b(runs? dry|lets? (a |the )?requests? through|lives in|decides the outcome|the line that moves|wants to|refuses to)\b/i, why: "Anthropomorphic or metaphorical description of a system. Name the mechanism." },
  { id: "vague", re: /\b(journey|experiences?|unlock|empower|leverage|seamless(ly)?|robust|cutting[- ]edge|deep dive|walks? you through|evidence checkpoints?)\b/i, why: "Vague or marketing word. Say what happens, with a number if possible." },
  // Bang only when it ends a sentence or stands alone — not TypeScript non-null `value!`.
  { id: "exclaim", re: /!(?=\s|$)|!\s*[A-Z]/, why: "Exclamation mark." },
  { id: "ellipsis", re: /(\.\.\.|…)/, why: "Ellipsis." },
  { id: "deco-glyph", re: /[✦✨★✓✔→←↗]/, why: "Decorative glyph in copy. Use an icon component." },
];

function isCodeish(text) {
  if (
    /[;{}()=<>]|=>|\bfunction\b|\bconst\b|\breturn\b|\bimport\b|\bNumber\.|\bArray\.|&&|\|\|/.test(
      text,
    )
  ) {
    return true;
  }
  if (/^[\w./@:${}*-]+$/.test(text)) return true;
  if (/\/(labs|system-design|sre-labs)\//.test(text) && text.length < 80) return true;
  if (/^\s*\.\.\./.test(text) || /\{\s*\.\.\./.test(text) || /\.\.\.\w/.test(text)) return true;
  if (/\w!\s*$/.test(text) && !/[.!?]\s+\w/.test(text)) return true; // TS non-null
  return false;
}

function extractFromJson(src) {
  const out = [];
  /** Walk parsed JSON and collect string leaves with approximate line via search. */
  let data;
  try {
    data = JSON.parse(src);
  } catch {
    return out;
  }
  const lines = src.split("\n");
  function lineOf(value) {
    const needle = JSON.stringify(value).slice(0, 40);
    const idx = lines.findIndex((l) => l.includes(value.slice(0, 24)) || (needle.length > 8 && l.includes(needle.slice(1, 20))));
    return idx >= 0 ? idx + 1 : 1;
  }
  function walk(node, key) {
    if (typeof node === "string") {
      if (key && CODEISH_KEYS.has(key)) return;
      if (node.length < 12) return;
      if (isCodeish(node)) return;
      if (key === "starter" || key === "solution") return;
      out.push({ text: node, line: lineOf(node) });
      return;
    }
    if (Array.isArray(node)) {
      for (const item of node) walk(item, key);
      return;
    }
    if (node && typeof node === "object") {
      for (const [k, v] of Object.entries(node)) walk(v, k);
    }
  }
  walk(data, null);
  return out;
}

// Strings to check: markdown text, string literals and JSX text.
function extractStrings(src, ext) {
  if (ext === ".md" || ext === ".mdx") {
    return src
      .split("\n")
      .map((t, i) => ({ text: t.replace(/`[^`]*`/g, ""), line: i + 1 }))
      .filter(({ text }) => !/^\s*(```|import |export )/.test(text));
  }
  if (ext === ".json") return extractFromJson(src);

  const out = [];
  const lines = src.split("\n");
  const strRe = /(["'`])((?:\\.|(?!\1).){12,}?)\1/g;
  const jsxRe = />([^<>{}\n]{12,})</g;
  lines.forEach((l, i) => {
    if (/^\s*(import|export \* from|\/\/|\*|from:|to:|destination:)/.test(l)) return;
    if (/\b(starter|solution|signature|entrypoint)\s*[:=]/.test(l)) return;
    for (const m of l.matchAll(strRe)) {
      const s = m[2];
      if (/^[\w./@:-]+$/.test(s)) continue;
      if (/\b(className|class)=/.test(l) && /^[\w\s:/\-[\]#().%]+$/.test(s)) continue;
      if (isCodeish(s)) continue;
      // Skip JS spread / rest ellipsis inside template or object code.
      if (/\.\.\./.test(s) && /[{}=()]/.test(l)) continue;
      out.push({ text: s, line: i + 1 });
    }
    for (const m of l.matchAll(jsxRe)) {
      const t = m[1].trim();
      if (!isCodeish(t)) out.push({ text: t, line: i + 1 });
    }
  });
  return out;
}

function shortCouplet(text) {
  const sentences = text.split(/(?<=[.])\s+/).map((s) => s.trim()).filter(Boolean);
  for (let i = 1; i < sentences.length; i++) {
    const aWords = sentences[i - 1].split(/\s+/);
    const bWords = sentences[i].split(/\s+/);
    const a = aWords.length;
    const b = bWords.length;
    if (a <= 7 && b <= 7 && a >= 3 && b >= 3) {
      const pair = `${sentences[i - 1]} ${sentences[i]}`;
      // Skip measured / templated lines (not rhetorical couplets).
      if (/\d|[%$]|\{[a-z]/i.test(pair)) continue;
      return pair;
    }
  }
  return null;
}

function sameOpeners(text) {
  const sentences = text
    .split(/(?<=[.?])\s+/)
    .map((s) => s.trim().split(/\s+/)[0]?.toLowerCase())
    .filter(Boolean);
  for (let i = 2; i < sentences.length; i++) {
    if (sentences[i] === sentences[i - 1] && sentences[i] === sentences[i - 2]) return sentences[i];
  }
  return null;
}

function walk(dir, acc = []) {
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return acc;
  }
  for (const e of entries) {
    if (IGNORE_DIRS.has(e)) continue;
    const p = join(dir, e);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, acc);
    else if (EXT.has(extname(p)) && !/\.(test|spec|stories)\./.test(p)) {
      if (IGNORE_FILES.some((re) => re.test(p))) continue;
      acc.push(p);
    }
  }
  return acc;
}

const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ROOTS.flatMap((r) => walk(r));
let problems = 0;
const seen = new Set();

function report(f, line, id, why, sample) {
  const key = `${relative(process.cwd(), f)}|${id}|${sample}`;
  if (seen.has(key)) return;
  seen.add(key);
  problems++;
  console.log(
    `${relative(process.cwd(), f)}:${line}  [${id}]  ${why}\n    "${sample.slice(0, 140)}"`,
  );
}

for (const f of files) {
  const ext = extname(f);
  const src = readFileSync(f, "utf8");
  for (const { text, line } of extractStrings(src, ext)) {
    for (const r of RULES) {
      if (r.id === "ellipsis" && /\.\.\./.test(text) && isCodeish(text)) continue;
      if (r.id === "vague" && /\/experience\//.test(text)) continue;
      // Book chapter titles may use "Experience" as a proper noun in the manuscript TOC.
      if (r.id === "vague" && /Production Experience/.test(text)) continue;
      if (r.re.test(text)) {
        report(f, line, r.id, r.why, text);
      }
    }
    const cp = shortCouplet(text);
    if (cp) {
      report(
        f,
        line,
        "short-couplet",
        "Two short sentences set against each other. Merge them and state the measured relationship.",
        cp,
      );
    }
    const rep = sameOpeners(text);
    if (rep) {
      report(
        f,
        line,
        "same-openers",
        `Three sentences in a row start with "${rep}".`,
        text,
      );
    }
  }
}

if (problems) {
  console.log(`\ncopy-lint: ${problems} problem(s). Rules: fix-pass §1.2 / F11`);
  process.exit(1);
}
console.log("copy-lint: clean");
