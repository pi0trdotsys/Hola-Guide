# Hola Guide — aplikacja Android

Aplikacja jest samodzielnym projektem Capacitor (webview offline). Jedyną bazą danych wyjazdu jest plik **`trip.md`** (Markdown), a ciekawostki o Hiszpanii są w **`spain-ciekawostki.md`**.

## Pliki źródłowe

| Plik | Rola |
|------|------|
| `trip.md` | źródło danych (Markdown) — edytuj tutaj treść przewodnika |
| `spain-ciekawostki.md` | źródło ciekawostek (zakładka „Więcej”) |
| `www/parser.mjs` | parser Markdown → dane |
| `www/index.html`, `www/styles.css`, `www/app.js` | interfejs aplikacji |
| `gen-data.mjs` | generuje `www/data.js` z `trip.md` |
| `gen-facts.mjs` | generuje `www/facts.js` z `spain-ciekawostki.md` |
| `gen-icons.py`, `gen-splash.py` | generują ikony i splash (wachlarz w barwach Hiszpanii) |
| `android/` | natywny projekt Android (Capacitor) |

Interfejs ma przewiększoną czcionkę oraz przyciski **A− / A+** (górna belka) do zmiany rozmiaru.
Zaznaczanie checklist zapisuje się lokalnie na urządzeniu (localStorage).

## Jak przebudować APK

```bash
cd android-app
npm install                       # tylko za pierwszym razem
node gen-data.mjs                 # wygeneruj dane z trip.md
node gen-facts.mjs                # wygeneruj ciekawostki
python3 gen-icons.py              # ikony
python3 gen-splash.py             # splash
npx cap sync android             # skopiuj www do projektu Android
cd android
./gradlew assembleRelease        # zbuduj podpisaną wersję release
```

Wynik: `android/app/build/outputs/apk/release/app-release.apk`
(skopiuj go jako `Hola-Guide.apk` w katalogu `android-app/`).

## Podpisywanie

Klucz (`android/release.keystore`) i hasła nie trafiają do repozytorium. Gradle czyta je
z pliku `android/keystore.properties`, który Git pomija:

```properties
storeFile=release.keystore
storePassword=...
keyAlias=hiszpania
keyPassword=...
```

Bez tego pliku `assembleRelease` zbuduje APK bez podpisu.
