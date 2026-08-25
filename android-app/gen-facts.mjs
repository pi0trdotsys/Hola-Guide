// Generuje www/facts.js z spain-ciekawostki.md (ciekawostki o Hiszpanii i Hiszpanach).
import { readFileSync, writeFileSync } from "fs";

const src = readFileSync("./spain-ciekawostki.md", "utf8");
const lines = src.split("\n");

function unquote(s) {
  s = String(s == null ? "" : s).trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    s = s.slice(1, -1);
  }
  return s.trim();
}

function valOf(rest) {
  let v = String(rest).trim();
  v = v.replace(/\s*#.*$/, "");
  if (v.endsWith(",")) v = v.slice(0, -1).trim();
  return unquote(v);
}

// ---------- front matter (tytuł + kategorie) ----------
let inFront = false;
let frontDone = false;
const categories = [];
let curCat = null;
let title = "Ciekawostki o Hiszpanii i Hiszpanach";

for (const raw of lines) {
  const t = raw.trim();
  if (t === "---") {
    if (!inFront) {
      inFront = true;
      continue;
    }
    if (inFront && !frontDone) {
      frontDone = true;
      break;
    }
  }
  if (!inFront || frontDone) continue;

  const mTitle = raw.match(/^title:\s*(.+?)\s*$/);
  if (mTitle) {
    title = valOf(mTitle[1]);
    continue;
  }
  const mId = raw.match(/^\s*-\s*id:\s*(.+?)\s*$/);
  if (mId) {
    if (curCat) categories.push(curCat);
    curCat = { id: mId[1].trim(), label: "", icon: "" };
    continue;
  }
  if (curCat) {
    const mLabel = raw.match(/^\s*label:\s*(.+?)\s*$/);
    const mIcon = raw.match(/^\s*icon:\s*(.+?)\s*$/);
    if (mLabel) curCat.label = valOf(mLabel[1]);
    else if (mIcon) curCat.icon = valOf(mIcon[1]);
  }
}
if (curCat) categories.push(curCat);

// ---------- fakty (bloki yaml) ----------
const facts = [];
let inYaml = false;
let curFact = null;

for (const raw of lines) {
  const t = raw.trim();
  if (/^```\s*yaml\s*$/i.test(t)) {
    inYaml = true;
    continue;
  }
  if (inYaml && /^```/.test(t)) {
    inYaml = false;
    if (curFact) {
      facts.push(curFact);
      curFact = null;
    }
    continue;
  }
  if (!inYaml) continue;

  const mId = raw.match(/^\s*-\s*id:\s*(.+?)\s*$/);
  if (mId) {
    if (curFact) facts.push(curFact);
    curFact = { id: mId[1].trim(), category: "", title: "", text: "" };
    continue;
  }
  if (curFact) {
    const mCat = raw.match(/^\s*category:\s*(.+?)\s*$/);
    const mTitle = raw.match(/^\s*title:\s*(.+?)\s*$/);
    const mText = raw.match(/^\s*text:\s*(.+?)\s*$/);
    if (mCat) curFact.category = valOf(mCat[1]);
    else if (mTitle) curFact.title = valOf(mTitle[1]);
    else if (mText) curFact.text = valOf(mText[1]);
  }
}
if (curFact) facts.push(curFact);

const out =
  "// Wygenerowano z spain-ciekawostki.md za pomocą gen-facts.mjs.\n" +
  "window.__FACTS__ = " +
  JSON.stringify({ title, categories, facts }, null, 2) +
  ";\n";

writeFileSync("./www/facts.js", out, "utf8");
console.log("OK: www/facts.js —", facts.length, "faktów,", categories.length, "kategorii");
