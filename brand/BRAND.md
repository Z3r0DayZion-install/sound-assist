# Sound Assist: Quiet Now -- Brand Guidelines

## Naming

| Context | Name |
|---------|------|
| App label (on phone) | Sound Assist |
| Public title (store, website) | Sound Assist: Quiet Now |
| Tagline | Quiet loud videos. Keep calls and alarms safe. |
| Byline | by Proof Foundry |

The app is called "Sound Assist" because it says what it does.
"Quiet Now" is the subtitle because it sells the killer feature.
No clever names. Clarity wins.

## Positioning

Sound Assist is a calm, senior-friendly volume helper for Android.
It exists because the volume button shouldn't be confusing.

**Core message:** Quiet loud videos. Keep calls and alarms safe.

**Tagline:** Quiet loud videos. Keep calls and alarms safe.

**Tone:** Helpful, plain-spoken, trustworthy. Never hype. Never fake claims.
Written like a caregiver explaining something to a parent, not like a tech product launch.

### What Sound Assist IS
- A single safe button to fix panic-loud videos
- A way to hear calls without the rest of the phone blasting
- A bedtime preset people actually understand
- Transparent: every change shows a before/after receipt with undo

### What Sound Assist is NOT
- A gamer volume mixer
- A "pro audio" equalizer
- A global volume-button overlay (not yet; we don't claim it)
- An accessibility service (not yet; we don't claim it)

---

## Visual Identity

### Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| Foundry Black | `#0B0F14` | Backgrounds, deep surfaces |
| Iron Gray | `#1C232B` | Cards, sheet containers |
| Proof Teal | `#00D1B2` | Primary accent, active states, logo |
| Receipt White | `#F4F7F8` | Primary text, foreground elements |
| Sky Cyan | `#45C8FF` | Media channel accent, secondary highlight |
| Sun Gold | `#FFE27A` | Alerts channel accent |
| Sun Orange | `#FF9F43` | Alarm channel accent, Bedtime warm tone |
| Warning Red | `#E5484D` | Quiet Now button, destructive emphasis |

**Primary pair:** Proof Teal on Foundry Black
**Text pair:** Receipt White on Foundry Black
**Quiet Now pair:** Warning Red on Foundry Black, Receipt White text

### Typography

**System font stack.** No custom typefaces. This is intentional -- the app uses the phone's native font so it feels familiar and readable to seniors who already know their device.

- Headlines: Bold, 30sp, Proof Teal
- Body: Regular/SemiBold, 15-17sp, Receipt White
- Hero numbers: Bold, 74sp, Receipt White
- Captions/notes: Regular, 12-13sp, Receipt White at 0.5 alpha

### Shape Language

- **Buttons:** RoundedCornerShape 16-20dp. No sharp corners.
- **Cards:** RoundedCornerShape 16-28dp.
- **Sliders:** Pill-shaped track with circular white knob.
- **Mode chips:** Fully rounded (50dp corner radius).
- **Toggle switches:** Native Material 3 with teal checked track.

Everything is rounded, soft, and non-threatening. No hard edges.

### Spacing

Generous padding. Seniors benefit from larger touch targets and clear visual separation.
- Card padding: 24dp horizontal, 26dp vertical
- Button height: 60-64dp minimum
- Mode buttons: 64dp tall, equal weight in 2-column grid
- Fine-tune rows: 16dp horizontal padding, 12dp vertical

---

## Logo

### Concept
A simple speaker cone combined with a soft shield or checkmark.
The speaker represents sound. The shield represents safety, trust, and "calls and alarms stay on."

### Design rules
- Single color: Proof Teal (`#00D1B2`) on transparent or Foundry Black background
- Clean, minimal geometry
- No gradients, no glow, no wild waveforms
- Recognizable at 24dp (notification icon) and 512dp (marketing hero)
- Works in monochrome

### Variants
- **Primary:** Teal on dark background (app icon, website hero)
- **Inverse:** White on teal background (app icon adaptive, badges)
- **Monochrome:** White on transparent (watermarks, footer)

---

## Copy Guidelines

### Voice
- Write like you're helping a parent or grandparent, not a developer
- Use plain words: "videos and music" not "media stream"
- Show, don't hide: every action has a receipt
- Never say "intuitive" -- if you have to say it, it isn't
- Never claim features not yet built

### Channel names (consumer-facing)
| Technical | User-facing |
|-----------|-------------|
| STREAM_MUSIC | Videos & Music |
| STREAM_RING | Phone Ring |
| STREAM_NOTIFICATION | Messages & Alerts |
| STREAM_ALARM | Alarm |
| STREAM_VOICE_CALL | Phone Calls |

### Channel descriptions (user-facing)
| Channel | Description |
|---------|-------------|
| Videos & Music | YouTube, websites, games, music |
| Phone Ring | How loud the phone rings |
| Messages & Alerts | Messages and app dings |
| Alarm | Wake-up alarms stay safe |
| Phone Calls | Best adjusted during a call |

### Mode names
| Internal | User-facing |
|----------|-------------|
| NORMAL_DAY | Normal Day |
| HEAR_CALLS | Hear Calls |
| BEDTIME | Bedtime |
| APPOINTMENT | Appointment |

### Key phrases
- "Sound Assist: Quiet Now" (public title, store/website)
- "Quiet loud videos. Keep calls and alarms safe." (tagline, core promise)
- "Fix confusing phone volume fast." (hero subtitle, secondary tagline)
- "The volume button shouldn't be confusing." (marketing headline)
- "Turns down loud videos. Calls and alarms stay on." (Quiet Now subtext)
- "Calls and alarms still work." (receipt reassurance)

---

## Application

### App surfaces
- **Main screen:** Hero card with media level, slider, Quiet Now button, mode grid, fine-tune rows, toggles
- **Volume menu sheet:** Compact bottom sheet triggered by volume keys while app is open
- **Notification:** Persistent controls with Quiet Now / Hear Calls / Open actions
- **Widget:** Home screen widget with Music/Ring controls, Quiet Now, Hear Calls, Bedtime pills
- **Quick Settings tile:** Opens the app

### External surfaces (future)
- Landing page (see LANDING.md)
- App store listing
- Caregiver PDF/printable guide
