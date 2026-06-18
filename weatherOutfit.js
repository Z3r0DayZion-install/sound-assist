function getBaseLook(tempC) {
  if (tempC <= 0) {
    return {
      emoji: '🧥',
      headline: 'Bundle up from the start.',
      layers: ['Thermal base', 'Heavy coat', 'Warm hat'],
      footwear: 'Insulated boots',
    };
  }
  if (tempC <= 10) {
    return {
      emoji: '🧣',
      headline: 'Cold enough to dress with intent.',
      layers: ['Long sleeves', 'Warm coat', 'Scarf'],
      footwear: 'Closed shoes or boots',
    };
  }
  if (tempC <= 16) {
    return {
      emoji: '🧥',
      headline: 'Light jacket weather.',
      layers: ['T-shirt or knit', 'Jacket or hoodie'],
      footwear: 'Sneakers or casual shoes',
    };
  }
  if (tempC <= 21) {
    return {
      emoji: '👕',
      headline: 'Easy layers win today.',
      layers: ['Breathable top', 'Light overshirt'],
      footwear: 'Sneakers',
    };
  }
  if (tempC <= 27) {
    return {
      emoji: '👟',
      headline: 'You can keep it light.',
      layers: ['T-shirt', 'Optional light layer for indoors'],
      footwear: 'Sneakers or sandals',
    };
  }
  return {
    emoji: '🩳',
    headline: 'Dress for heat, not style points.',
    layers: ['Breathable top', 'Shorts or light pants'],
    footwear: 'Light shoes or sandals',
  };
}

function addUnique(list, value) {
  if (value && !list.includes(value)) {
    list.push(value);
  }
}

export function getOutfitSuggestion(tempC, condition, windSpeed, hourlySlots = []) {
  if (tempC == null) return null;

  const base = getBaseLook(tempC);
  const extras = [];
  const slots = hourlySlots || [];
  const maxPop = Math.max(0, ...slots.map((slot) => slot.pop || 0));
  const tempSwing = slots.length
    ? Math.max(...slots.map((slot) => slot.temp)) - Math.min(...slots.map((slot) => slot.temp))
    : 0;
  const laterRain = condition !== 'Rain' && condition !== 'Drizzle' && condition !== 'Thunderstorm' && maxPop >= 0.45;
  let footwear = base.footwear;
  let laterNote = '';

  if (condition === 'Rain' || condition === 'Drizzle' || condition === 'Thunderstorm' || laterRain) {
    addUnique(extras, 'Umbrella');
    addUnique(extras, 'Light shell');
    footwear = 'Shoes with grip';
    laterNote = laterRain
      ? `It starts fairly manageable, but rain chances climb to ${Math.round(maxPop * 100)}% later.`
      : 'Keep your outer layer handy because the wet pattern could come and go.';
  }

  if (condition === 'Snow') {
    addUnique(extras, 'Gloves');
    addUnique(extras, 'Weatherproof layer');
    footwear = 'Waterproof boots';
    laterNote = 'Cold surfaces and slush will matter more than the forecast headline.';
  }

  if (condition === 'Clear' || condition === 'Clouds') {
    addUnique(extras, 'Sunglasses');
  }

  if (windSpeed >= 8) {
    addUnique(extras, 'Windproof layer');
    laterNote = laterNote || 'The wind will make exposed moments feel cooler than the number suggests.';
  }

  if (tempC >= 27) {
    addUnique(extras, 'Water bottle');
    addUnique(extras, 'Shade-friendly hat');
    laterNote = laterNote || 'The comfortable move is lighter fabric and slower pacing in the warmest stretch.';
  }

  if (tempSwing >= 6) {
    addUnique(base.layers, 'Packable extra layer');
    laterNote = laterNote || 'The day swings enough that one removable layer will earn its keep.';
  }

  if (!laterNote) {
    laterNote = 'This should stay pretty wearable without much mid-day adjustment.';
  }

  return {
    emoji: base.emoji,
    headline: base.headline,
    layers: base.layers,
    footwear,
    extras,
    laterNote,
  };
}
