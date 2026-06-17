// Custom UI theme registry — user-selectable visual "skins" for the whole app,
// on top of (not replacing) the existing weather-condition-based color shifting
// in weatherTheme.js. Each entry is a flat token object every component reads
// from instead of hardcoding its own colors, so adding a new skin later only
// means adding one more entry here.
//
// `dynamicByCondition: true` means bg/accent get overridden per current weather
// condition (this is the original "Classic" behavior). Everything else is a
// fixed palette regardless of weather, which is part of the fun of a themed skin
// (an 80s weather report doesn't change its neon colors because it's raining).

// The default, on-brand shell: a Proof Foundry product. Foundry Black surface,
// Iron Gray panels, Proof Teal/Stamp Gold highlights, Receipt White text. It sets
// `dynamicBg: false` so the Foundry Black background never changes, but keeps
// `dynamicByCondition: true` so the *accent* still tracks the current weather —
// the shell reads as Proof Foundry, the weather supplies the accent (see
// themeEngine.js). Parent palette lives in brand.js (PROOF_PALETTE).
export const SKYFOUNDRY = {
  id: 'skyfoundry',
  name: 'SkyFoundry',
  swatch: '#00D1B2',
  bg: '#0B0F14',
  cardBg: 'rgba(28,35,43,0.55)',
  cardBgStrong: 'rgba(28,35,43,0.85)',
  cardBorder: 'rgba(0,209,178,0.18)',
  borderRadius: 14,
  cardBorderRadius: 22,
  borderWidth: 1,
  accent: '#00D1B2',
  accent2: '#FFE27A',
  onAccent: '#0B0F14',
  textPrimary: '#F4F7F8',
  textSecondary: '#9AA7B2',
  textMuted: '#5C6975',
  uppercase: false,
  letterSpacing: 0.2,
  fontFamily: undefined,
  fontWeightHeavy: '700',
  statusBarStyle: 'light-content',
  dynamicByCondition: true,
  dynamicBg: false,
  ambient: true,
  decoration: null,
  errorColor: '#E5484D',
  warningBg: 'rgba(255,226,122,0.14)',
  warningText: '#FFE27A',
};

export const CLASSIC = {
  id: 'classic',
  name: 'Classic',
  swatch: '#3b82f6',
  bg: '#0f172a',
  cardBg: 'rgba(255,255,255,0.06)',
  cardBgStrong: 'rgba(255,255,255,0.08)',
  cardBorder: 'rgba(255,255,255,0.12)',
  borderRadius: 16,
  cardBorderRadius: 28,
  borderWidth: 1,
  accent: '#3b82f6',
  accent2: '#3b82f6',
  onAccent: '#0f172a',
  textPrimary: '#ffffff',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  uppercase: false,
  letterSpacing: 0,
  fontFamily: undefined,
  fontWeightHeavy: '700',
  statusBarStyle: 'light-content',
  dynamicByCondition: true,
  ambient: true,
  decoration: null,
  errorColor: '#fca5a5',
  warningBg: 'rgba(251,191,36,0.15)',
  warningText: '#fde68a',
};

export const RETRO_80S = {
  id: 'retro80s',
  name: '80s Weather',
  swatch: '#ff2d95',
  bg: '#1a0b2e',
  cardBg: 'rgba(255,45,149,0.10)',
  cardBgStrong: 'rgba(0,240,255,0.10)',
  cardBorder: '#ff2d95',
  borderRadius: 4,
  cardBorderRadius: 6,
  borderWidth: 2,
  accent: '#ff2d95',
  accent2: '#00f0ff',
  onAccent: '#1a0b2e',
  textPrimary: '#00f0ff',
  textSecondary: '#ff9ecf',
  textMuted: '#a78bfa',
  uppercase: true,
  letterSpacing: 1.5,
  fontFamily: undefined,
  fontWeightHeavy: '800',
  statusBarStyle: 'light-content',
  dynamicByCondition: false,
  ambient: false,
  decoration: 'retroSun',
  errorColor: '#ff6b9d',
  warningBg: 'rgba(255,224,102,0.12)',
  warningText: '#ffe066',
};

export const TERMINAL = {
  id: 'terminal',
  name: 'Terminal',
  swatch: '#00ff66',
  bg: '#000000',
  cardBg: 'rgba(0,255,102,0.06)',
  cardBgStrong: 'rgba(0,255,102,0.09)',
  cardBorder: '#00ff66',
  borderRadius: 2,
  cardBorderRadius: 2,
  borderWidth: 1,
  accent: '#00ff66',
  accent2: '#00ff66',
  onAccent: '#000000',
  textPrimary: '#00ff66',
  textSecondary: '#0ea35c',
  textMuted: '#0a6b3c',
  uppercase: true,
  letterSpacing: 1,
  fontFamily: 'monospace',
  fontWeightHeavy: '700',
  statusBarStyle: 'light-content',
  dynamicByCondition: false,
  ambient: false,
  decoration: 'cursor',
  errorColor: '#ff5555',
  warningBg: 'rgba(255,255,102,0.08)',
  warningText: '#ffff66',
};

export const NEWSPAPER = {
  id: 'newspaper',
  name: 'Newspaper',
  swatch: '#7a1f1f',
  bg: '#f4ecd8',
  cardBg: 'rgba(0,0,0,0.04)',
  cardBgStrong: 'rgba(0,0,0,0.05)',
  cardBorder: '#1a1a1a',
  borderRadius: 0,
  cardBorderRadius: 0,
  borderWidth: 1,
  accent: '#7a1f1f',
  accent2: '#1a1a1a',
  onAccent: '#f4ecd8',
  textPrimary: '#1a1a1a',
  textSecondary: '#4a4a4a',
  textMuted: '#6b6b6b',
  uppercase: true,
  letterSpacing: 0.5,
  fontFamily: undefined,
  fontWeightHeavy: '800',
  statusBarStyle: 'dark-content',
  dynamicByCondition: false,
  ambient: false,
  decoration: 'masthead',
  errorColor: '#7a1f1f',
  warningBg: 'rgba(122,31,31,0.08)',
  warningText: '#5a1414',
};

export const THEME_LIST = [SKYFOUNDRY, CLASSIC, RETRO_80S, TERMINAL, NEWSPAPER];

export const THEME_MAP = THEME_LIST.reduce((acc, t) => {
  acc[t.id] = t;
  return acc;
}, {});

export const DEFAULT_THEME_ID = SKYFOUNDRY.id;
