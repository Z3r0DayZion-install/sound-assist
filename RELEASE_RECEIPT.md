# Sound Assist - Release Receipt

App: Sound Assist
Package: `com.prooffoundry.soundassist`
Version: 1.0.0 (versionCode 1)
Publisher: The Proof Foundry
Includes: in-app volume menu (bottom sheet) and Quick modes toggles

## Build
- Task: `assembleRelease`
- Build tools: 35.0.0, compileSdk 35, minSdk 26, targetSdk 35
- Output: `app/build/outputs/apk/release/app-release.apk`
- Size: 8,060,477 bytes

## Hashes
- APK SHA-256: `50B35A666377078260EEE8B8F3620821AD728BBB5FD52E5C9FAEB2200EA239C3`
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
- Widget provider registered
- Quick Settings tile (`QS_TILE`) registered
- Persistent ongoing notification with action buttons (Loud / Bedtime / Open)
- Quick modes: "Show persistent controls" toggle removes/restores the notification
- In-app volume menu: volume key opens the bottom sheet (live Media %, Loud/Normal/Bedtime), preset applies, auto-dismiss ~3s

No secrets are stored in this file.
