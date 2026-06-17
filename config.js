// 1. Sign up for a free account at https://home.openweathermap.org/users/sign_up
// 2. Copy your API key from https://home.openweathermap.org/api_keys
// 3. Paste it below. New keys can take up to a couple hours to activate.
export const OPENWEATHER_API_KEY = 'YOUR_API_KEY_HERE';

// Default display unit shown on first launch: 'metric' = °C + m/s, 'imperial' = °F + mph.
// The user can change this anytime with the in-app toggle (it's then remembered).
// Note: weather data is always *fetched* in metric internally regardless of this
// setting — see unitConversion.js for why.
export const UNITS = 'metric';
