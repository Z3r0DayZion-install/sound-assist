import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';

// SkyClock — Sony Xperia-style home-screen widget: big time + date on top, weather
// summary below, on the Proof Foundry shell (Foundry Black surface, Receipt White
// time, Proof Teal temp).
// Note: Android only re-renders this every ~30 min in the background (OS minimum for
// updatePeriodMillis) or whenever the app itself calls requestWidgetUpdate — there's no
// way for a JS-rendered widget to tick a live clock the way the OS's own clock widget does.
const ICONS = {
  Clear: '☀️',
  Clouds: '☁️',
  Rain: '🌧️',
  Drizzle: '🌦️',
  Thunderstorm: '⛈️',
  Snow: '❄️',
  Mist: '🌫️',
  Fog: '🌫️',
  Haze: '🌫️',
};

export function ClockWeatherWidget({ snapshot }) {
  const now = new Date();
  const time = now.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  const date = now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  const temp = snapshot ? `${Math.round(snapshot.temp)}°${snapshot.unitSymbol || 'C'}` : '--°';
  const icon = (snapshot && ICONS[snapshot.condition]) || '🌡️';
  const place = snapshot?.locationLabel || 'Open app to load weather';

  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{
        height: 'match_parent',
        width: 'match_parent',
        backgroundColor: '#0B0F14ee',
        borderRadius: 24,
        padding: 16,
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <FlexWidget style={{ flexDirection: 'column' }}>
        <TextWidget text={time} style={{ fontSize: 32, color: '#F4F7F8', fontWeight: '300' }} />
        <TextWidget text={date} style={{ fontSize: 12, color: '#9AA7B2', marginTop: 2 }} />
      </FlexWidget>
      <FlexWidget style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TextWidget text={icon} style={{ fontSize: 22, marginRight: 8 }} />
        <TextWidget text={temp} style={{ fontSize: 22, color: '#00D1B2', fontWeight: '600' }} />
        <TextWidget text={place} style={{ fontSize: 11, color: '#9AA7B2', marginLeft: 8 }} />
      </FlexWidget>
    </FlexWidget>
  );
}
