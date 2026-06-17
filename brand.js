// SkyFoundry brand constants — the single source of truth for product/parent
// identity strings and the Proof Foundry parent palette. Import from here instead
// of hardcoding brand text or parent colors anywhere in the app.
//
// SkyFoundry is the product. The Proof Foundry is the parent software studio.
// Never rename the app to "The Proof Foundry" — it's the house, not the product.
export const BRAND = {
  appName: 'SkyFoundry',
  parentLine: 'by The Proof Foundry',
  lockup: 'SkyFoundry by The Proof Foundry',
  tagline: 'Weather that plans your day.',
  studioTagline: 'Proof-first software forged for builders.',
  parent: 'The Proof Foundry',
  forgedBy: 'Forged by The Proof Foundry',
  widgetName: 'SkyClock',
  androidPackage: 'com.prooffoundry.skyfoundry',
  slug: 'skyfoundry',
  version: '1.0.0',
};

// The Proof Foundry parent palette (from the brand guide). This is the shell the
// product sits inside: Foundry Black surfaces, Iron Gray panels, Proof Teal for
// verified/primary states, Receipt White text, Stamp Gold for premium highlights.
// SkyFoundry's weather-driven accent colors layer on top of this shell — see the
// SkyFoundry skin in uiThemes.js, which keeps this background fixed while letting
// only the accent track the current weather.
export const PROOF_PALETTE = {
  foundryBlack: '#0B0F14', // backgrounds, headers, premium surfaces
  ironGray: '#1C232B', // panels, cards, app chrome
  proofTeal: '#00D1B2', // primary actions, verified states, highlights
  receiptWhite: '#F4F7F8', // text, document surfaces
  skyCyan: '#45C8FF', // cool weather accent (clear sky / rain highlights)
  sunGold: '#FFE27A', // warm highlight, premium stamp
  sunOrange: '#FF9F43', // warm weather accent (sun / heat)
  warningRed: '#E5484D', // alerts, high heat, failed verification
};

// Logo direction: a dark rounded-square weather badge — Foundry Black field, a
// sun disk on a horizon, a cloud line, and a route curve that doubles as a subtle
// checkmark, with a small Proof Teal accent. Reads as sun/cloud = weather,
// route = travel/planning, checkmark = proof/confidence, dark shell = The Proof
// Foundry. Premium daily instrument, not a cartoon cloud. Source: assets/skyfoundry-mark.svg.
export const LOGO = {
  shape: 'rounded-square badge',
  field: PROOF_PALETTE.foundryBlack,
  accent: PROOF_PALETTE.proofTeal,
  elements: ['sun disk', 'horizon', 'cloud line', 'route curve / checkmark'],
};
