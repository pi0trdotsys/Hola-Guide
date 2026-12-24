// Każdy tekst przewodnika musi mieć angielski odpowiednik w www/en.js. Uruchomienie: node --test i18n.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const read = (file) => readFileSync(new URL(`./www/${file}`, import.meta.url), "utf8");
const page = {};
vm.createContext(page);
page.window = page;
for (const file of ["data.js", "phrases.js", "facts.js", "en.js"])
  vm.runInContext(read(file), page);
// Kopia przez JSON, bo obiekty z vm mają inne prototypy niż w teście.
const [TRIP, PHRASES, FACTS, EN] = JSON.parse(
  JSON.stringify([page.__TRIP__, page.__PHRASES__, page.__FACTS__, page.__EN__]),
);
const english = { ...EN.trip, ...EN.ui };
const app = read("app.js");
const html = read("index.html");

/** Nazwy własne i słowa, które w obu językach wyglądają tak samo. */
const SAME = new Set([
  "Malaga → Tolox → Estepona",
  "Transport",
  "Trekking",
  "El Pimpi",
  "Mercado Atarazanas",
  "Mercado Central de Atarazanas",
  "Alcazaba",
  "Teatro Romano",
  "Muelle Uno",
  "Restaurante José Carlos García",
  "La Cosmopolita",
  "Café con Libros",
  "Castle Tower",
  "Bar Restaurante El Mirador",
  "Bar La Plaza",
  "Balneario de Tolox",
  "Restaurante Balneario de Tolox",
  "Sierra de las Nieves",
  "El Gastrónomo",
  "La Escollera",
  "Mural Route",
  "Selwo Aventura",
  "Puerto Deportivo (Castillo de San Luis)",
  "Chiringuito La Rada",
  "Café del Mar",
  "Restaurante Mesón El Rosario",
  "Malaga",
  "Tolox",
  "Estepona",
  "Malaga Airport",
  "v ≈ b",
  "Guardia Civil",
  "Start",
  "Info",
  "Polski",
]);

const missing = (texts) => [...new Set(texts)].filter((x) => x && !english[x] && !SAME.has(x));

const collect = (node, skip, out = []) => {
  if (typeof node === "string") out.push(node);
  else if (node && typeof node === "object")
    for (const [key, value] of Object.entries(node))
      if (!skip.includes(key)) collect(value, skip, out);
  return out;
};

test("dane wyjazdu i rozmówki mają angielskie teksty", () => {
  // Klucze, daty i liczby nie są tekstem, a pole title wyjazdu nie jest pokazywane.
  const skip = ["key", "id", "group", "cityId", "date", "price", "distance", "time"];
  const texts = [
    ...Object.keys(TRIP.general),
    ...collect({ ...TRIP, title: "" }, skip),
    ...collect(PHRASES, ["id", "es", "tel", "value"]),
  ];
  assert.ok(texts.length > 300);
  assert.deepEqual(missing(texts), []);
});

test("fakty mają angielskie teksty i nie ma tłumaczeń usuniętych faktów", () => {
  const ids = FACTS.facts.map((f) => f.id);
  assert.deepEqual(Object.keys(EN.facts).sort(), [...ids].sort());
  for (const id of ids) assert.ok(EN.facts[id].title && EN.facts[id].text, id);
  assert.deepEqual(missing(FACTS.categories.map((c) => c.label)), []);
});

test("teksty z app.js i index.html mają angielskie odpowiedniki", () => {
  const used = [
    ...[...app.matchAll(/\bt\(\s*"([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/data-t(?:-label)?="([^"]+)"/g)].map((m) => m[1]),
  ];
  assert.ok(used.length > 50);
  assert.deepEqual(missing(used), []);
});

test("w app.js i index.html nie ma polskiego tekstu bez tłumaczenia", () => {
  const code = app
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    // Aliasy pinezek są szukane w danych i nie trafiają na ekran.
    .replace(/const PIN_ALIASES = \{[\s\S]*?\n\};/, "");
  const literals = [...code.matchAll(/"([^"\n]*[ąćęłńśźż][^"\n]*)"/gi)].map((m) => m[1]);
  assert.ok(literals.length > 50);
  assert.deepEqual(missing(literals), []);
  const templates = code.replace(/\bt\(\s*"[^"\n]*"/g, "t(").replace(/"[^"\n]*"/g, '""');
  assert.deepEqual(templates.match(/[^\s<>]*[ąćęłńśźż][^<>\n]*/gi) ?? [], []);
  const plain = html
    .split(/<\w+[^>]*data-t="[^"]*"[^>]*>[^<]*<\/\w+>/)
    .join("")
    .replace(/"[^"]*"/g, "");
  assert.doesNotMatch(plain, /[ąćęłńśźż]/i);
});

test("tłumaczenie zachowuje miejsca na wartości i nie ma polskich liter", () => {
  const slots = (s) => (s.match(/\{\w+\}/g) ?? []).sort();
  for (const [pl, en] of Object.entries(english)) {
    assert.deepEqual(slots(en), slots(pl), pl);
    assert.doesNotMatch(en, /[ąćęłńśźż]/i, pl);
  }
  for (const f of Object.values(EN.facts)) assert.doesNotMatch(f.title + f.text, /[ąćęłńśźż]/i);
});
