import React from 'react';
import { FlexWidget, TextWidget, SvgWidget } from 'react-native-android-widget';
import { BRAND, PROOF_PALETTE } from '../brand';

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function titleCase(text = '') {
  return text.replace(/\b\w/g, (match) => match.toUpperCase());
}

function getWeatherCityHour(snapshot) {
  if (!snapshot?.observedAt || typeof snapshot.timezoneOffsetSeconds !== 'number') {
    return new Date().getHours();
  }
  return new Date(snapshot.observedAt + snapshot.timezoneOffsetSeconds * 1000).getUTCHours();
}

function getPalette(snapshot) {
  const condition = snapshot?.condition || 'Clear';
  const temp = Number(snapshot?.temp ?? 0);
  const cityHour = getWeatherCityHour(snapshot);
  const isNight = cityHour < 6 || cityHour >= 20;
  const isWarm = temp >= 24;
  const isCold = temp <= 4;

  const base = {
    isNight,
    bgTop: isNight ? '#101726' : '#13212E',
    bgBottom: isNight ? PROOF_PALETTE.foundryBlack : '#0D141D',
    cardLine: 'rgba(244, 247, 248, 0.10)',
    textPrimary: PROOF_PALETTE.receiptWhite,
    textSecondary: 'rgba(244, 247, 248, 0.72)',
    textTertiary: 'rgba(244, 247, 248, 0.5)',
    good: PROOF_PALETTE.proofTeal,
    warn: PROOF_PALETTE.sunOrange,
    risk: PROOF_PALETTE.warningRed,
  };

  if (condition === 'Rain' || condition === 'Drizzle' || condition === 'Thunderstorm') {
    return {
      ...base,
      accent: '#57B8FF',
      accentSoft: '#84D4FF',
      sceneGlow: 'rgba(87, 184, 255, 0.18)',
      bgTop: isNight ? '#0E1A27' : '#112638',
      bgBottom: isNight ? '#09111A' : '#0A1722',
      chipBg: 'rgba(87, 184, 255, 0.12)',
    };
  }

  if (condition === 'Snow') {
    return {
      ...base,
      accent: '#CFE8FF',
      accentSoft: '#F4F9FF',
      sceneGlow: 'rgba(207, 232, 255, 0.18)',
      bgTop: isNight ? '#142031' : '#20364B',
      bgBottom: isNight ? '#0B121C' : '#0E1821',
      chipBg: 'rgba(207, 232, 255, 0.12)',
    };
  }

  if (condition === 'Clouds' || condition === 'Mist' || condition === 'Fog' || condition === 'Haze') {
    return {
      ...base,
      accent: isNight ? '#B8C7D9' : '#D7E2ED',
      accentSoft: isNight ? '#E6EEF7' : '#F4F7F8',
      sceneGlow: 'rgba(214, 226, 237, 0.14)',
      bgTop: isNight ? '#171D28' : '#273241',
      bgBottom: isNight ? '#0C1117' : '#121A22',
      chipBg: 'rgba(244, 247, 248, 0.08)',
    };
  }

  if (isWarm) {
    return {
      ...base,
      accent: PROOF_PALETTE.sunOrange,
      accentSoft: PROOF_PALETTE.sunGold,
      sceneGlow: 'rgba(255, 159, 67, 0.18)',
      bgTop: isNight ? '#231B16' : '#352317',
      bgBottom: isNight ? '#0E0D0C' : '#14100C',
      chipBg: 'rgba(255, 159, 67, 0.12)',
    };
  }

  if (isCold) {
    return {
      ...base,
      accent: PROOF_PALETTE.skyCyan,
      accentSoft: '#A9EAFF',
      sceneGlow: 'rgba(69, 200, 255, 0.16)',
      bgTop: isNight ? '#10202B' : '#143142',
      bgBottom: isNight ? '#091118' : '#0B1720',
      chipBg: 'rgba(69, 200, 255, 0.12)',
    };
  }

  return {
    ...base,
    accent: PROOF_PALETTE.sunGold,
    accentSoft: PROOF_PALETTE.skyCyan,
    sceneGlow: 'rgba(255, 226, 122, 0.16)',
    chipBg: 'rgba(255, 226, 122, 0.10)',
  };
}

function getFreshnessLabel(updatedAt) {
  if (!updatedAt) return 'Waiting for weather';
  const ageMinutes = Math.max(0, Math.round((Date.now() - updatedAt) / 60000));
  if (ageMinutes < 1) return 'Updated now';
  if (ageMinutes < 60) return `${ageMinutes}m ago`;
  const ageHours = Math.round(ageMinutes / 60);
  return `${ageHours}h ago`;
}

function getPlannerState(snapshot, palette) {
  const best = snapshot?.bestWindow;
  if (!best) {
    return {
      badge: 'OPEN APP',
      detail: 'Load weather to plan your day',
      color: palette.accent,
    };
  }

  if (best.isNow && best.score >= 72) {
    return {
      badge: 'GOOD NOW',
      detail: `${best.temp}° with the best outdoor window right now`,
      color: palette.good,
    };
  }

  if (best.pop >= 45) {
    return {
      badge: `BEST ${best.label.toUpperCase()}`,
      detail: 'Later has the safest rain window',
      color: palette.warn,
    };
  }

  if (best.score < 55) {
    return {
      badge: `PLAN ${best.label.toUpperCase()}`,
      detail: 'Conditions improve later',
      color: palette.warn,
    };
  }

  return {
    badge: `BEST ${best.label.toUpperCase()}`,
    detail: `${best.temp}° with calmer, easier conditions`,
    color: palette.accent,
  };
}

function getCellTone(entry, palette) {
  if (!entry) return palette.chipBg;
  if ((entry.pop || 0) >= 60) return 'rgba(229, 72, 77, 0.16)';
  if (entry.condition === 'Rain' || entry.condition === 'Drizzle' || entry.condition === 'Thunderstorm') {
    return 'rgba(87, 184, 255, 0.16)';
  }
  if (entry.condition === 'Snow') return 'rgba(207, 232, 255, 0.16)';
  return palette.chipBg;
}

function getSkySceneSvg(snapshot, palette) {
  const condition = snapshot?.condition || 'Clear';
  const isNight = palette.isNight;
  const sunFill = isNight ? '#D6E7FF' : palette.accentSoft;
  const horizon = palette.accent;
  const cloud = isNight ? 'rgba(244,247,248,0.76)' : 'rgba(244,247,248,0.88)';
  const rain = '#67C6FF';
  const glow = palette.sceneGlow;

  const clearOrb = isNight
    ? `<circle cx="74" cy="26" r="11" fill="${sunFill}" />
       <circle cx="79" cy="22" r="11" fill="${palette.bgTop}" opacity="0.55" />`
    : `<circle cx="74" cy="26" r="11" fill="${sunFill}" />`;

  const cloudShape = `
    <path d="M28 52c0-8 6-14 14-14 2 0 4 .4 5.8 1.2C50.7 33.5 56.3 30 63 30c9.9 0 18 8.1 18 18v.4c5.3.9 9 5.1 9 10.6C90 65 84.6 70 78 70H38c-8 0-14-5.9-14-13.1 0-2 .5-3.4 4-4.9Z"
      fill="${cloud}" />`;

  const rainLines = `
    <path d="M46 75l-4 8" stroke="${rain}" stroke-width="3" stroke-linecap="round" />
    <path d="M60 75l-4 8" stroke="${rain}" stroke-width="3" stroke-linecap="round" />
    <path d="M74 75l-4 8" stroke="${rain}" stroke-width="3" stroke-linecap="round" />`;

  const snowMarks = `
    <text x="45" y="84" font-size="9" fill="${palette.accentSoft}">*</text>
    <text x="59" y="84" font-size="9" fill="${palette.accentSoft}">*</text>
    <text x="73" y="84" font-size="9" fill="${palette.accentSoft}">*</text>`;

  const stormMarks = `
    <path d="M58 74l8-10h-7l5-9" stroke="${PROOF_PALETTE.sunGold}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" />`;

  const mistBand = `
    <path d="M26 47h46" stroke="${palette.accentSoft}" stroke-width="3" stroke-linecap="round" opacity=".7" />
    <path d="M34 55h44" stroke="${palette.accentSoft}" stroke-width="3" stroke-linecap="round" opacity=".55" />
    <path d="M24 63h42" stroke="${palette.accentSoft}" stroke-width="3" stroke-linecap="round" opacity=".45" />`;

  const conditionLayer =
    condition === 'Rain' || condition === 'Drizzle'
      ? `${cloudShape}${rainLines}`
      : condition === 'Thunderstorm'
        ? `${cloudShape}${stormMarks}${rainLines}`
        : condition === 'Snow'
          ? `${cloudShape}${snowMarks}`
          : condition === 'Clouds'
            ? cloudShape
            : condition === 'Mist' || condition === 'Fog' || condition === 'Haze'
              ? mistBand
              : clearOrb;

  return `
    <svg width="108" height="108" viewBox="0 0 108 108" xmlns="http://www.w3.org/2000/svg">
      <circle cx="54" cy="54" r="48" fill="${glow}" />
      <path d="M14 78c18-12 31-18 40-18 7 0 13 2 19 6 7 4 13 6 21 6" stroke="${horizon}" stroke-width="4" stroke-linecap="round" fill="none" />
      <path d="M42 80c4 0 8 3 10 7 3-5 6-8 10-11" stroke="${PROOF_PALETTE.proofTeal}" stroke-width="4" stroke-linecap="round" fill="none" />
      <circle cx="69" cy="76" r="3" fill="${PROOF_PALETTE.proofTeal}" />
      ${conditionLayer}
    </svg>`;
}

export function ClockWeatherWidget({ snapshot }) {
  const now = new Date();
  const time = now.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  const date = now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  const temp = snapshot ? `${Math.round(snapshot.temp)}°${snapshot.unitSymbol || 'C'}` : '--°';
  const place = snapshot?.locationLabel || 'Open app to load weather';
  const conditionText = snapshot?.conditionDetail
    ? titleCase(snapshot.conditionDetail)
    : 'Weather ready';
  const palette = getPalette(snapshot);
  const planner = getPlannerState(snapshot, palette);
  const freshness = getFreshnessLabel(snapshot?.updatedAt);
  const preview = snapshot?.hourlyPreview?.slice(0, 3) || [];
  const storyBadge = snapshot?.storyBadge || BRAND.tagline;
  const storyLine = snapshot?.storyLine || null;

  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{
        height: 'match_parent',
        width: 'match_parent',
        backgroundGradient: {
          from: palette.bgTop,
          to: palette.bgBottom,
          orientation: 'TL_BR',
        },
        borderRadius: 28,
        padding: 14,
        borderWidth: 1,
        borderColor: palette.cardLine,
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <FlexWidget style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <FlexWidget style={{ flexDirection: 'column', flex: 1 }}>
          <TextWidget
            text="SKYFOUNDRY"
            style={{ fontSize: 10, color: palette.accent, fontWeight: '700', letterSpacing: 0.7 }}
          />
          <TextWidget
            text={place}
            style={{ fontSize: 11, color: palette.textSecondary, marginTop: 2 }}
            maxLines={1}
            truncate="END"
          />
        </FlexWidget>
        <TextWidget text={freshness} style={{ fontSize: 10, color: palette.textTertiary }} />
      </FlexWidget>

      <FlexWidget style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
        <FlexWidget style={{ flexDirection: 'column', flex: 1, paddingRight: 8 }}>
          <TextWidget
            text={time}
            style={{ fontSize: 28, color: palette.textPrimary, fontWeight: '300' }}
          />
          <TextWidget text={date} style={{ fontSize: 11, color: palette.textSecondary, marginTop: 1 }} />
          <TextWidget
            text={temp}
            style={{ fontSize: 26, color: palette.accent, fontWeight: '700', marginTop: 6 }}
          />
          <TextWidget
            text={conditionText}
            style={{ fontSize: 11, color: palette.textSecondary, marginTop: 2 }}
            maxLines={1}
            truncate="END"
          />
        </FlexWidget>
        <SvgWidget
          svg={getSkySceneSvg(snapshot, palette)}
          style={{ width: 96, height: 96 }}
        />
      </FlexWidget>

      <FlexWidget
        style={{
          flexDirection: 'column',
          backgroundColor: 'rgba(244, 247, 248, 0.04)',
          borderRadius: 18,
          padding: 10,
          borderWidth: 1,
          borderColor: palette.cardLine,
          marginTop: 4,
        }}
      >
        <FlexWidget style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <TextWidget
            text={planner.badge}
            style={{ fontSize: 11, color: planner.color, fontWeight: '700' }}
          />
          <TextWidget text={storyBadge} style={{ fontSize: 9, color: palette.textTertiary }} maxLines={1} truncate="END" />
        </FlexWidget>
        <TextWidget
          text={planner.detail}
          style={{ fontSize: 10, color: palette.textSecondary, marginTop: 2 }}
          maxLines={1}
          truncate="END"
        />
        {storyLine ? (
          <TextWidget
            text={storyLine}
            style={{ fontSize: 9, color: palette.textTertiary, marginTop: 3 }}
            maxLines={1}
            truncate="END"
          />
        ) : null}
      </FlexWidget>

      <FlexWidget style={{ flexDirection: 'row', flexGap: 6, marginTop: 8 }}>
        {preview.length
          ? preview.map((entry) => (
              <FlexWidget
                key={`${entry.label}-${entry.temp}`}
                style={{
                  flex: 1,
                  backgroundColor: getCellTone(entry, palette),
                  borderRadius: 14,
                  paddingVertical: 7,
                  paddingHorizontal: 8,
                  borderWidth: 1,
                  borderColor: 'rgba(244, 247, 248, 0.08)',
                }}
              >
                <TextWidget text={entry.label} style={{ fontSize: 10, color: palette.textTertiary }} />
                <TextWidget
                  text={`${Math.round(entry.temp)}°`}
                  style={{ fontSize: 14, color: palette.textPrimary, fontWeight: '700', marginTop: 1 }}
                />
                <TextWidget
                  text={entry.pop ? `${entry.pop}% rain` : titleCase(entry.condition)}
                  style={{ fontSize: 9, color: palette.textSecondary, marginTop: 2 }}
                  maxLines={1}
                  truncate="END"
                />
              </FlexWidget>
            ))
          : (
            <FlexWidget
              style={{
                width: 'match_parent',
                backgroundColor: palette.chipBg,
                borderRadius: 14,
                paddingVertical: 8,
                paddingHorizontal: 10,
              }}
            >
              <TextWidget text="Open SkyFoundry to load your weather plan" style={{ fontSize: 10, color: palette.textSecondary }} />
            </FlexWidget>
          )}
      </FlexWidget>
    </FlexWidget>
  );
}
