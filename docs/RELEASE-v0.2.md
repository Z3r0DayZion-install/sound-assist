# Sound Assist: Quiet Now -- Release Notes

**Version:** 1.0.0 (versionCode 1)
**Codename:** Quiet Now
**Date:** June 2025
**Status:** Signed release candidate, tested on Samsung Galaxy S23

---

## What's New in Sound Assist: Quiet Now

This is the first public release candidate. The app has been through
multiple prototype phases and a full visual review gate on-device.

### Quiet Now
The flagship feature. One red button that drops Videos & Music to
a safe 8% while leaving Phone Ring, Messages & Alerts, Alarm, and
Phone Calls untouched. A receipt card shows exactly what changed
and what stayed the same. Tap Undo to restore the previous level.

### Canonical Senior Modes
Four presets designed for real-life patterns, not technical audio
routing:

| Mode | What it does |
|------|-------------|
| Normal Day | Balanced: media 40%, ring 75%, alerts 55%, alarm 80%, calls 70% |
| Hear Calls | Priority calls: ring 95%, alerts 75%, media 30% |
| Bedtime | Sleep mode: media 10%, ring 20%, alerts 10%, alarm 90%, calls 50% |
| Appointment | Don't miss notifications: ring 90%, alerts 80%, media 25% |

### Hero UI
- Large media percentage display (74sp, Receipt White)
- Custom teal pill slider with white knob
- Active-mode chip detection (automatically highlights the matching preset)
- "Fix confusing phone volume fast." subtitle

### Fine-Tune Controls
Individual +/- controls for Phone Ring, Messages & Alerts, Alarm,
and Phone Calls. Every channel has a plain-English description:
"YouTube, websites, games, music", "How loud the phone rings",
"Messages and app dings", "Wake-up alarms stay safe", "Best
adjusted during a call".

### Volume Menu Sheet
While Sound Assist is open, pressing the volume buttons shows a
quick bottom sheet with:
- Live Videos & Music percentage
- Plain-English subtitle ("YouTube, websites, games, music")
- Quiet Now / Hear Calls / Bedtime one-tap buttons
- Clarifying note: "Volume button menu while Sound Assist is open"
- Auto-dismiss after 3 seconds

### Widget
A home screen widget with:
- Music level + increase/decrease controls
- Ring level + increase/decrease controls
- Quiet Now button (Sky Cyan)
- Hear Calls button (Proof Teal)
- Bedtime button (Sun Orange)

### Persistent Notification
- Toggle on/off in Quick Modes
- Three action buttons: Quiet Now, Hear Calls, Open
- Shows "Fix confusing phone volume fast."
- Ongoing (non-dismissible) while enabled

### Quick Settings Tile
Registered tile that opens Sound Assist from anywhere.

---

## Technical Details

| Item | Value |
|------|-------|
| Package | `com.prooffoundry.soundassist` |
| minSdk | 26 (Android 8.0 Oreo) |
| targetSdk | 35 |
| compileSdk | 35 |
| Build tools | 35.0.0 |
| Kotlin | 2.0.x |
| Compose BOM | 2024.x |
| Glance (widget) | 1.1.x |

### Signing
| Item | Value |
|------|-------|
| Scheme | APK Signature Scheme v2 |
| Key | RSA 2048, SHA256withRSA |
| Cert DN | `CN=Sound Assist, OU=Proof Foundry, O=Proof Foundry` |
| Cert SHA-256 | `622ade21235b442023de5df356c7bc4b1841ae067db6c3206d8d7f32ddd61211` |

### APK
| Item | Value |
|------|-------|
| APK SHA-256 | `979C8FB25A4C93C09F5BF10FDE806E625F8CC2EC7D526BCD4AE3DAE95A3662F5` |
| Size | 8,076,861 bytes (~7.7 MB) |

---

## What's Not Included (Yet)

These features are planned, not built, and not claimed:

- **Left-edge volume drawer** -- a swipe-from-edge panel for in-app
  volume control without scrolling. Requires no new permissions.
- **Schedules** -- auto-Bedtime at 9 PM, auto-Hear Calls during
  work hours.
- **Caregiver remote setup** -- configure presets remotely for a
  family member's phone.
- **Global volume-button interception** -- would require Accessibility
  Service or overlay permission; neither is used yet.
- **Google Play Store listing** -- not published yet.

---

## Known Limitations

- **Volume menu sheet only works while the app is open.** It does not
  intercept volume globally. This is intentional and disclosed.
- **Quiet Now only affects Videos & Music.** Ring, alerts, alarm, and
  calls are intentionally left untouched. The receipt makes this clear.
- **Sideload-only distribution.** No Play Store listing yet. Users
  must enable "Install unknown apps" on their device.

---

## Full Change History

### v1.0.0 (Quiet Now)
- Initial public release
- Quiet Now with receipt + Undo
- 4 canonical senior modes (Normal Day, Hear Calls, Bedtime, Appointment)
- Hero media card with custom slider
- Fine-tune compact channel rows with plain-English labels
- Volume bottom sheet
- Home screen widget
- Persistent notification controls
- Quick Settings tile
- Quick modes toggles (persistent controls, volume menu)
- Test all sounds button
- Do Not Disturb access prompt for full ring/alert silence

### Pre-release (internal)
- `ee43b08` -- volume menu feature branch merged
- `3bee2fd` -- hero UI + 2x2 modes + custom slider prototype
- `4550240` -- Quiet Now senior panic-control feature
- `0e74232` -- Quiet Now merged to main
- `e522388` -- release receipt updated, canonical signed build

---

*by Proof Foundry*
