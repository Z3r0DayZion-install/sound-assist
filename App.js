import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Animated,
  Easing,
} from 'react-native';
import * as Location from 'expo-location';
import { requestWidgetUpdate } from 'react-native-android-widget';
import SearchBar from './SearchBar';
import AppHeader from './AppHeader';
import SettingsSheet from './SettingsSheet';
import CurrentWeather from './CurrentWeather';
import ForecastList from './ForecastList';
import TempChart from './TempChart';
import HourlyForecast from './HourlyForecast';
import OutfitSuggestion from './OutfitSuggestion';
import DayPlannerCard from './DayPlannerCard';
import DayTimelineCard from './DayTimelineCard';
import DaySummaryCard from './DaySummaryCard';
import AirQualityCard from './AirQualityCard';
import WeatherAmbient from './WeatherAmbient';
import { ClockWeatherWidget } from './widgets/ClockWeatherWidget';
import { getCurrentWeather, getForecast, getAirQuality, geocodeCity } from './weatherApi';
import { groupForecastByDay, getHourlySlots, formatRelativeTime } from './weatherHelpers';
import { getActiveTheme } from './themeEngine';
import { DEFAULT_THEME_ID } from './uiThemes';
import { saveWidgetSnapshot } from './widgetStorage';
import { saveWeatherCache, loadWeatherCache } from './weatherCache';
import { loadUnit, saveUnit } from './unitStorage';
import { loadThemeId, saveThemeId } from './themeStorage';
import { displayTemp, unitSymbol } from './unitConversion';
import {
  setupWeatherNotificationChannel,
  requestNotificationPermission,
  updateWeatherNotification,
} from './weatherNotification';
import { OPENWEATHER_API_KEY, UNITS } from './config';
import { BRAND } from './brand';

// Builds the small payload shared by the home-screen widget and the persistent
// notification, converting to the user's current display unit at the moment it's built.
function buildSnapshot(currentData, label, unit) {
  return {
    temp: displayTemp(currentData.main.temp, unit),
    unitSymbol: unitSymbol(unit),
    condition: currentData.weather[0].main,
    locationLabel: label || currentData.name,
    updatedAt: Date.now(),
  };
}

export default function App() {
  const [current, setCurrent] = useState(null);
  const [forecastDays, setForecastDays] = useState([]);
  const [hourlySlots, setHourlySlots] = useState([]);
  const [timelineSlots, setTimelineSlots] = useState([]);
  const [airQuality, setAirQuality] = useState(null);
  const [locationLabel, setLocationLabel] = useState('');
  const [unit, setUnit] = useState(UNITS);
  const [uiThemeId, setUiThemeId] = useState(DEFAULT_THEME_ID);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [isOffline, setIsOffline] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [searchVisible, setSearchVisible] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);

  const apiKeyMissing = !OPENWEATHER_API_KEY || OPENWEATHER_API_KEY === 'YOUR_API_KEY_HERE';
  const theme = getActiveTheme(uiThemeId, current?.weather?.[0]?.main);
  const contentAnim = useRef(new Animated.Value(0)).current;

  const loadWeather = useCallback(async (lat, lon, label) => {
    setError(null);
    const [currentData, forecastData] = await Promise.all([
      getCurrentWeather(lat, lon),
      getForecast(lat, lon),
    ]);
    const days = groupForecastByDay(forecastData.list);
    const hourly = getHourlySlots(forecastData.list);
    const timeline = getHourlySlots(forecastData.list, 16);

    let aqi = null;
    try {
      // Air quality is a bonus card, not core data — a failure here (rare, but
      // possible for a brand-new key) shouldn't take down the rest of the load.
      aqi = await getAirQuality(lat, lon);
    } catch (e) {
      aqi = null;
    }

    const resolvedLabel = label || currentData.name;
    setCurrent(currentData);
    setForecastDays(days);
    setHourlySlots(hourly);
    setTimelineSlots(timeline);
    setAirQuality(aqi);
    setLocationLabel(label);
    setIsOffline(false);
    setLastUpdated(Date.now());

    await saveWeatherCache({
      current: currentData,
      forecastDays: days,
      hourlySlots: hourly,
      timelineSlots: timeline,
      airQuality: aqi,
      locationLabel: resolvedLabel,
    });
  }, []);

  // Hydrates from the last successfully cached weather when a fetch fails (no
  // network, GPS denied, API hiccup) instead of just showing a bare error screen.
  const hydrateFromCacheOrError = async (err) => {
    const cached = await loadWeatherCache();
    if (cached) {
      setCurrent(cached.current);
      setForecastDays(cached.forecastDays);
      setHourlySlots(cached.hourlySlots);
      setTimelineSlots(cached.timelineSlots);
      setAirQuality(cached.airQuality || null);
      setLocationLabel(cached.locationLabel);
      setIsOffline(true);
      setLastUpdated(cached.cachedAt);
      setError(null);
    } else {
      setError(err.message);
    }
  };

  useEffect(() => {
    setupWeatherNotificationChannel();
    requestNotificationPermission();
  }, []);

  // Load the user's saved °C/°F preference once on launch.
  useEffect(() => {
    loadUnit().then((saved) => {
      if (saved) setUnit(saved);
    });
  }, []);

  // Load the user's saved UI skin (Classic, 80s Weather, Terminal, Newspaper) once on launch.
  useEffect(() => {
    loadThemeId().then((saved) => {
      if (saved) setUiThemeId(saved);
    });
  }, []);

  // Keeps the home-screen widget and the persistent notification in sync with
  // whatever's on screen — runs after every successful load AND whenever the user
  // flips the unit toggle (no network call needed, just re-converts and re-renders).
  useEffect(() => {
    if (!current) return;
    const snapshot = buildSnapshot(current, locationLabel, unit);
    saveWidgetSnapshot(snapshot);
    requestWidgetUpdate({
      widgetName: BRAND.widgetName,
      renderWidget: () => <ClockWeatherWidget snapshot={snapshot} />,
    }).catch(() => {
      // widget not available in this environment (e.g. Expo Go) — ignore
    });
    updateWeatherNotification(snapshot);
  }, [current, locationLabel, unit]);

  const handleUnitChange = (newUnit) => {
    setUnit(newUnit);
    saveUnit(newUnit);
  };

  const handleThemeChange = (themeId) => {
    setUiThemeId(themeId);
    saveThemeId(themeId);
  };

  // Fade + slide the content in once the first load (or a search) finishes.
  useEffect(() => {
    if (!loading) {
      contentAnim.setValue(0);
      Animated.timing(contentAnim, {
        toValue: 1,
        duration: 450,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    }
  }, [loading, contentAnim]);

  const loadFromGPS = useCallback(async () => {
    if (apiKeyMissing) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        throw new Error('Location permission denied. Search for a city instead.');
      }
      const position = await Location.getCurrentPositionAsync({});
      await loadWeather(position.coords.latitude, position.coords.longitude, null);
    } catch (e) {
      await hydrateFromCacheOrError(e);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadWeather, apiKeyMissing]);

  const handleSearch = useCallback(
    async (city) => {
      setLoading(true);
      try {
        const place = await geocodeCity(city);
        const label = [place.name, place.state, place.country].filter(Boolean).join(', ');
        await loadWeather(place.lat, place.lon, label);
        setSearchVisible(false);
      } catch (e) {
        await hydrateFromCacheOrError(e);
      } finally {
        setLoading(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [loadWeather]
  );

  useEffect(() => {
    loadFromGPS();
  }, [loadFromGPS]);

  const handleRefresh = async () => {
    if (!current) return;
    setRefreshing(true);
    try {
      await loadWeather(current.coord.lat, current.coord.lon, locationLabel);
    } catch (e) {
      // Already showing real data — just flag it as stale rather than erroring out.
      setIsOffline(true);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={theme.statusBarStyle} />
      {theme.ambient ? <WeatherAmbient condition={current?.weather?.[0]?.main} /> : null}
      <AppHeader
        locationLabel={locationLabel || current?.name}
        theme={theme}
        searchActive={searchVisible}
        onToggleSearch={() => setSearchVisible((v) => !v)}
        onOpenSettings={() => setSettingsVisible(true)}
      />
      {searchVisible ? <SearchBar onSearch={handleSearch} theme={theme} /> : null}
      <SettingsSheet
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
        theme={theme}
        uiThemeId={uiThemeId}
        onThemeChange={handleThemeChange}
        unit={unit}
        onUnitChange={handleUnitChange}
      />
      {apiKeyMissing ? (
        <View style={styles.center}>
          <Text style={[styles.errorText, { color: theme.errorColor }]}>
            Add your free OpenWeatherMap API key to config.js to load weather data. See README.md.
          </Text>
        </View>
      ) : loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.accent} />
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={[styles.errorText, { color: theme.errorColor }]}>{error}</Text>
        </View>
      ) : (
        <Animated.View
          style={{
            flex: 1,
            opacity: contentAnim,
            transform: [
              {
                translateY: contentAnim.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }),
              },
            ],
          }}
        >
          <ScrollView
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={theme.accent} />
            }
          >
            {isOffline ? (
              <View style={[styles.offlineBanner, { backgroundColor: theme.warningBg, borderRadius: theme.borderRadius }]}>
                <Text style={[styles.offlineText, { color: theme.warningText }]}>
                  Showing weather from {formatRelativeTime(lastUpdated)} — couldn't refresh.
                </Text>
              </View>
            ) : null}
            <CurrentWeather data={current} locationLabel={locationLabel} theme={theme} unit={unit} />
            <DaySummaryCard
              current={current}
              todayForecast={forecastDays[0]}
              hourlySlots={hourlySlots}
              theme={theme}
            />
            <HourlyForecast hours={hourlySlots} theme={theme} unit={unit} />
            <OutfitSuggestion
              tempC={current?.main?.temp}
              condition={current?.weather?.[0]?.main}
              windSpeed={current?.wind?.speed}
              theme={theme}
            />
            <DayPlannerCard hourlySlots={hourlySlots} theme={theme} />
            <DayTimelineCard hourlySlots={timelineSlots} theme={theme} unit={unit} />
            <AirQualityCard airQuality={airQuality} theme={theme} />
            <TempChart days={forecastDays} theme={theme} unit={unit} />
            <ForecastList days={forecastDays} theme={theme} unit={unit} />
          </ScrollView>
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 },
  errorText: { fontSize: 15, textAlign: 'center' },
  offlineBanner: {
    marginHorizontal: 16,
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  offlineText: { fontSize: 12, textAlign: 'center' },
});
