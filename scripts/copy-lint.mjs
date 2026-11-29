#!/usr/bin/env node
// Copy linter for baodium.com.
// Scans user-visible text in content/ and in JSX text nodes / string props under src/.
// Fails (exit 1) on banned patterns from .cursor/rules/10-writing.mdc.
//
// Usage:  node scripts/copy-lint.mjs            (lint everything)
//         node scripts/copy-lint.mjs path ...   (lint given files)
// Add to package.json:  "copy:lint": "node scripts/copy-lint.mjs"

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname, relative } from "node:path";

const ROOTS = ["content", "src/app", "src/components"];
const EXT = new Set([".ts", ".tsx", ".md", ".mdx", ".json"]);
const IGNORE_DIRS = new Set(["node_modules", ".next", "dist", "__tests__", "tests"]);

/** @type {{ id: string, re: RegExp, why: string }[]} */
const RULES = [
  { id: "verify", re: /\[verify/i, why: "Unresolved [verify] placeholder. Ask the owner." },
  { id: "triad-staccato", re: /\b([A-Z][a-z]+)\.\s+([A-Z][a-z]+)\.\s+([A-Z][a-z]+)\./, why: "Staccato triad (\"Engineer. Philanthropist. Author.\")." },
  { id: "not-x-but-y", re: /\bnot (just|only|merely) [^.]{1,40}\b(but|it'?s)\b/i, why: "\"Not just X but Y\" template." },
  { id: "its-not-x", re: /\bit'?s not (about )?[^.]{1,40}[,;—-]\s*it'?s\b/i, why: "\"It's not X, it's Y\" template." },
  { id: "x-not-y", re: /,\s+not\s+[a-z][^.]{0,40}\.$/im, why: "Trailing \", not Y.\" antithesis. State the measured relationship instead." },
  { id: "less-more", re: /\bless [a-z]+, more [a-z]+\b/i, why: "\"Less X, more Y\" template." },
  { id: "anthro", re: /\b(runs? dry|lets? (a |the )?requests? through|lives in|decides the outcome|the line that moves|wants to|refuses to|trusts?|knows|chokes?|fights?)\b/i, why: "Anthropomorphic or metaphorical description of a system. Name the mechanism." },
  { id: "vague", re: /\b(operate the failures?|walks? you through|points to|evidence checkpoints?|experiences?|journey|unlock|empower|leverage|seamless(ly)?|robust|cutting[- ]edge|world[- ]class|delve|elevate|supercharge|game[- ]changer|deep dive|next[- ]level)\b/i, why: "Vague or marketing word. Say what happens, with a number if possible." },
  { id: "real-intensifier", re: /\b(a|the) real (lab|product|world|service|stack)\b/i, why: "\"Real\" used as an intensifier." },
  { id: "filler", re: /\b(in today'?s world|when it comes to|it'?s worth noting|here'?s the thing|at the end of the day|in summary|ready to [a-z]+\?|let'?s)\b/i, why: "Filler phrase." },
  { id: "cta", re: /^(learn more|get started|explore|dive in|discover)$/i, why: "Generic call to action. Say what the button does." },
  { id: "templated-title", re: /^(whether|which) /i, why: "Task title starting with Whether/Which. Use an imperative." },
  { id: "exclaim", re: /!(?=\s|$|["'])/, why: "Exclamation mark." },
  { id: "ellipsis", re: /(\.\.\.|…)/, why: "Ellipsis." },
  { id: "deco-glyph", re: /[✦✨★☆✓✔→←↗]/, why: "Decorative glyph in copy. Use an icon component." },
  { id: "emdash-pair", re: /—[^—\n]{1,80}—/, why: "Em-dash pair used as parentheses." },
];

// Strings to check: markdown text, string literals and JSX text.
function extractStrings(src, ext) {
  if (ext === ".md" || ext === ".mdx") {
    return src.split("\n").map((t, i) => ({ text: t.replace(/`[^`]*`/g, ""), line: i + 1 }))
      .filter(({ text }) => !/^\s*(```|import |export )/.test(text));
  }
  const out = [];
  const lines = src.split("\n");
  const strRe = /(["'`])((?:\\.|(?!\1).){12,}?)\1/g;      // string literals ≥ 12 chars
  const jsxRe = />([^<>{}\n]{12,})</g;                       // JSX text nodes ≥ 12 chars
  lines.forEach((l, i) => {
    if (/^\s*(import|export \* from|\/\/|\*)/.test(l)) return;
    for (const m of l.matchAll(strRe)) {
      const s = m[2];
      if (/^[\w./@:-]+$/.test(s)) continue;                 // paths, ids, class names
      if (/\b(className|class)=/.test(l) && /^[\w\s:/\-[\]#().%]+$/.test(s)) continue; // Tailwind classes
      out.push({ text: s, line: i + 1 });
    }
    for (const m of l.matchAll(jsxRe)) out.push({ text: m[1].trim(), line: i + 1 });
  });
  return out;
}

function shortCouplet(text) {
  const sentences = text.split(/(?<=[.])\s+/).map((s) => s.trim()).filter(Boolean);
  for (let i = 1; i < sentences.length; i++) {
    const a = sentences[i - 1].split(/\s+/).length, b = sentences[i].split(/\s+/).length;
    if (a <= 7 && b <= 7 && a >= 3 && b >= 3) return `${sentences[i - 1]} ${sentences[i]}`;
  }
  return null;
}

function sameOpeners(text) {
  const sentences = text.split(/(?<=[.?])\s+/).map((s) => s.trim().split(/\s+/)[0]?.toLowerCase()).filter(Boolean);
  for (let i = 2; i < sentences.length; i++) {
    if (sentences[i] === sentences[i - 1] && sentences[i] === sentences[i - 2]) return sentences[i];
  }
  return null;
}

function walk(dir, acc = []) {
  let entries;
  try { entries = readdirSync(dir); } catch { return acc; }
  for (const e of entries) {
    if (IGNORE_DIRS.has(e)) continue;
    const p = join(dir, e);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, acc);
    else if (EXT.has(extname(p)) && !/\.(test|spec|stories)\./.test(p)) acc.push(p);
  }
  return acc;
}

const files = process.argv.slice(2).length ? process.argv.slice(2) : ROOTS.flatMap((r) => walk(r));
let problems = 0;

for (const f of files) {
  const ext = extname(f);
  const src = readFileSync(f, "utf8");
  for (const { text, line } of extractStrings(src, ext)) {
    for (const r of RULES) {
      if (r.re.test(text)) {
        problems++;
        console.log(`${relative(process.cwd(), f)}:${line}  [${r.id}]  ${r.why}\n    "${text.slice(0, 140)}"`);
      }
    }
    const cp = shortCouplet(text);
    if (cp) {
      problems++;
      console.log(`${relative(process.cwd(), f)}:${line}  [short-couplet]  Two short sentences set against each other. Merge them and state the measured relationship.\n    "${cp.slice(0, 140)}"`);
    }
    const rep = sameOpeners(text);
    if (rep) {
      problems++;
      console.log(`${relative(process.cwd(), f)}:${line}  [same-openers]  Three sentences in a row start with "${rep}".\n    "${text.slice(0, 140)}"`);
    }
  }
}

if (problems) {
  console.log(`\ncopy-lint: ${problems} problem(s). Rules: .cursor/rules/10-writing.mdc`);
  process.exit(1);
}
console.log("copy-lint: clean");
