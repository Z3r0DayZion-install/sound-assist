// Shared helper for the per-theme "label" text treatment — letter spacing,
// monospace font on Terminal, all-caps on 80s Weather/Newspaper. This exact
// object was being hand-copied into every card/control component; pulling it
// into one place means a future tweak (or a 5th skin) only needs one edit.
//
// Deliberately omits `textTransform` entirely when the theme doesn't ask for
// uppercase (rather than setting it to 'none') so a component's own
// "capitalize" StyleSheet rule isn't clobbered by style-array flattening.
export function getLabelStyle(theme) {
  const t = theme || {};
  return {
    letterSpacing: t.letterSpacing || 0,
    fontFamily: t.fontFamily,
    ...(t.uppercase ? { textTransform: 'uppercase' } : {}),
  };
}
