import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  Platform,
  AppState,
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
import WelcomeCard from './WelcomeCard';
import NotificationPromptCard from './NotificationPromptCard';
import CurrentWeather from './CurrentWeather';
import ForecastList from './ForecastList';
import TempChart from './TempChart';
import HourlyForecast from './HourlyForecast';
import OutfitSuggestion from './OutfitSuggestion';
import DayPlannerCard from './DayPlannerCard';
import DayTimelineCard from './DayTimelineCard';
import DaySummaryCard from './DaySummaryCard';
import AirQualityCard from './AirQualityCard';
import DailyBriefCard from './DailyBriefCard';
import SkyStoryCard from './SkyStoryCard';
import WeatherInsightCard from './WeatherInsightCard';
import TonightCard from './TonightCard';
import WeatherAmbient from './WeatherAmbient';
import { ClockWeatherWidget } from './widgets/ClockWeatherWidget';
import { getCurrentWeather, getForecast, getAirQuality, searchCities } from './weatherApi';
import { groupForecastByDay, getHourlySlots, formatHour, formatRelativeTime } from './weatherHelpers';
import { getActiveTheme } from './themeEngine';
import { DEFAULT_THEME_ID } from './uiThemes';
import { saveWidgetSnapshot } from './widgetStorage';
import { saveWeatherCache, loadWeatherCache } from './weatherCache';
import { loadRecentCities, saveRecentCity } from './recentCitiesStorage';
import { loadUnit, saveUnit } from './unitStorage';
import { loadThemeId, saveThemeId } from './themeStorage';
import { displayTemp, unitSymbol } from './unitConversion';
import { getBestOutdoorWindow } from './dayPlanner';
import { getSkyStory } from './skyStory';
import {
  hasNotificationPermission,
  setupWeatherNotificationChannel,
  requestNotificationPermission,
  updateWeatherNotification,
} from './weatherNotification';
import { OPENWEATHER_API_KEY, UNITS } from './config';
import { BRAND } from './brand';
import { formatPlaceLabel, getCacheFreshness, isUsableCachedWeather } from './cachePolicy';
import {
  loadNotificationPromptDismissed,
  saveNotificationPromptDismissed,
} from './notificationPromptStorage';
import { migrateStorageKeys } from './storageMigration';

// Builds the small payload shared by the home-screen widget and the persistent
// notification, converting to the user's current display unit at the moment it's built.
function buildSnapshot(currentData, label, unit, hourlySlots = [], timezoneOffsetSeconds = 0) {
  const bestWindow = getBestOutdoorWindow(hourlySlots);
  const story = getSkyStory(currentData, timezoneOffsetSeconds);
  return {
    temp: displayTemp(currentData.main.temp, unit),
    unitSymbol: unitSymbol(unit),
    condition: currentData.weather[0].main,
    conditionDetail: currentData.weather[0].description,
    locationLabel: label || currentData.name,
    observedAt: (currentData.dt || Math.floor(Date.now() / 1000)) * 1000,
    updatedAt: Date.now(),
    timezoneOffsetSeconds,
    hourlyPreview: hourlySlots.slice(0, 4).map((slot) => ({
      label: formatHour(slot.timestamp, timezoneOffsetSeconds),
      temp: displayTemp(slot.temp, unit),
      pop: Math.round((slot.pop || 0) * 100),
      condition: slot.weather?.main || 'Clear',
    })),
    bestWindow: bestWindow
      ? {
          label: bestWindow.isNow ? 'Now' : formatHour(bestWindow.slot.timestamp, timezoneOffsetSeconds),
          isNow: bestWindow.isNow,
          score: bestWindow.score,
          reason: bestWindow.reason,
          temp: displayTemp(bestWindow.slot.temp, unit),
          pop: Math.round((bestWindow.slot.pop || 0) * 100),
        }
      : null,
    storyBadge: story?.badge || null,
    storyLine: story?.widgetLine || story?.footer || null,
  };
}

export default function App() {
  const [current, setCurrent] = useState(null);
  const [forecastDays, setForecastDays] = useState([]);
  const [hourlySlots, setHourlySlots] = useState([]);
  const [timelineSlots, setTimelineSlots] = useState([]);
  const [airQuality, setAirQuality] = useState(null);
  const [locationLabel, setLocationLabel] = useState('');
  const [timezoneOffsetSeconds, setTimezoneOffsetSeconds] = useState(0);
  const [unit, setUnit] = useState(UNITS);
  const [uiThemeId, setUiThemeId] = useState(DEFAULT_THEME_ID);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [isOffline, setIsOffline] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [cacheFreshness, setCacheFreshness] = useState(null);
  const [searchVisible, setSearchVisible] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchMessage, setSearchMessage] = useState('');
  const [recentCities, setRecentCities] = useState([]);
  const [locationPermissionStatus, setLocationPermissionStatus] = useState('undetermined');
  const [notificationPermissionGranted, setNotificationPermissionGranted] = useState(false);
  const [notificationPromptDismissed, setNotificationPromptDismissed] = useState(false);

  const apiKeyMissing = !OPENWEATHER_API_KEY || OPENWEATHER_API_KEY === 'YOUR_API_KEY_HERE';
  const isAndroid = Platform.OS === 'android';
  const theme = getActiveTheme(uiThemeId, current?.weather?.[0]?.main);
  const contentAnim = useRef(new Animated.Value(0)).current;
  const appStateRef = useRef(AppState.currentState);

  const applyCachedWeather = useCallback((cached, freshness) => {
    setCurrent(cached.current);
    setForecastDays(cached.forecastDays);
    setHourlySlots(cached.hourlySlots);
    setTimelineSlots(cached.timelineSlots);
    setAirQuality(cached.airQuality || null);
    setLocationLabel(cached.locationLabel);
    setTimezoneOffsetSeconds(cached.timezoneOffsetSeconds || cached.current?.timezone || 0);
    setIsOffline(true);
    setLastUpdated(cached.cachedAt);
    setCacheFreshness(freshness);
    setError(null);
  }, []);

  const loadWeather = useCallback(async (lat, lon, label) => {
    setError(null);
    const [currentData, forecastData] = await Promise.all([
      getCurrentWeather(lat, lon),
      getForecast(lat, lon),
    ]);
    const resolvedTimezoneOffset = currentData.timezone ?? forecastData.city?.timezone ?? 0;
    const days = groupForecastByDay(forecastData.list, resolvedTimezoneOffset);
    const hourly = getHourlySlots(forecastData.list, 8, resolvedTimezoneOffset);
    const timeline = getHourlySlots(forecastData.list, 16, resolvedTimezoneOffset);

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
    setLocationLabel(resolvedLabel);
    setTimezoneOffsetSeconds(resolvedTimezoneOffset);
    setIsOffline(false);
    setLastUpdated(Date.now());
    setCacheFreshness(null);
    setSearchResults([]);
    setSearchMessage('');

    await saveWeatherCache({
      current: currentData,
      forecastDays: days,
      hourlySlots: hourly,
      timelineSlots: timeline,
      airQuality: aqi,
      locationLabel: resolvedLabel,
      timezoneOffsetSeconds: resolvedTimezoneOffset,
    });
  }, []);

  // Hydrates from the last successfully cached weather when a fetch fails (no
  // network, GPS denied, API hiccup) instead of just showing a bare error screen.
  const hydrateFromCacheOrError = useCallback(async (err) => {
    const cached = await loadWeatherCache();
    const freshness = getCacheFreshness(cached?.cachedAt);

    if (cached && isUsableCachedWeather(cached) && freshness !== 'expired') {
      applyCachedWeather(cached, freshness);
    } else {
      setCacheFreshness(null);
      setIsOffline(false);
      const staleMessage =
        cached && freshness === 'expired'
          ? ' Saved weather is more than 36 hours old, so it was hidden instead of shown.'
          : '';
      setError(`${err.message}${staleMessage}`);
    }
  }, [applyCachedWeather]);

  // Keeps the home-screen widget and the persistent notification in sync with
  // whatever's on screen — runs after every successful load AND whenever the user
  // flips the unit toggle (no network call needed, just re-converts and re-renders).
  useEffect(() => {
    if (!current) return;
    const snapshot = buildSnapshot(current, locationLabel, unit, hourlySlots, timezoneOffsetSeconds);
    saveWidgetSnapshot(snapshot);
    requestWidgetUpdate({
      widgetName: BRAND.widgetName,
      renderWidget: () => <ClockWeatherWidget snapshot={snapshot} />,
    }).catch(() => {
      // widget not available in this environment (e.g. Expo Go) — ignore
    });
    if (notificationPermissionGranted) {
      updateWeatherNotification(snapshot);
    }
  }, [current, hourlySlots, locationLabel, notificationPermissionGranted, timezoneOffsetSeconds, unit]);

  useEffect(() => {
    let cancelled = false;

    const bootstrap = async () => {
      await migrateStorageKeys();
      setupWeatherNotificationChannel();

      const [
        savedUnit,
        savedThemeId,
        storedRecentCities,
        promptDismissed,
        notificationGranted,
        cachedWeather,
        locationPermission,
      ] = await Promise.all([
        loadUnit(),
        loadThemeId(),
        loadRecentCities(),
        loadNotificationPromptDismissed(),
        hasNotificationPermission(),
        loadWeatherCache(),
        Location.getForegroundPermissionsAsync().catch(() => ({ status: 'undetermined' })),
      ]);

      if (cancelled) return;

      if (savedUnit) setUnit(savedUnit);
      if (savedThemeId) setUiThemeId(savedThemeId);
      setRecentCities(storedRecentCities);
      setNotificationPromptDismissed(promptDismissed);
      setNotificationPermissionGranted(notificationGranted);
      setLocationPermissionStatus(locationPermission.status || 'undetermined');

      const freshness = getCacheFreshness(cachedWeather?.cachedAt);
      const hasUsableCache =
        cachedWeather && isUsableCachedWeather(cachedWeather) && freshness !== 'expired';

      if (hasUsableCache) {
        applyCachedWeather(cachedWeather, freshness);
        setLoading(false);
      }

      if (apiKeyMissing) {
        setLoading(false);
        return;
      }

      if (locationPermission.status !== 'granted') {
        setLoading(false);
        return;
      }

      try {
        if (hasUsableCache) {
          setRefreshing(true);
        }
        const position = await Location.getCurrentPositionAsync({});
        if (cancelled) return;
        await loadWeather(position.coords.latitude, position.coords.longitude, null);
      } catch (e) {
        if (cancelled) return;
        if (!hasUsableCache) {
          await hydrateFromCacheOrError(e);
        } else {
          setIsOffline(true);
          setCacheFreshness(freshness);
        }
      } finally {
        if (!cancelled) {
          setRefreshing(false);
          setLoading(false);
        }
      }
    };

    bootstrap();

    return () => {
      cancelled = true;
    };
  }, [apiKeyMissing, applyCachedWeather, hydrateFromCacheOrError, loadWeather]);

  const handleUnitChange = (newUnit) => {
    setUnit(newUnit);
    saveUnit(newUnit);
  };

  const handleThemeChange = (themeId) => {
    setUiThemeId(themeId);
    saveThemeId(themeId);
  };

  const clearSearchState = useCallback(() => {
    setSearchResults([]);
    setSearchMessage('');
    setSearching(false);
  }, []);

  const handleEnableNotification = useCallback(async () => {
    const granted = await requestNotificationPermission();
    setNotificationPermissionGranted(granted);
    if (granted) {
      setNotificationPromptDismissed(false);
      saveNotificationPromptDismissed(false);
      if (current) {
        updateWeatherNotification(
          buildSnapshot(current, locationLabel, unit, hourlySlots, timezoneOffsetSeconds)
        );
      }
    }
  }, [current, hourlySlots, locationLabel, timezoneOffsetSeconds, unit]);

  const handleDismissNotificationPrompt = useCallback(() => {
    setNotificationPromptDismissed(true);
    saveNotificationPromptDismissed(true);
  }, []);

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

  const handleUseCurrentLocation = useCallback(async () => {
    if (apiKeyMissing) {
      setLoading(false);
      return;
    }
    setError(null);
    setSearchMessage('');
    if (current) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocationPermissionStatus(status);
      if (status !== 'granted') {
        throw new Error('Location permission denied. Search for a city instead.');
      }
      const position = await Location.getCurrentPositionAsync({});
      await loadWeather(position.coords.latitude, position.coords.longitude, null);
      setSearchVisible(false);
      clearSearchState();
    } catch (e) {
      if (current) {
        setSearchMessage(e.message);
      } else if (e.message === 'Location permission denied. Search for a city instead.') {
        setSearchVisible(true);
        setSearchMessage(e.message);
      } else {
        await hydrateFromCacheOrError(e);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clearSearchState, current, hydrateFromCacheOrError, loadWeather, apiKeyMissing]);

  const handleSelectSearchResult = useCallback(
    async (place) => {
      setLoading(true);
      setError(null);
      setSearchMessage('');
      try {
        await loadWeather(place.lat, place.lon, formatPlaceLabel(place));
        const nextRecentCities = await saveRecentCity(place);
        setRecentCities(nextRecentCities);
        setSearchVisible(false);
        clearSearchState();
      } catch (e) {
        if (current) {
          setSearchMessage(e.message);
        } else {
          await hydrateFromCacheOrError(e);
        }
      } finally {
        setLoading(false);
      }
    },
    [clearSearchState, current, hydrateFromCacheOrError, loadWeather]
  );

  const handleSearch = useCallback(
    async (city) => {
      setError(null);
      setSearching(true);
      setSearchResults([]);
      setSearchMessage('');
      try {
        const places = await searchCities(city, 5);
        if (places.length === 1) {
          await handleSelectSearchResult(places[0]);
          return;
        }
        setSearchResults(places);
        setSearchMessage(`Choose the right match for "${city}".`);
      } catch (e) {
        setSearchMessage(e.message);
      } finally {
        setSearching(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [handleSelectSearchResult]
  );

  const handleToggleSearch = () => {
    setSearchVisible((visible) => {
      const nextVisible = !visible;
      if (!nextVisible) {
        clearSearchState();
        setSearchMessage('');
      } else {
        setError(null);
      }
      return nextVisible;
    });
  };

  const handleRefresh = useCallback(async () => {
    if (!current) return;
    setRefreshing(true);
    try {
      await loadWeather(current.coord.lat, current.coord.lon, locationLabel);
    } catch (e) {
      // Already showing real data — just flag it as stale rather than erroring out.
      setIsOffline(true);
      setCacheFreshness(getCacheFreshness(lastUpdated));
    } finally {
      setRefreshing(false);
    }
  }, [current, lastUpdated, loadWeather, locationLabel]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      const wasBackgrounded = /inactive|background/.test(appStateRef.current);
      appStateRef.current = nextAppState;

      if (!wasBackgrounded || nextAppState !== 'active') {
        return;
      }

      const shouldRefresh =
        current &&
        !refreshing &&
        !loading &&
        (!lastUpdated || Date.now() - lastUpdated > 10 * 60 * 1000);

      if (shouldRefresh) {
        handleRefresh();
      }
    });

    return () => subscription.remove();
  }, [current, handleRefresh, lastUpdated, loading, refreshing]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={theme.statusBarStyle} />
      {theme.ambient ? <WeatherAmbient condition={current?.weather?.[0]?.main} /> : null}
      <AppHeader
        locationLabel={locationLabel || current?.name}
        theme={theme}
        searchActive={searchVisible}
        canRefresh={Boolean(current)}
        refreshing={refreshing}
        onToggleSearch={handleToggleSearch}
        onRefresh={handleRefresh}
        onOpenSettings={() => setSettingsVisible(true)}
      />
      {searchVisible ? (
        <SearchBar
          onSearch={handleSearch}
          onQueryChange={clearSearchState}
          onSelectResult={handleSelectSearchResult}
          onSelectRecentCity={handleSelectSearchResult}
          results={searchResults}
          recentCities={recentCities}
          searching={searching}
          helperText={searchMessage}
          theme={theme}
        />
      ) : null}
      <SettingsSheet
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
        theme={theme}
        uiThemeId={uiThemeId}
        onThemeChange={handleThemeChange}
        unit={unit}
        onUnitChange={handleUnitChange}
        locationPermissionStatus={locationPermissionStatus}
        onUseCurrentLocation={handleUseCurrentLocation}
        notificationEnabled={notificationPermissionGranted}
        onEnableNotification={handleEnableNotification}
        showNotificationControls={isAndroid}
      />
      {apiKeyMissing ? (
        <View style={styles.center}>
          <Text style={[styles.errorText, { color: theme.errorColor }]}>
            Add your free OpenWeatherMap API key to `.env` to load weather data. See README.md.
          </Text>
        </View>
      ) : loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.accent} />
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
            {!current && error ? (
              <View
                style={[
                  styles.offlineBanner,
                  { backgroundColor: theme.warningBg, borderRadius: theme.borderRadius, marginTop: 20 },
                ]}
              >
                <Text style={[styles.offlineText, { color: theme.warningText }]}>{error}</Text>
              </View>
            ) : null}
            {!current ? (
              <WelcomeCard
                theme={theme}
                locationPermissionStatus={locationPermissionStatus}
                recentCities={recentCities}
                onUseCurrentLocation={handleUseCurrentLocation}
                onOpenSearch={() => {
                  setError(null);
                  setSearchVisible(true);
                }}
                onSelectRecentCity={handleSelectSearchResult}
              />
            ) : null}
            {isOffline ? (
              <View style={[styles.offlineBanner, { backgroundColor: theme.warningBg, borderRadius: theme.borderRadius }]}>
                <Text style={[styles.offlineText, { color: theme.warningText }]}>
                  {cacheFreshness === 'stale'
                    ? `Showing saved weather from ${formatRelativeTime(lastUpdated)} — it may be out of date.`
                    : `Showing weather from ${formatRelativeTime(lastUpdated)} — couldn't refresh.`}
                </Text>
              </View>
            ) : null}
            {current ? (
              <>
                <CurrentWeather
                  data={current}
                  locationLabel={locationLabel}
                  theme={theme}
                  unit={unit}
                  timezoneOffsetSeconds={timezoneOffsetSeconds}
                />
                {isAndroid && !notificationPermissionGranted && !notificationPromptDismissed ? (
                  <NotificationPromptCard
                    theme={theme}
                    onEnable={handleEnableNotification}
                    onDismiss={handleDismissNotificationPrompt}
                  />
                ) : null}
                <DailyBriefCard
                  current={current}
                  todayForecast={forecastDays[0]}
                  hourlySlots={hourlySlots}
                  theme={theme}
                  unit={unit}
                  timezoneOffsetSeconds={timezoneOffsetSeconds}
                />
                <SkyStoryCard current={current} theme={theme} timezoneOffsetSeconds={timezoneOffsetSeconds} />
                <WeatherInsightCard current={current} hourlySlots={hourlySlots} theme={theme} />
                <OutfitSuggestion
                  tempC={current?.main?.temp}
                  condition={current?.weather?.[0]?.main}
                  windSpeed={current?.wind?.speed}
                  hourlySlots={hourlySlots}
                  theme={theme}
                />
                <DayPlannerCard hourlySlots={hourlySlots} theme={theme} />
                <TonightCard
                  current={current}
                  timelineSlots={timelineSlots}
                  theme={theme}
                  unit={unit}
                  timezoneOffsetSeconds={timezoneOffsetSeconds}
                />
                <DaySummaryCard
                  current={current}
                  todayForecast={forecastDays[0]}
                  hourlySlots={hourlySlots}
                  theme={theme}
                  unit={unit}
                />
                <HourlyForecast hours={hourlySlots} theme={theme} unit={unit} />
                <DayTimelineCard hourlySlots={timelineSlots} theme={theme} unit={unit} />
                <AirQualityCard airQuality={airQuality} theme={theme} />
                <TempChart
                  days={forecastDays}
                  theme={theme}
                  unit={unit}
                  timezoneOffsetSeconds={timezoneOffsetSeconds}
                />
                <ForecastList
                  days={forecastDays}
                  theme={theme}
                  unit={unit}
                  timezoneOffsetSeconds={timezoneOffsetSeconds}
                />
              </>
            ) : null}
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
