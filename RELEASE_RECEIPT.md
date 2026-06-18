# Sound Assist - Release Receipt

App: Sound Assist
Package: `com.prooffoundry.soundassist`
Version: 1.0.0 (versionCode 1)
Publisher: The Proof Foundry

## Build
- Task: `assembleRelease`
- Build tools: 35.0.0, compileSdk 35, minSdk 26, targetSdk 35
- Output: `app/build/outputs/apk/release/app-release.apk`
- Size: 8,044,093 bytes

## Hashes
- APK SHA-256: `608E540970C670BD27484A1A6553FF68E3E935F0C52D5DEECFA654B66150C9F5`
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

No secrets are stored in this file.
