import { THEME_MAP, DEFAULT_THEME_ID } from './uiThemes';
import { getTheme as getConditionTheme } from './weatherTheme';

// Resolves the user's chosen UI theme into a final token object. For the
// Classic theme this blends in the existing weather-condition-based bg/accent
// (rain looks different from sun); the other skins keep their own fixed
// nostalgic palette no matter what the weather is doing.
//
// `dynamicBg: false` (used by the SkyFoundry skin) is a middle ground: the
// Proof Foundry shell background stays put so the app always reads as a Proof
// Foundry product, while only the accent tracks the current weather — weather
// color as a product accent, not as the whole surface.
export function getActiveTheme(themeId, condition) {
  const base = THEME_MAP[themeId] || THEME_MAP[DEFAULT_THEME_ID];
  if (base.dynamicByCondition) {
    // Until weather has loaded (condition unknown), keep the theme's own palette so
    // the SkyFoundry shell shows its Proof Teal accent at rest instead of the legacy
    // default-condition blue. Once a real condition arrives, the accent tracks it.
    if (!condition) return base;
    const conditionTheme = getConditionTheme(condition);
    const keepShell = base.dynamicBg === false;
    return {
      ...base,
      bg: keepShell ? base.bg : conditionTheme.bg,
      accent: conditionTheme.accent,
      accent2: keepShell ? base.accent2 : conditionTheme.accent,
    };
  }
  return base;
}
