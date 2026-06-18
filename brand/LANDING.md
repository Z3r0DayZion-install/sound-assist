# Sound Assist Landing Page

---

## Hero

# Sound Assist: Quiet Now

### Quiet loud videos. Keep calls and alarms safe.

Fix confusing phone volume fast.

[Download APK](#download)  [View Receipt](#proof)

---

## The volume button shouldn't be confusing.

Sound Assist gives you one safe button to quiet loud videos, music,
websites, and games -- while keeping calls and alarms on.

No sliders. No jargon. No guessing which Android volume stream you're
changing. Just one button when things get loud, and a clear receipt
showing exactly what happened.

---

## Features

### Quiet Now
One tap turns down loud videos, YouTube, websites, games, and music
to a safe low level. Your phone ring, message alerts, wake-up alarm,
and phone calls stay exactly as they were. You get a receipt showing
what changed and what stayed the same. If you didn't mean to do it,
tap Undo. Everything goes back.

### Hear Calls
One tap sets the whole phone to prioritize calls. Ring volume high.
Alert volume high. Media volume low so it doesn't compete. Alarm
stays safe. It's the mode for when you're waiting for an important
call and don't want the rest of the phone distracting you.

### Bedtime
Quiet media. Quiet ring. Quiet alerts. Alarm stays loud enough to
wake you. Calls still come through at a moderate level. One tap
sets up the whole phone for sleep.

### Appointment
Ringer and alerts up high so you don't miss notifications. Media
kept low so it doesn't blast in a waiting room. Alarm stays safe.
Everything else balances around what matters: not missing the call.

### Widget Controls
A home screen widget lets you adjust music and ring volume without
opening the app. One-tap buttons for Quiet Now, Hear Calls, and
Bedtime. Fast. Familiar.

### Notification Controls
Keep a small, ongoing notification in your pull-down shade with
Quiet Now and Hear Calls buttons. Always available. Never in the
way. Toggle it on or off in settings.

### Volume Button Menu
While Sound Assist is open, pressing the volume buttons shows a
quick menu with your current media level and one-tap presets.
YouTube, websites, games, music -- clear labels, no guesswork.

### Receipts and Undo
Every action shows exactly what changed. Before and after numbers
for every channel. If something doesn't look right, tap Undo.
The app is transparent because trust matters more than features.

---

## Built for people who deserve clarity

Sound Assist was designed for anyone who has ever stared at an
Android phone wondering why it's suddenly loud -- or suddenly silent.

It's especially for:
- Seniors who want one button that quiets things without breaking
  anything else
- Caregivers setting up a phone for a parent or grandparent
- Anyone who wants volume controls that use plain words, not
  technical stream names

The app doesn't try to do everything. It does one thing well:
fix confusing phone volume, fast.

---

## Proof

This is a real, signed, testable Android app. Not a mockup.

### Build
| Item | Value |
|------|-------|
| App | Sound Assist: Quiet Now |
| Package | `com.prooffoundry.soundassist` |
| Version | 1.0.0 (versionCode 1) |
| Publisher | The Proof Foundry |
| minSdk | 26 (Android 8.0) |
| targetSdk | 35 |
| Build tools | 35.0.0 |

### Signing
| Item | Value |
|------|-------|
| Signature scheme | APK Signature Scheme v2 |
| Key type | RSA 2048, SHA256withRSA |
| Certificate DN | `CN=Sound Assist, OU=Proof Foundry, O=Proof Foundry` |
| Certificate SHA-256 | `622ade21235b442023de5df356c7bc4b1841ae067db6c3206d8d7f32ddd61211` |

### APK
| Item | Value |
|------|-------|
| APK SHA-256 | `979C8FB25A4C93C09F5BF10FDE806E625F8CC2EC7D526BCD4AE3DAE95A3662F5` |
| Size | 8,076,861 bytes (~7.7 MB) |
| Tested on | Samsung Galaxy S23 (SM-S911W), Android 14 |

### Verified on-device
- Main activity launches
- Quiet Now drops media to 8%, leaves other streams untouched
- Receipt shows before/after for all 5 channels
- Undo restores previous media level exactly
- 2x2 mode grid: Normal Day / Hear Calls / Bedtime / Appointment
- Active-mode chip detected
- Volume menu sheet (Quiet Now / Hear Calls / Bedtime) with plain-English labels
- Widget: Music and Ring controls + 3 preset buttons
- Persistent notification: Quiet Now / Hear Calls / Open
- Quick Settings tile registered
- Custom slider with teal pill track and white knob

---

## What we don't claim

- **No global volume-button overlay.** The volume menu only works
  while Sound Assist is open. We don't use overlay permissions
  (SYSTEM_ALERT_WINDOW) or claim to intercept volume globally.

- **No Accessibility Service.** We don't use Accessibility for
  volume interception. No fake promises.

- **No "intuitive."** If we have to say it's intuitive, it isn't.

---

## Pricing

Sound Assist is free and fully usable. Every feature listed above
is available now, no paywall, no trial countdown.

**Pro (future):** Left-edge volume drawer, schedules (auto-Bedtime at
9 PM, auto-Hear Calls during work hours), caregiver remote setup.
These are planned, not built, not sold.

---

## Download

The current signed release APK is available at:

`app/build/outputs/apk/release/app-release.apk`

Verify the SHA-256 hash after download:

```
979C8FB25A4C93C09F5BF10FDE806E625F8CC2EC7D526BCD4AE3DAE95A3662F5
```

Verify the signing certificate:

```
622ade21235b442023de5df356c7bc4b1841ae067db6c3206d8d7f32ddd61211
```

The app requires Android 8.0 (Oreo) or newer.
Sideload installation: enable "Install unknown apps" for your browser
or file manager, then open the APK.

---

## Brand assets

- [Brand guidelines (BRAND.md)](BRAND.md)
- [Logo SVG (primary)](logo/sound-assist-logo.svg)
- [Logo SVG (inverse)](logo/sound-assist-logo-inverse.svg)
- [Release receipt (RELEASE_RECEIPT.md)](../RELEASE_RECEIPT.md)

---

*by Proof Foundry*
