# Hola Guide

**My personal Spain travel guide · Mój osobisty przewodnik po Hiszpanii**

[🇬🇧 English](README.md) · 🇵🇱 Polski

[![CI](https://github.com/pi0trdotsys/Hola-Guide/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/Hola-Guide/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

Jadę do Hiszpani od 20-29 sierpnia, chcę zaprojektować taką apkę przewodnik stricte pod ten wyjazd z zakładką na każdy dzień, rozmówkami, podstawowymi zwrotami, informacjami o hiszpanii, tradycji, kulturze, o tym co danego dnia się dzieje w Hiszpanii + pogoda na miejscu oraz miejsca, gdzie warto się zatrzymać. Przygotuj makiety w TypeScript w stylu minimal Fancy Tech sygnowane logiem NullPointerStudio oraz dokumentację pełną dla Claude by bezproblemowo mógł zaimplementować makietę. 20-22 września Malaga, 22-26 września Tolox, 26-29 września Estepona

Dokumentacja implementacyjna: [`DOCS/SPEC.md`](DOCS/SPEC.md).

## Funkcje

- Trasa dzień po dniu z kartą na każdy dzień (plan, wydarzenia, pogoda, wskazówka)
- Rozmówki z podstawowymi zwrotami i zasadami wymowy
- Informacje o Hiszpanii: ciekawostki, kultura i tradycje
- Miejsca: noclegi, jedzenie, widoki, plaże, kultura
- Aplikacja Android (Capacitor, webview offline) z przyciskami zmiany rozmiaru czcionki (A- / A+) na górnej belce; zaznaczenia checklist zapisują się lokalnie na urządzeniu
- Aktualizacje z wnętrza aplikacji: sama znajduje nowe wydanie, wypisuje wszystkie zmiany od Twojej wersji i instaluje ją jednym przyciskiem (lista zmian: [`CHANGELOG.md`](CHANGELOG.md))

## Technologie

- TanStack Start + TanStack Router (routing plikowy), React 19, Vite
- TypeScript, Tailwind CSS v4, shadcn/ui
- Aplikacja Android: Capacitor (webview offline) w `android-app/`, dane generowane z plików Markdown (`trip.md`, `spain-ciekawostki.md`)
- Zbudowane w [Lovable](https://lovable.dev)

## Jak zacząć

Android: pobierz APK z [najnowszego wydania](https://github.com/pi0trdotsys/Hola-Guide/releases/latest) (`Hola-Guide.apk`).

Uruchomienie wersji webowej lokalnie (wymagane Node.js i npm, [instalacja przez nvm](https://github.com/nvm-sh/nvm#installing-and-updating)):

```sh
git clone https://github.com/pi0trdotsys/Hola-Guide.git
cd Hola-Guide
npm i
npm run dev
```

### Przebudowa aplikacji Android

Aplikacja Android jest samodzielnym projektem Capacitor w `android-app/`. Jedyną bazą danych wyjazdu jest plik `trip.md` (Markdown), a ciekawostki o Hiszpanii są w `spain-ciekawostki.md`. Pełny opis: [`android-app/README.md`](android-app/README.md).

```bash
cd android-app
npm install                       # tylko za pierwszym razem
node gen-data.mjs                 # wygeneruj dane z trip.md
node gen-facts.mjs                # wygeneruj ciekawostki
python3 gen-icons.py              # ikony
python3 gen-splash.py             # splash
npx cap sync android              # skopiuj www do projektu Android
cd android
./gradlew assembleRelease         # zbuduj podpisaną wersję release
```

Wynik: `android/app/build/outputs/apk/release/app-release.apk`. Podpisanie wersji release wymaga keystore, którego nie ma w tym README.

## Build with Lovable

Rozwijaj projekt dalej w [edytorze Lovable](https://lovable.dev/projects/e2c5e939-60e8-4aad-b920-654c59095d75).

- **Szybciej**: opisz, co chcesz zbudować, a Lovable zajmie się kodem.
- **Synchronizacja**: każda zmiana w Lovable trafia prosto do tego repozytorium.
- **Pełna własność**: kod jest Twój. Wypchnij zmiany do `main` na GitHubie, a zsynchronizują się z Lovable.

## Status projektu

Aktywny (Active)

## Licencja

MIT - zobacz [LICENSE](LICENSE).
