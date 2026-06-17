// Maps current temperature/condition/wind to a plain-language outfit suggestion.
const OUTFITS = [
  { max: 0, label: 'Heavy coat, gloves & a hat', emoji: '🧥' },
  { max: 10, label: 'Warm coat and a scarf', emoji: '🧣' },
  { max: 16, label: 'Jacket or hoodie', emoji: '🧥' },
  { max: 21, label: 'Light layers, maybe a sweater', emoji: '👕' },
  { max: 27, label: 'T-shirt and shorts', emoji: '👟' },
  { max: Infinity, label: 'Light, breathable clothing — stay hydrated', emoji: '🩳' },
];

export function getOutfitSuggestion(tempC, condition, windSpeed) {
  const base = OUTFITS.find((o) => tempC <= o.max) || OUTFITS[OUTFITS.length - 1];
  const notes = [];

  if (condition === 'Rain' || condition === 'Drizzle' || condition === 'Thunderstorm') {
    notes.push('grab an umbrella or raincoat ☔');
  }
  if (condition === 'Snow') {
    notes.push('waterproof boots recommended ❄️');
  }
  if (windSpeed >= 8) {
    notes.push("it's windy — something windproof helps");
  }

  return { emoji: base.emoji, label: base.label, note: notes.join('; ') };
}
