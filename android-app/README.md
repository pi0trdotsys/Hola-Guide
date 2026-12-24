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

## Aktualizacje z wnętrza aplikacji

Aplikacja sama sprawdza na GitHubie, czy jest nowsze wydanie (przy otwarciu, najwyżej co 6 godzin), pokazuje **wszystkie zmiany od zainstalowanej wersji** i instaluje ją po stuknięciu „Zaktualizuj”. Po aktualizacji raz pokazuje „Co nowego”. Ręczne sprawdzenie i historia zmian są na dole zakładki **Info**.

- Kod: `android/app/src/main/java/pl/hiszpania/przewodnik/update/`. Plik musi pochodzić z wydań tego repozytorium, zgadzać się z sumą SHA-256 z GitHuba i mieć ten sam podpis co zainstalowana aplikacja.
- Każde wydanie musi mieć wyższe `versionCode` i `versionName` (`android/app/build.gradle`), tag `v<versionName>`, plik APK i opis zmian. Zmiany zapisuj w [`CHANGELOG.md`](../CHANGELOG.md).
- Resztę robi workflow [Release](../.github/workflows/release.yml): buduje, podpisuje i publikuje. Potrzebuje klucza w sekretach Actions, a bez listy zmian albo z innym kluczem odmawia.
- Wersja 1.5.0 i starsze nie mają tej funkcji, więc 1.6.0 trzeba raz zainstalować ręcznie.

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
