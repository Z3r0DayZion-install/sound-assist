export function getConditionInsight(current, hourlySlots = []) {
  if (!current) return null;

  const condition = current.weather?.[0]?.main || 'Clear';
  const description = current.weather?.[0]?.description || condition.toLowerCase();
  const humidity = current.main?.humidity ?? 0;
  const tempC = current.main?.temp ?? 0;
  const wind = Math.max(current.wind?.speed ?? 0, ...hourlySlots.map((slot) => slot.wind || 0));

  if (humidity >= 75 && tempC >= 20) {
    return {
      title: 'Why it feels heavier',
      fact: 'Humid air slows sweat evaporation, so your body cools less efficiently.',
      meaning: 'Shade and lighter fabrics will feel better than the raw temperature suggests.',
    };
  }

  if (wind >= 8 && tempC <= 14) {
    return {
      title: 'Why it feels sharper',
      fact: 'Wind speeds heat loss from exposed skin, which is why breezy cool days bite harder.',
      meaning: 'A light layer can feel underpowered once you are moving around outside.',
    };
  }

  if (condition === 'Thunderstorm') {
    return {
      title: 'Why thunder lags behind lightning',
      fact: 'You see lightning first because light travels much faster than sound.',
      meaning: 'When storms are nearby, indoor timing matters more than the headline temperature.',
    };
  }

  if (condition === 'Rain' || condition === 'Drizzle') {
    return {
      title: 'What rain changes',
      fact: 'Falling rain often drags cooler air downward, which is why showers can freshen the air fast.',
      meaning: 'It may feel better after the wettest stretch, even before the sky fully clears.',
    };
  }

  if (condition === 'Snow') {
    return {
      title: 'Why bright snow feels intense',
      fact: 'Fresh snow reflects a lot of sunlight back upward.',
      meaning: 'Even cold days can feel visually bright, so sunglasses still help.',
    };
  }

  if (condition === 'Mist' || condition === 'Fog' || condition === 'Haze') {
    return {
      title: `What ${description} usually means`,
      fact: 'Fog and mist form when air cools enough for water vapor to condense into tiny droplets near the ground.',
      meaning: 'Visibility and dampness matter more than the icon alone suggests.',
    };
  }

  if (condition === 'Clouds') {
    return {
      title: 'Why cloudy days feel steadier',
      fact: 'Cloud cover tends to flatten the day by blocking some daytime heating and some nighttime cooling.',
      meaning: 'Expect fewer sharp swings than on a bright clear day.',
    };
  }

  return {
    title: 'Why clear weather still changes fast',
    fact: 'Clear skies let strong sun through by day, but they also let heat escape faster after sunset.',
    meaning: 'Layers are easier to remove than replace on days like this.',
  };
}
