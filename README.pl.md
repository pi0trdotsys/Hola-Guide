<div align="center">

<img src="android-app/www/icon.png" width="96" alt="">

# Hola Guide

**Mój przewodnik na jeden wyjazd do Andaluzji: plan na każdy dzień, listy, rozmówki i pogoda na żywo.**

[🇬🇧 English](README.md) · 🇵🇱 Polski

[![CI](https://github.com/pi0trdotsys/Hola-Guide/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/Hola-Guide/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/pi0trdotsys/Hola-Guide)](https://github.com/pi0trdotsys/Hola-Guide/releases/latest)
![Android 6+](https://img.shields.io/badge/Android-6%2B-3DDC84?logo=android&logoColor=white)
[![License](https://img.shields.io/github/license/pi0trdotsys/Hola-Guide)](LICENSE)

[**Pobierz**](https://github.com/pi0trdotsys/Hola-Guide/releases/latest) · [Lista zmian](CHANGELOG.md) · [Zgłoś problem](https://github.com/pi0trdotsys/Hola-Guide/issues)

</div>

Ten przewodnik powstał na jeden konkretny wyjazd: Malaga, potem Tolox w górach, na końcu Estepona nad morzem, dziewięć dni we wrześniu
2026. Hola Guide to aplikacja na Androida z kartą na każdy dzień. Plan, restauracje, lista rzeczy do zabrania i „poproszę rachunek” po
hiszpańsku są w jednym miejscu, a wszystko oprócz danych na żywo działa bez internetu.

Aplikacja jest po polsku i po angielsku. W repozytorium jest też pierwszy projekt przewodnika, [makieta strony](#makieta-strony).

## Zrzuty ekranu

| Start | Jeden dzień | Listy | Rozmówki | Ciekawostki |
|:---:|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/pl/home.png" width="160" alt="Ekran Start: zostało sześć dni, 27 stopni w Maladze, kurs EUR/PLN, cena benzyny i miasta podróży"> | <img src="docs/screenshots/pl/day.png" width="160" alt="Dzień 2 w Maladze: temat dnia, słoneczna prognoza od 20 do 29 stopni i atrakcje z cenami oraz pinezkami mapy"> | <img src="docs/screenshots/pl/checklists.png" width="160" alt="Listy: zrobione 27 z 40 rzeczy, a niżej atrakcje do odhaczenia z pinezkami mapy"> | <img src="docs/screenshots/pl/phrases.png" width="160" alt="Rozmówki: podstawowe zwroty po polsku i po hiszpańsku z wymową"> | <img src="docs/screenshots/pl/facts.png" width="160" alt="136 ciekawostek o Hiszpanii w 13 kategoriach, z przyciskami wyboru kategorii"> |

Pogoda i ceny na zrzutach to dane przykładowe.

## Funkcje

- **Karta na każdy dzień**: plan, atrakcje z cenami, restauracje z informacją, czy rezerwować, wskazówki i prognoza.
- **Odliczanie**: ile dni zostało do wyjazdu, a w trakcie podróży ile do jej końca.
- **Dane na żywo na ekranie Start**: pogoda w Maladze, kurs EUR/PLN, średnia cena benzyny i wydarzenie z historii z tego samego dnia
  roku, odświeżane raz dziennie.
- **Prognoza z ostrzeżeniami**: do 16 dni naprzód, z ostrzeżeniem przed deszczem, burzą i upałem.
- **Listy do odhaczania**: atrakcje, restauracje i rzeczy do zabrania, z postępem całego wyjazdu.
- **Rozmówki**: 28 zwrotów do restauracji, na drogę, do hotelu i do sklepu, z wymową zapisaną po polsku (a w angielskiej
  wersji po angielsku), oraz numery alarmowe, które
  wybierzesz jednym dotknięciem.
- **Ciekawostki o Hiszpanii**: 136 w 13 kategoriach, od historii i tradycji po jedzenie i sport.
- **Mapy**: pinezki otwierają atrakcje i restauracje w Mapach Google, a każdy przejazd na wyjeździe otwiera się jako trasa.
- **Rozmiar tekstu**: przyciski A− i A+ na górnej belce zmniejszają albo powiększają tekst.
- **Po polsku i po angielsku**: język jest taki jak w telefonie, a zmienisz go w zakładce Info.
- **Aktualizacje z wnętrza aplikacji**: sama znajduje nową wersję i instaluje ją za Twoją zgodą, zobacz [Aktualizacja](#aktualizacja).

## Jak zacząć

### Instalacja

Potrzebny jest Android 6.0 lub nowszy.

1. Otwórz na telefonie [najnowsze wydanie](https://github.com/pi0trdotsys/Hola-Guide/releases/latest) i pobierz plik APK.
2. Otwórz plik. Jeśli Android o to zapyta, pozwól przeglądarce instalować aplikacje.

### Aktualizacja

Od wersji 1.6.0 aplikacja aktualizuje się sama. Po otwarciu, najwyżej co 6 godzin, pyta GitHuba o nowe wersje, pokazuje wszystko, co
zmieniło się od Twojej, i instaluje aktualizację, gdy dotkniesz **Zaktualizuj**. **Później** ukrywa okno na dobę. Aplikacja przyjmuje tylko
plik, który pochodzi z tego repozytorium, zgadza się z sumą SHA-256 podaną przez GitHuba i ma ten sam podpis co zainstalowana aplikacja.
Odhaczone listy zostają.

Raz na dobę sprawdza też w tle, także gdy nikt jej nie otwiera, i wysyła jedno powiadomienie na wersję: z listą zmian i przyciskiem
**Zaktualizuj**. Powiadomienia wyłączysz polem w oknie aktualizacji.

Przycisk na dole zakładki **Info** pokazuje Twoją wersję, sprawdza na żądanie, czy jest nowa, i otwiera historię zmian. Wersje do 1.5.0 nie
umieją się aktualizować, więc 1.6.0 trzeba raz zainstalować ręcznie.

### Budowanie ze źródeł

Potrzebne są [Node.js](https://nodejs.org), JDK 21 i Android SDK.

```bash
git clone https://github.com/pi0trdotsys/Hola-Guide.git
cd Hola-Guide/android-app
npm install
npx cap sync android       # kopiuje www/ do projektu Androida
cd android
./gradlew assembleDebug
```

Plik APK trafia do `android-app/android/app/build/outputs/apk/debug/`. Wersję do wydania buduje `./gradlew assembleRelease`; bez własnego
klucza podpisu zostaje niepodpisana, zobacz [Dla deweloperów](#dla-deweloperów).

Aby zobaczyć aplikację w przeglądarce, bez aktualizacji, nie trzeba nic budować:

```bash
python3 -m http.server 8000 --directory android-app/www    # http://localhost:8000
```

## Zmiana planu wyjazdu

Planu nie ma w kodzie. Pochodzi z jednego pliku Markdown, `trip.md`, a mały skrypt zamienia go na dane aplikacji. Wszystkie ścieżki poniżej
zaczynają się w katalogu `android-app/` i tam też uruchamia się skrypty.

| Co | Gdzie | Potem uruchom |
|---|---|---|
| Plan, atrakcje, restauracje, wskazówki, przejazdy i rzeczy do zabrania | `trip.md` | `node gen-data.mjs` |
| Ciekawostki o Hiszpanii | `spain-ciekawostki.md` | `node gen-facts.mjs` |
| Zwroty, wymowa i numery alarmowe | `www/phrases.js` | |
| Pinezki mapy, współrzędne miast, prowincja dla cen benzyny | `www/app.js` | |
| Data i trasa w nagłówkach | `www/index.html`, `www/app.js` | |
| Ikona | `gen-icons.py` | `python3 gen-icons.py` (wymaga Pillow) |

Potem dopisz angielskie teksty w [`www/en.js`](android-app/www/en.js), sprawdź je poleceniem `node --test android-app/i18n.test.mjs`
i zbuduj aplikację od nowa. Pełny opis jest w [`android-app/README.md`](android-app/README.md).

## Makieta strony

Przed aplikacją był projekt: strona w TypeScripcie, w oszczędnym stylu „fancy tech”, podpisana logo NullPointerStudio. Nadal jest w `src/`
i ma stronę na każdy dzień (plan godzinowy, wydarzenia, pogoda i wskazówka), rozmówki z zasadami wymowy, stronę o kulturze i tradycjach
Hiszpanii oraz stronę z miejscami na nocleg, jedzenie, plażę i widoki. Plan jest w niej wcześniejszy, z datami od 20 do 29 sierpnia,
a pogoda zmyślona.

Potrzebne są [Bun](https://bun.sh) i Node.js:

```bash
bun install
bun run dev    # http://localhost:8080
```

Jej budowę opisuje [specyfikacja](docs/SPEC.md).

## Prywatność

Aplikacja nie ma kont, reklam ani analityki i nie odczytuje Twojego położenia. Listy są zapisane w telefonie i aplikacja nigdzie ich nie
wysyła.

Po otwarciu aplikacja pyta o dane te usługi, większość raz dziennie:

| Usługa | Po co |
|---|---|
| Open-Meteo, `api.open-meteo.com` | prognoza dla trzech miast i obecna pogoda w Maladze |
| Frankfurter, `api.frankfurter.dev` | kurs EUR/PLN |
| Hiszpański rząd, `sedeaplicaciones.minetur.gob.es` | ceny benzyny w prowincji Malaga |
| Wikimedia, `api.wikimedia.org` | wydarzenie z historii z tego samego dnia roku |
| MyMemory, `api.mymemory.translated.net` | polskie albo angielskie tłumaczenie tego wydarzenia |
| Google Fonts, `fonts.googleapis.com` i `fonts.gstatic.com` | czcionka Inter |
| GitHub, `api.github.com` | nowe wersje, najwyżej co 6 godzin po otwarciu i raz na dobę w tle; pobiera je dopiero za Twoją zgodą |

Każda z nich widzi Twój adres IP, jak każda strona internetowa, ale nie dostaje żadnych danych o Tobie ani o listach. Mapy Google otwierają
się dopiero, gdy dotkniesz pinezki albo trasy. Przed pierwszą aktualizacją Android prosi o zgodę na instalowanie aplikacji z Hola Guide.
Jeśli korzystasz z kopii zapasowej Androida, system może zapisać dane aplikacji także na Twoim koncie Google.

## Technologie

- **Aplikacja:** HTML, CSS i JavaScript bez frameworka, zapakowane w Capacitor 7; Java do aktualizacji, Gradle
- **Treść:** pliki Markdown zamieniane na dane skryptami Node.js
- **Makieta strony:** React 19, TypeScript, Vite 8, TanStack Start i Router, Tailwind CSS 4, shadcn/ui
- **Automatyzacja:** GitHub Actions do budowania, testów i wydań

## Dla deweloperów

```bash
bun run lint && bun run build                        # makieta strony
cd android-app/android
./gradlew :app:testDebugUnitTest :app:lintDebug      # aplikacja, po npm install i cap sync
```

```
android-app/trip.md               cały wyjazd
android-app/spain-ciekawostki.md  ciekawostki o Hiszpanii
android-app/www/                  sama aplikacja: index.html, app.js, styles.css, phrases.js, parser.mjs
android-app/android/              natywny projekt Androida; aktualizacje są w app/src/main/java/…/update/
src/                              makieta strony
docs/SPEC.md                      jej specyfikacja
```

**Wydania.** Podnieś `versionName` i `versionCode` w [`build.gradle`](android-app/android/app/build.gradle), dopisz wersję do
[`CHANGELOG.md`](CHANGELOG.md) i uruchom workflow [Release](.github/workflows/release.yml). Potrzebuje on klucza podpisu w sekretach
Actions, a zatrzymuje się, gdy wersja nie ma listy zmian albo klucz jest inny niż w poprzednim wydaniu. Aby podpisać wersję na własnym
komputerze, utwórz ignorowany przez Git plik `android-app/android/keystore.properties`, opisany
w [`android-app/README.md`](android-app/README.md).

Makieta strony powstała w [Lovable](https://lovable.dev/projects/e2c5e939-60e8-4aad-b920-654c59095d75). Zmiany wypchnięte na `main`
synchronizują się z jego edytorem, więc nie przepisuj opublikowanej historii.

## Status projektu

Rozwijany. Znane ograniczenia:

- Powstała na jeden wyjazd. Przed innym trzeba też zmienić kilka rzeczy w kodzie, zobacz [Zmiana planu wyjazdu](#zmiana-planu-wyjazdu).
- Na Androidzie 7.0 i starszym aplikacja pokaże nową wersję, ale jej nie pobierze, bo tak stary system nie uznaje certyfikatu serwera
  GitHuba z plikami. Zainstaluj tam nowy plik APK ręcznie.

## Licencja

MIT, zobacz [LICENSE](LICENSE).
