# Sound Assist - Release Receipt

App: Sound Assist
Package: `com.prooffoundry.soundassist`
Version: 1.0.0 (versionCode 1)
Publisher: The Proof Foundry
Includes: polished hero UI, Quiet Now senior panic-control with receipt/undo, canonical senior modes (Normal Day / Hear Calls / Bedtime / Appointment), volume menu sheet, Quick modes toggles, widget, notification controls

## Build
- Task: `assembleRelease`
- Build tools: 35.0.0, compileSdk 35, minSdk 26, targetSdk 35
- Output: `app/build/outputs/apk/release/app-release.apk`
- Size: 8,076,861 bytes

## Hashes
- APK SHA-256: `979C8FB25A4C93C09F5BF10FDE806E625F8CC2EC7D526BCD4AE3DAE95A3662F5`
- Signing cert SHA-256: `622ade21235b442023de5df356c7bc4b1841ae067db6c3206d8d7f32ddd61211`
- Signing cert SHA-1: `c155c76b116dcd30afaf929d1829489d58549360`

## Signing
- Signature scheme: v2 (APK Signature Scheme v2), verified via `apksigner verify`
- Key: RSA 2048, SHA256withRSA, validity 10000 days
- Certificate DN: `CN=Sound Assist, OU=Proof Foundry, O=Proof Foundry`
- Keystore: dedicated (`soundassist-release.keystore`), not shared with other apps
- Credentials and keystore are kept offline and out of git (`keystore.properties`, `*.keystore` are gitignored)

## On-device proof
- Device: Samsung Galaxy S23 (SM-S911W)
- Launch: `MainActivity` resumed
- Widget provider registered (Quiet Now / Hear Calls / Bedtime)
- Quick Settings tile (`QS_TILE`) registered
- Persistent ongoing notification with action buttons (Quiet Now / Hear Calls / Open)
- Quick modes: "Show persistent controls" toggle removes/restores the notification
- Quiet Now: one-tap drops Media to 8%, leaves Ring/Alerts/Alarm/Calls untouched, shows before/after receipt with Undo
- Canonical modes: 2x2 grid (Normal Day / Hear Calls / Bedtime / Appointment) with active-mode chip detection
- In-app volume menu: volume key opens bottom sheet (Quiet Now / Hear Calls / Bedtime), plain-English subtitles, auto-dismiss ~3s
- Custom hero slider with teal pill track and white knob
- Plain-English channel copy throughout (YouTube websites games music, Messages and app dings, etc.)

No secrets are stored in this file.
