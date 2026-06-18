function getShiftedDate(unixSeconds, timezoneOffsetSeconds = 0) {
  if (typeof unixSeconds !== 'number') return null;
  return new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
}

function getMonthDayKey(unixSeconds, timezoneOffsetSeconds = 0) {
  const date = getShiftedDate(unixSeconds, timezoneOffsetSeconds);
  if (!date) return null;
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${month}-${day}`;
}

const HISTORY_BY_DATE = {
  '01-12': {
    badge: 'ON THIS DATE',
    title: 'The Schoolhouse Blizzard turned a routine winter day into a survival story.',
    body: 'On January 12, 1888, the Schoolhouse Blizzard killed 235 people across the Plains, many of them children trying to make it home from school.',
    footer: 'Fast-moving cold shifts can be more dangerous than big snow totals alone.',
    widgetLine: '1888: the Schoolhouse Blizzard showed how fast winter can turn.',
  },
  '03-18': {
    badge: 'ON THIS DATE',
    title: 'Weather history remembers March 18 for the Tri-State Tornado.',
    body: 'On March 18, 1925, the deadliest tornado in U.S. history killed at least 695 people and tracked roughly 219 miles across Missouri, Illinois, and Indiana.',
    footer: 'Severe weather is often about setup, timing, and path more than headline size.',
    widgetLine: '1925: the Tri-State Tornado carved one of the longest tracks on record.',
  },
  '04-03': {
    badge: 'ON THIS DATE',
    title: 'April 3 is a reminder of how violent spring atmosphere can become.',
    body: 'The 1974 Super Outbreak produced 148 tornadoes across 13 states in about a day, making it one of the most significant tornado outbreaks on record.',
    footer: 'Spring instability can scale from ordinary warmth to historic storms very quickly.',
    widgetLine: '1974: the Super Outbreak unleashed 148 tornadoes across 13 states.',
  },
  '05-22': {
    badge: 'ON THIS DATE',
    title: 'This date carries one of the starkest tornado reminders in modern U.S. history.',
    body: 'On May 22, 2011, an EF5 tornado struck Joplin, Missouri, with winds over 200 mph and directly killed 158 people.',
    footer: 'When severe weather lines up, impact depends on place and timing as much as raw intensity.',
    widgetLine: '2011: the Joplin EF5 showed how destructive a single storm can be.',
  },
  '06-17': {
    badge: 'ON THIS DATE',
    title: 'June air can go from ordinary to chaotic in a hurry.',
    body: 'On June 17, 2010, Minnesota confirmed 48 tornadoes in a single day, a state record that showed how explosive late-spring setup can be.',
    footer: 'Warmth, moisture, and wind shear can turn a normal-looking day into a historic one.',
    widgetLine: '2010: Minnesota logged 48 tornadoes in one day, a state record.',
  },
  '07-10': {
    badge: 'ON THIS DATE',
    title: 'Heat history peaks here: July 10 is tied to Earth’s famous temperature benchmark.',
    body: 'On July 10, 1913, Death Valley recorded 134°F at Greenland Ranch, the highest surface air temperature recognized by the World Meteorological Organization.',
    footer: 'Extreme heat is not just hot weather; it changes hydration, pacing, and risk.',
    widgetLine: '1913: Death Valley hit 134°F, the best-known heat benchmark on record.',
  },
  '08-29': {
    badge: 'ON THIS DATE',
    title: 'Late August carries some of the most consequential hurricane history in the U.S.',
    body: 'Hurricane Katrina made Louisiana landfall on August 29, 2005, with estimated 125 mph winds before devastating the Gulf Coast.',
    footer: 'Tropical systems are remembered for surge and flooding as much as wind.',
    widgetLine: '2005: Katrina made Louisiana landfall and reshaped hurricane memory.',
  },
  '09-08': {
    badge: 'ON THIS DATE',
    title: 'September 8 is tied to the deadliest hurricane in U.S. history.',
    body: 'The Great Galveston Hurricane struck on September 8, 1900, as a Category 4 storm with a surge above 15 feet and roughly 8,000 deaths.',
    footer: 'Water is often the most consequential part of coastal weather.',
    widgetLine: '1900: Galveston was overwhelmed by a Category 4 storm and surge.',
  },
  '11-11': {
    badge: 'ON THIS DATE',
    title: 'November can flip the weather script faster than people expect.',
    body: 'The Armistice Day Storm of 1940 rapidly deepened on November 11, bringing blizzard conditions and 30 to 50 mph winds across parts of the Upper Midwest.',
    footer: 'Shoulder-season storms are dangerous because they arrive before people have shifted into winter mode.',
    widgetLine: '1940: the Armistice Day Storm turned a mild day into a blizzard.',
  },
};

const MONTH_STORIES = {
  0: {
    badge: 'SEASON SIGNAL',
    title: 'January weather is often about persistence, not drama.',
    body: 'Long nights let cold settle into roads, walls, and ground, so the day can stay colder than one bright hour suggests.',
    footer: 'Winter comfort is usually won with timing and layering.',
    widgetLine: 'January often stays colder than the midday sun makes it look.',
  },
  1: {
    badge: 'SEASON SIGNAL',
    title: 'February can feel sharper than the thermometer reads.',
    body: 'Dry air, low sun, and lingering cold ground can make short outdoor moments feel more exposed than the number suggests.',
    footer: 'This is the month where little wind shifts matter.',
    widgetLine: 'February often feels sharper than the forecast headline.',
  },
  2: {
    badge: 'SEASON SIGNAL',
    title: 'March is atmospheric tug-of-war season.',
    body: 'Cold air still has a seat at the table, but the strengthening sun starts feeding instability and bigger day-to-day swings.',
    footer: 'Spring starts as an argument before it becomes a season.',
    widgetLine: 'March is where winter and spring both try to win.',
  },
  3: {
    badge: 'SEASON SIGNAL',
    title: 'April is when daylight outruns the ground for a while.',
    body: 'The sun is getting stronger fast, but cool ground and passing fronts keep the atmosphere reactive and uneven.',
    footer: 'This is why April days can feel mixed even when the forecast looks simple.',
    widgetLine: 'April brings stronger sun but still-reactive air.',
  },
  4: {
    badge: 'SEASON SIGNAL',
    title: 'May is when the atmosphere starts holding more energy.',
    body: 'Warmer air can carry more water vapor, which is part of why late-spring storms can ramp up so quickly.',
    footer: 'Humidity is often the hidden fuel, not just the side effect.',
    widgetLine: 'May air can hold more moisture, which feeds stronger storms.',
  },
  5: {
    badge: 'SEASON SIGNAL',
    title: 'June weather is often built all afternoon before it says anything.',
    body: 'Long daylight heats surfaces for hours, so a calm morning can still grow into a punchy evening of showers, wind, or storm energy.',
    footer: 'Early summer rewards checking the trend, not just the current sky.',
    widgetLine: 'June often spends all day building toward the evening.',
  },
  6: {
    badge: 'SEASON SIGNAL',
    title: 'July is when body physics becomes part of the forecast.',
    body: 'Heat index matters because humid air slows how efficiently sweat cools you, which changes what the same temperature feels like.',
    footer: 'In midsummer, comfort is a weather metric too.',
    widgetLine: 'July comfort depends on humidity as much as the temperature.',
  },
  7: {
    badge: 'SEASON SIGNAL',
    title: 'August keeps summer power even as the days begin to shorten.',
    body: 'Oceans and pavement hold heat, so the season often feels mature and heavy even after the solstice is behind us.',
    footer: 'Stored heat gives late summer its own texture.',
    widgetLine: 'August stays strong because land and water keep their heat.',
  },
  8: {
    badge: 'SEASON SIGNAL',
    title: 'September is a month of cleaner mornings and faster evenings.',
    body: 'Longer nights help the air settle down, which is why cooler dawns, local fog, and bigger day-night swings start to show up again.',
    footer: 'Fall begins as a light change before it feels like a season change.',
    widgetLine: 'September brings cooler dawns and sharper nightfall.',
  },
  9: {
    badge: 'SEASON SIGNAL',
    title: 'October is a day-to-night contrast month.',
    body: 'The sun can still warm the afternoon, but earlier darkness lets temperatures fall with more urgency after sunset.',
    footer: 'October is where the extra layer starts earning its keep.',
    widgetLine: 'October often feels fine at noon and different by dusk.',
  },
  10: {
    badge: 'SEASON SIGNAL',
    title: 'November weather is all about transition speed.',
    body: 'The atmosphere starts acting more like winter even when the calendar still looks like fall, especially once wind and cloud cover get involved.',
    footer: 'This is a month for checking tonight, not just today.',
    widgetLine: 'November is when weather transitions start moving faster.',
  },
  11: {
    badge: 'SEASON SIGNAL',
    title: 'December has a quiet brightness that changes the whole feel of the day.',
    body: 'Low sun, long shadows, and reflective surfaces can make winter light feel crisp even when the air itself stays subdued.',
    footer: 'Winter atmosphere is as much about texture as temperature.',
    widgetLine: 'December light changes the mood of the forecast as much as the temperature.',
  },
};

function getConditionStory(current) {
  const condition = current.weather?.[0]?.main || 'Clear';
  const humidity = current.main?.humidity ?? 0;
  const tempC = current.main?.temp ?? 0;
  const wind = current.wind?.speed ?? 0;

  if (condition === 'Fog' || condition === 'Mist' || condition === 'Haze') {
    return {
      badge: 'SKY NOTE',
      title: 'Fog is a cloud that decided to reach the ground.',
      body: 'It forms when air near the surface cools enough for water vapor to condense into tiny droplets, which is why visibility becomes the real headline.',
      footer: 'Some weather is less about force and more about what it quietly changes.',
      widgetLine: 'Fog is basically cloud at street level, which is why visibility matters most.',
    };
  }

  if (condition === 'Rain' || condition === 'Drizzle') {
    return {
      badge: 'SKY NOTE',
      title: 'Rain often changes the feel of a place before it changes the totals.',
      body: 'Showers can pull cooler air downward and darken surfaces fast, so the world often feels different before the storm is technically over.',
      footer: 'Wet weather is partly a temperature story and partly a rhythm story.',
      widgetLine: 'Rain can cool the air and change the whole feel of the day quickly.',
    };
  }

  if (condition === 'Thunderstorm') {
    return {
      badge: 'SKY NOTE',
      title: 'Thunderstorms are the atmosphere spending stored energy all at once.',
      body: 'Warmth, moisture, and lift can sit in the background for hours, then release as lightning, wind, and sudden rain once the cap breaks.',
      footer: 'Stormy days are often decided long before the first rumble.',
      widgetLine: 'Storms are what happens when the atmosphere cashes in stored energy.',
    };
  }

  if (condition === 'Snow') {
    return {
      badge: 'SKY NOTE',
      title: 'Snow changes light, sound, and pace all at once.',
      body: 'Fresh snow reflects sunlight, softens sound, and changes traction, which is why snowy days feel different in more ways than just cold.',
      footer: 'Some conditions rewrite the whole environment, not just the temperature.',
      widgetLine: 'Snow changes light and traction, not just the temperature.',
    };
  }

  if (wind >= 8) {
    return {
      badge: 'SKY NOTE',
      title: 'Wind is the invisible part of weather people underdress for.',
      body: 'Moving air speeds heat loss from exposed skin, so a breezy day can feel underbuilt even when the forecast number seems mild.',
      footer: 'Wind rarely looks dramatic on-screen, but your body notices immediately.',
      widgetLine: 'Wind is often the reason a normal temperature stops feeling normal.',
    };
  }

  if (tempC >= 24 && humidity >= 70) {
    return {
      badge: 'SKY NOTE',
      title: 'Humidity makes warm weather feel heavier because your cooling system slows down.',
      body: 'Sweat works best when it can evaporate freely. When the air is already holding a lot of moisture, that relief comes more slowly.',
      footer: 'This is why some warm days feel easy and others feel sticky and expensive.',
      widgetLine: 'Humidity changes how efficiently your body can cool itself.',
    };
  }

  if (condition === 'Clouds') {
    return {
      badge: 'SKY NOTE',
      title: 'Cloudy days often feel steadier because they flatten the extremes.',
      body: 'Cloud cover blocks part of the daytime heating and also slows nighttime cooling, which smooths the curve of the day.',
      footer: 'Clouds don’t just dim the sky; they reshape the whole temperature arc.',
      widgetLine: 'Cloud cover tends to flatten the highs and lows of the day.',
    };
  }

  return {
    badge: 'SKY NOTE',
    title: 'Clear weather still has a story.',
    body: 'A clean sky means sunlight reaches you efficiently by day, but heat also escapes more easily after sunset, so calm weather can still swing more than people expect.',
    footer: 'Fair weather is still active weather if you stay with it long enough.',
    widgetLine: 'Clear skies often mean bigger swings between daytime and evening feel.',
  };
}

export function getSkyStory(current, timezoneOffsetSeconds = 0) {
  if (!current) return null;

  const timestamp = current.dt || Math.floor(Date.now() / 1000);
  const key = getMonthDayKey(timestamp, timezoneOffsetSeconds);
  if (key && HISTORY_BY_DATE[key]) {
    return HISTORY_BY_DATE[key];
  }

  const date = getShiftedDate(timestamp, timezoneOffsetSeconds);
  if (!date) {
    return getConditionStory(current);
  }

  const condition = current.weather?.[0]?.main || 'Clear';
  const humidity = current.main?.humidity ?? 0;
  const tempC = current.main?.temp ?? 0;
  const wind = current.wind?.speed ?? 0;
  const shouldUseConditionStory =
    ['Fog', 'Mist', 'Haze', 'Rain', 'Drizzle', 'Thunderstorm', 'Snow'].includes(condition) ||
    wind >= 8 ||
    (tempC >= 24 && humidity >= 70);

  if (shouldUseConditionStory) {
    return getConditionStory(current);
  }

  return MONTH_STORIES[date.getUTCMonth()] || getConditionStory(current) || null;
}
