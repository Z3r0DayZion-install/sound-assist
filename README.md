# SkyFoundry

**by The Proof Foundry**
_Weather that plans your day._

SkyFoundry is a practical Android weather app: current conditions, hourly and 5-day
forecast, and a set of planning tools that tell you what the day actually means —
when to go outside, what to wear, and when the rain shows up. Built to the
Proof Foundry standard: no fake scores, no invented "AI" magic, just real forecast
data turned into plain, useful guidance.

Current weather, hourly forecast, and 5-day forecast for your location or a searched
city — plus a few things a stock weather app doesn't have:

- **Hourly forecast** strip for the next 24 hours
- **Today at a glance** — a plain-language summary sentence (high/low, rain chance,
  wind) instead of just raw numbers
- **Outfit suggestion** based on current temp, conditions, and wind
- **Best time to be outside today** — a planner that scores the next 24h of forecast
  data (temp comfort, rain chance, wind) and tells you the best outdoor window
- **Throughout-the-day timeline** — morning/afternoon/evening/night breakdown with a
  short suggestion for each (rain coming, windy, comfortable, etc.)
- **Air Quality Index** — PM2.5, PM10, O₃, and NO₂ with a Good→Very Poor rating
- **Sunrise & sunset** times on the current-conditions card
- **°C/°F toggle** — switches instantly, remembers your choice, and updates the
  widget/notification too (no extra network call — weather is always fetched in
  metric internally and converted for display)
- **Offline fallback** — if a refresh fails (no signal, GPS denied, API hiccup), the
  app shows the last successfully loaded weather with a "couldn't refresh" banner
  instead of a bare error screen
- **Recent cities** — searched places are remembered so you can jump back to them
  without typing again
- **Real Android home-screen widget (SkyClock)** — Xperia-style clock + date +
  current conditions, tap to open the app
- **Persistent lock-screen notification** — current temp shown as a sticky
  notification (closest real equivalent to an always-on-display readout; true AOD
  hooks are OEM-only and not something a regular app can plug into)
- **Animated, weather-aware UI** — falling rain/snow, drifting clouds, or a pulsing
  sun glow behind the content depending on current conditions, plus a fade-in on load
- **Custom UI themes** — tap a swatch to re-skin the whole app, remembered across
  launches:
  - **SkyFoundry** (default) — the Proof Foundry shell: Foundry Black surface, Iron
    Gray panels, Receipt White text, Proof Teal/Stamp Gold highlights. The shell
    stays fixed so the app always reads as a Proof Foundry product, while the accent
    still shifts with the current weather.
  - **Classic** — the original glassy look; background _and_ accent shift with the weather
  - **80s Weather** — hot pink/cyan synthwave palette, neon borders, all-caps
    letter-spaced labels, and a retro sun graphic behind the temperature
  - **Terminal** — green-on-black monospace CRT look with a blinking cursor next
    to the location name
  - **Newspaper** — cream/sepia vintage print look with a double-rule masthead
    under the location name
  - The four nostalgic skins keep a fixed palette regardless of weather (that's part
    of the bit). SkyFoundry keeps its Foundry Black shell but lets the accent react;
    Classic reacts in full. The full-screen ambient rain/snow/cloud/sun-glow
    animation runs on SkyFoundry and Classic — the other skins use their own
    decoration (retro sun, blinking cursor, masthead rule) instead. The floating
    weather icon on the current-conditions card shows on every skin.

## Brand

SkyFoundry is the product. **The Proof Foundry** is the parent software studio —
proof-first software forged for builders. The identity strings and the parent
palette live in one place: [`brand.js`](brand.js).

```
SkyFoundry
by The Proof Foundry
Weather that plans your day.
```

| Token | Hex | Use |
| --- | --- | --- |
| Foundry Black | `#0B0F14` | App background, splash, premium surfaces |
| Iron Gray | `#1C232B` | Panels, cards, chrome |
| Proof Teal | `#00D1B2` | Primary actions, verified/highlight states |
| Receipt White | `#F4F7F8` | Text, document surfaces |
| Sky Cyan | `#45C8FF` | Cool weather accent (clear sky / rain) |
| Sun Gold | `#FFE27A` | Warm highlight, premium stamp |
| Sun Orange | `#FF9F43` | Warm weather accent (sun / heat) |
| Warning Red | `#E5484D` | Alerts, high heat, failed states |

SkyFoundry's weather-driven colors (Sky Cyan / Sun Gold / Sun Orange) sit on top of
the Foundry Black shell as product accents.

### Logo

A premium daily-weather **badge**, not a cartoon cloud: a dark rounded-square with a
sun disk on a horizon, a cloud line, and a route curve that doubles as a subtle
checkmark, plus a small Proof Teal accent.

- **Sun / cloud** = weather
- **Route curve** = travel + planning
- **Checkmark** = proof / confidence
- **Dark shell** = The Proof Foundry

Direction: Sony Xperia weather widget + AccuWeather readability + Proof Foundry
stamp/receipt confidence. Avoid: cute clouds, rainbow icons, generic blue weather
app, AI-brain logos. Source mark: [`assets/skyfoundry-mark.svg`](assets/skyfoundry-mark.svg).

## Setup

1. Get a free API key: https://home.openweathermap.org/users/sign_up (copy it from https://home.openweathermap.org/api_keys)
2. Put it in `.env` at the project root:

   `EXPO_PUBLIC_OPENWEATHER_API_KEY=your_key_here`
3. `npm install`

Expo loads `EXPO_PUBLIC_*` values into the client bundle at build time, so keep this
key out of git and treat it like a distributable app credential rather than a true
server-side secret.

## Run

```bash
npm start
```

Press `a` to build and run locally on a connected device/emulator (needs Android
Studio), or scan the QR code with the Expo Go app.

**Note on the home-screen widget:** Expo Go can't run it — it's a real native widget,
not an in-app panel. To see it, do the local APK build below, install that APK, then
long-press your home screen → Widgets → "SkyClock". The app pushes a fresh widget
render every time it loads weather; in the background, Android only allows it to
auto-refresh every ~30 minutes (an OS-enforced minimum, not something this app controls).

**Note on permissions:** SkyFoundry only auto-loads current location if the device has
already granted location permission. Otherwise it starts calmly and lets you choose
between current location, city search, or recent cities. The sticky weather bar asks
for notification permission only when you choose to enable it.

**Note on the persistent notification:** once permission is granted, SkyFoundry keeps a
single sticky notification updated with the current temp — tap it to open the app, and
it can't be swiped away (only replaced by the next update). Like the widget, this needs
the local APK build, not Expo Go.

## Build an APK (local, no cloud account)

```bash
npx expo prebuild --platform android
cd android
./gradlew assembleRelease
```

APK output: `android/app/build/outputs/apk/release/app-release.apk`

This prebuild step is required for the widget (and only the widget) to work — it
generates the native Android project that `react-native-android-widget` plugs into.

## Release & proof

Built to the Proof Foundry standard — releases ship with evidence, not claims.

- **Version:** 1.0.0 (`app.json` → `expo.version`, `package.json` → `version`)
- **App identity:** name `SkyFoundry`, slug `skyfoundry`, Android package
  `com.prooffoundry.skyfoundry`
- **Local build:** reproducible from source with the prebuild + `gradlew
  assembleRelease` steps above — no cloud account required. The APK path is printed
  above; that file is the artifact.
- **Receipt:** record the APK's checksum after each build so the artifact is
  verifiable, e.g. `sha256sum android/app/build/outputs/apk/release/app-release.apk`

### Changelog

- **1.0.0** — Rebrand from Skycast to **SkyFoundry**, a Proof Foundry product:
  Proof Foundry shell theme (now the default), SkyClock widget, brand constants in
  `brand.js`, app/package metadata, and About panel in Settings.

### Known limits (no fake claims)

- **Forecast accuracy is OpenWeatherMap's**, not ours — SkyFoundry presents and plans
  around their data; it does not model weather itself.
- **The home-screen widget and persistent notification require the local APK build.**
  They do not run in Expo Go.
- **Widget background refresh is throttled by Android to ~30 min** — the app cannot
  override the OS minimum.
- **No true always-on-display.** The sticky notification is the closest a regular app
  can get; real AOD hooks are OEM-only.
- **An OpenWeatherMap API key is required** and brand-new keys can take a couple of
  hours to activate.

---

_Forged by The Proof Foundry — Build it. Prove it. Ship it._
