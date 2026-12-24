# Hola Guide

**My personal Spain travel guide · Mój osobisty przewodnik po Hiszpanii**

🇬🇧 English · [🇵🇱 Polski](README.pl.md)

[![CI](https://github.com/pi0trdotsys/Hola-Guide/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/Hola-Guide/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

I'm going to Spain on 20-29 August, and I wanted a guide app designed specifically for this trip: a tab for every day, a phrasebook with basic phrases, information about Spain, its traditions and culture, what is going on that day, the weather on location, and places worth stopping at. The plan: Málaga, then Tolox, then Estepona.

The original brief asked for mockups in TypeScript in a minimal "Fancy Tech" style, signed with the NullPointerStudio logo, plus full documentation so that Claude could implement the mockup without problems (see [`DOCS/SPEC.md`](DOCS/SPEC.md)).

## Features

- Day-by-day route with a card for each day (plan, events, weather, tip)
- Phrasebook with basic Spanish phrases and pronunciation rules
- Information about Spain: quick facts, culture and traditions
- Places: accommodation, food, views, beaches, culture
- Android app (Capacitor, offline webview) with a font size switch (A- / A+) in the top bar; checklist ticks are stored locally on the device
- Updates from inside the app: it finds a new release by itself, lists every change since your version and installs it with one tap (see [`CHANGELOG.md`](CHANGELOG.md), in Polish)

## Tech stack

- TanStack Start + TanStack Router (file-based routing), React 19, Vite
- TypeScript, Tailwind CSS v4, shadcn/ui
- Android app: Capacitor (offline webview) in `android-app/`, data generated from Markdown (`trip.md`, `spain-ciekawostki.md`)
- Built with [Lovable](https://lovable.dev)

## Getting started

Android: download the APK from the [latest release](https://github.com/pi0trdotsys/Hola-Guide/releases/latest) (`Hola-Guide.apk`).

Run the web version locally (Node.js and npm required, [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)):

```sh
git clone https://github.com/pi0trdotsys/Hola-Guide.git
cd Hola-Guide
npm i
npm run dev
```

### Rebuilding the Android app

The Android app is a standalone Capacitor project in `android-app/`. The only trip database is the Markdown file `trip.md`; Spain trivia lives in `spain-ciekawostki.md`. See [`android-app/README.md`](android-app/README.md) (in Polish) for the full description.

```bash
cd android-app
npm install                       # first time only
node gen-data.mjs                 # generate data from trip.md
node gen-facts.mjs                # generate trivia
python3 gen-icons.py              # icons
python3 gen-splash.py             # splash screen
npx cap sync android              # copy www into the Android project
cd android
./gradlew assembleRelease         # build the signed release
```

The result is `android/app/build/outputs/apk/release/app-release.apk`. Release signing needs a keystore that is not part of this README.

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e2c5e939-60e8-4aad-b920-654c59095d75).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Project status

Active

## License

MIT - see [LICENSE](LICENSE).
