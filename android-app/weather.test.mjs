// Prognoza dnia pochodzi z miasta, w którym się wtedy jest. Uruchomienie: node --test weather.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const read = (file) => readFileSync(new URL(`./www/${file}`, import.meta.url), "utf8");
const app = read("app.js");
/** Kawałek app.js od [from] do najbliższego [to]: cały plik potrzebuje przeglądarki. */
const part = (from, to) =>
  app.slice(app.indexOf(from), app.indexOf(to, app.indexOf(from)) + to.length);

for (const slowest of ["malaga", "tolox", "estepona"]) {
  test(`każdy dzień ma pogodę swojego miasta, gdy ostatnia odpowiada ${slowest}`, async () => {
    const page = {};
    vm.createContext(page);
    page.window = page;
    vm.runInContext(read("data.js"), page);
    vm.runInContext(
      `const TRIP = window.__TRIP__; let WX_BY_DATE = {}; const LS = {}; const saveJSON = () => {}; const todayStr = () => "";` +
        part("const CITIES_COORDS", "\n};") +
        part("const WMO", "\n};") +
        part("async function refreshWeather", "\n}"),
      page,
    );
    const cities = JSON.parse(vm.runInContext("JSON.stringify(TRIP.cities)", page));
    const coords = JSON.parse(vm.runInContext("JSON.stringify(CITIES_COORDS)", page));
    const time = Array.from({ length: 16 }, (_, i) => `2026-09-${15 + i}`);
    // Każde miasto ma inną temperaturę: 10, 20 i 30 stopni.
    page.fetch = async (url) => {
      const i = cities.findIndex((c) => url.includes(`latitude=${coords[c.id].lat}&`));
      await new Promise((done) => setTimeout(done, cities[i].id === slowest ? 20 : 0));
      const all = (value) => time.map(() => value);
      return {
        json: async () => ({
          daily: {
            time,
            weather_code: all(0),
            temperature_2m_max: all(10 * (i + 1)),
            temperature_2m_min: all(0),
          },
        }),
      };
    };
    await vm.runInContext("refreshWeather()", page);
    const shown = JSON.parse(vm.runInContext("JSON.stringify(WX_BY_DATE)", page));
    const days = cities.flatMap((c, i) => c.days.map((d) => [d.date, 10 * (i + 1)]));
    assert.deepEqual(
      days.map(([date]) => [date, shown[date]?.tmax]),
      days,
    );
  });
}
