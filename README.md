<div align="center">

<img src="android-app/www/icon.png" width="96" alt="">

# Hola Guide

**My guide to one trip through Andalusia: a plan for every day, checklists, a phrasebook and live weather.**

🇬🇧 English · [🇵🇱 Polski](README.pl.md)

[![CI](https://github.com/pi0trdotsys/Hola-Guide/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/Hola-Guide/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/pi0trdotsys/Hola-Guide)](https://github.com/pi0trdotsys/Hola-Guide/releases/latest)
![Android 6+](https://img.shields.io/badge/Android-6%2B-3DDC84?logo=android&logoColor=white)
[![License](https://img.shields.io/github/license/pi0trdotsys/Hola-Guide)](LICENSE)

[**Download**](https://github.com/pi0trdotsys/Hola-Guide/releases/latest) · [Changelog (in Polish)](CHANGELOG.md) · [Report a problem](https://github.com/pi0trdotsys/Hola-Guide/issues)

</div>

This guide was made for exactly one trip: Málaga, then Tolox in the mountains, then Estepona by the sea, nine days in September 2026.
Hola Guide is an Android app with a card for every day. The plan, the restaurants, the packing list and the Spanish for "the bill, please"
are in one place, and everything except the live data works without the internet.

The app is in English and Polish. The repository also keeps the first design of the guide, a [web mock-up](#the-web-mock-up).

## Screenshots

| Start | One day | Checklists | Phrasebook | Facts |
|:---:|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/home.png" width="160" alt="Start screen: six days left, 27 degrees in Málaga, the EUR/PLN rate, the petrol price and the towns of the trip"> | <img src="docs/screenshots/day.png" width="160" alt="Day 2 in Málaga: the theme of the day, a sunny forecast with 20 to 29 degrees, and sights with prices and map pins"> | <img src="docs/screenshots/checklists.png" width="160" alt="Checklists: 27 of 40 things done, and a list of sights with ticks and map pins"> | <img src="docs/screenshots/phrases.png" width="160" alt="Phrasebook: basic phrases in English and Spanish with their pronunciation"> | <img src="docs/screenshots/facts.png" width="160" alt="136 facts about Spain in 13 categories, with buttons that choose a category"> |

The weather and the prices in the pictures are sample data.

## Features

- **A card for every day**: the plan, sights with prices, restaurants with a note whether to book, tips and the forecast.
- **Countdown**: the days left until the departure, and during the trip until its end.
- **Live data on the start screen**: the weather in Málaga, the EUR/PLN rate, the average petrol price and an event from this day in
  history, refreshed once a day.
- **Forecast with warnings**: up to 16 days ahead, with a warning about rain, storms and heat.
- **Checklists**: sights, restaurants and things to pack, with the progress of the whole trip.
- **Phrasebook**: 28 phrases for the restaurant, the road, the hotel and the shop, with the pronunciation spelled the English way (or the
  Polish way in Polish), and emergency numbers you can dial with one tap.
- **Facts about Spain**: 136 of them in 13 categories, from history and traditions to food and sport.
- **Maps**: pins open the sights and restaurants in Google Maps, and every drive of the trip opens as a route.
- **Text size**: the A− and A+ buttons in the top bar make the text smaller or larger.
- **English and Polish**: the guide follows your phone, and you can switch the language in the Info tab.
- **Updates from inside the app**: it finds a new version by itself and installs it after you agree, see [Update](#update).

## Getting started

### Install

You need Android 6.0 or newer.

1. Open the [latest release](https://github.com/pi0trdotsys/Hola-Guide/releases/latest) on your phone and download the APK file.
2. Open the file. If Android asks, allow your browser to install apps.

### Update

From version 1.6.0 the app updates itself. When you open it, at most every 6 hours, it asks GitHub for new versions, shows everything that
has changed since yours and installs the update after you tap **Zaktualizuj** (Update). **Później** (Later) hides the window for a day.
The app accepts only a file that comes from this repository, matches the SHA-256 checksum given by GitHub and has the same signature as the
installed app. Your checklists stay.

About once a day it also checks in the background, even if you never open it, and sends one notification per version, with the list of
changes and an **Update** button. A checkbox in the updates window turns the notifications off.

The button at the bottom of the **Info** tab shows your version, checks for a new one on demand and opens the history of changes. Versions
up to 1.5.0 cannot update themselves, so install 1.6.0 by hand once.

### Build from source

You need [Node.js](https://nodejs.org), JDK 21 and the Android SDK.

```bash
git clone https://github.com/pi0trdotsys/Hola-Guide.git
cd Hola-Guide/android-app
npm install
npx cap sync android       # copies www/ into the Android project
cd android
./gradlew assembleDebug
```

The APK is written to `android-app/android/app/build/outputs/apk/debug/`. For a release build run `./gradlew assembleRelease`; without your
own signing key it stays unsigned, see [Development](#development).

To see the app in a browser, without the updates, no build is needed:

```bash
python3 -m http.server 8000 --directory android-app/www    # http://localhost:8000
```

## Changing the trip

The plan is not written in the code. It comes from one Markdown file, `trip.md`, and a small script turns it into the data of the app. All
paths below start in `android-app/`, and the scripts are run there too.

| What | Where | Then run |
|---|---|---|
| Plan, sights, restaurants, tips, drives and the packing list | `trip.md` | `node gen-data.mjs` |
| Facts about Spain | `spain-ciekawostki.md` | `node gen-facts.mjs` |
| Phrases, pronunciation and emergency numbers | `www/phrases.js` | |
| Map pins, coordinates of the towns, the province for petrol prices | `www/app.js` | |
| The date and the route in the headings | `www/index.html`, `www/app.js` | |
| Icon | `gen-icons.py` | `python3 gen-icons.py` (needs Pillow) |

Then add the English texts to [`www/en.js`](android-app/www/en.js), check them with `node --test android-app/i18n.test.mjs` and build the app
again. The full description is in [`android-app/README.md`](android-app/README.md) (in Polish).

## The web mock-up

Before the app there was a design: a website in TypeScript, in a minimal "fancy tech" style, signed with the NullPointerStudio logo. It is
still in `src/` and has a page for each day (an hourly plan, events, weather and a tip), a phrasebook with pronunciation rules, a page about
Spanish culture and traditions, and a page of places to sleep, eat, swim and enjoy the view. Its plan is an earlier one, with dates from 20
to 29 August, and its weather is made up.

It needs [Bun](https://bun.sh) and Node.js:

```bash
bun install
bun run dev    # http://localhost:8080
```

How it is built is described in the [specification](docs/SPEC.md) (in Polish).

## Privacy

The app has no accounts, no ads and no analytics, and it does not read your location. The checklists are kept on your phone and the app does
not send them anywhere.

When you open the app, it asks these services for data, most of them once a day:

| Service | What for |
|---|---|
| Open-Meteo, `api.open-meteo.com` | the forecast for the three towns and the current weather in Málaga |
| Frankfurter, `api.frankfurter.dev` | the EUR/PLN rate |
| Spanish government, `sedeaplicaciones.minetur.gob.es` | petrol prices in the province of Málaga |
| Wikimedia, `api.wikimedia.org` | an event from this day in history |
| MyMemory, `api.mymemory.translated.net` | the English or Polish translation of that event |
| Google Fonts, `fonts.googleapis.com` and `fonts.gstatic.com` | the Inter typeface |
| GitHub, `api.github.com` | new versions, at most every 6 hours when you open the app and about once a day in the background; one is downloaded only after you agree |

Each of them sees your IP address, as any website does, but gets nothing about you or your checklists. Google Maps opens only when you tap a
pin or a route. Before the first update Android asks you to allow Hola Guide to install apps. If you use Android's own backup, the system
may save the app's data in your Google account too.

## Tech stack

- **App:** HTML, CSS and JavaScript without a framework, packed with Capacitor 7; Java for the updates, Gradle
- **Content:** Markdown files turned into data by Node.js scripts
- **Web mock-up:** React 19, TypeScript, Vite 8, TanStack Start and Router, Tailwind CSS 4, shadcn/ui
- **Automation:** GitHub Actions for builds, tests and releases

## Development

```bash
bun run lint && bun run build                        # the web mock-up
cd android-app/android
./gradlew :app:testDebugUnitTest :app:lintDebug      # the Android app, after npm install and cap sync
```

```
android-app/trip.md               the whole trip
android-app/spain-ciekawostki.md  facts about Spain
android-app/www/                  the app itself: index.html, app.js, styles.css, phrases.js, parser.mjs
android-app/android/              native Android project; the updates are in app/src/main/java/…/update/
src/                              the web mock-up
docs/SPEC.md                      its specification, in Polish
```

**Releases.** Raise `versionName` and `versionCode` in [`build.gradle`](android-app/android/app/build.gradle), add the version to
[`CHANGELOG.md`](CHANGELOG.md) and run the [Release](.github/workflows/release.yml) workflow. It needs the signing key in the repository's
Actions secrets, and stops when the version has no list of changes or the key differs from the previous release. To sign a build on your own
computer, create the git-ignored file `android-app/android/keystore.properties`, described in
[`android-app/README.md`](android-app/README.md).

The web mock-up was built with [Lovable](https://lovable.dev/projects/e2c5e939-60e8-4aad-b920-654c59095d75). Changes pushed to `main` sync
with its editor, so never rewrite the published history.

## Project status

Active. Known limits:

- It was made for one trip. For another one you also have to change a few things in the code, see [Changing the trip](#changing-the-trip).
- On Android 7.0 and older the app shows a new version but cannot download it, because such an old system does not trust the certificate of
  GitHub's file server. Install the new APK by hand there.

## License

MIT, see [LICENSE](LICENSE).
