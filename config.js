// OpenWeatherMap API key — read from a GITIGNORED `.env` at the project root so the
// secret never enters git history. To set it:
//   1. Sign up:        https://home.openweathermap.org/users/sign_up
//   2. Copy your key:  https://home.openweathermap.org/api_keys
//   3. Put it in .env (already gitignored), one line:
//        EXPO_PUBLIC_OPENWEATHER_API_KEY=your_key_here
//   New keys can take up to a couple hours to activate.
//
// Expo inlines EXPO_PUBLIC_* vars into the bundle at build time. If unset, falls back
// to the placeholder and the app shows its "add your key" message instead of crashing.
export const OPENWEATHER_API_KEY = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY || 'YOUR_API_KEY_HERE';

// Default display unit shown on first launch: 'metric' = °C + m/s, 'imperial' = °F + mph.
// The user can change this anytime with the in-app toggle (it's then remembered).
// Note: weather data is always *fetched* in metric internally regardless of this
// setting — see unitConversion.js for why.
export const UNITS = 'metric';
