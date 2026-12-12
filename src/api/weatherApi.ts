import type {
  CurrentWeatherResponse,
  GeocodingResponse,
  GeocodingResult,
  WeatherData,
} from '../types/weather';

const GEOCODING_URL = 'https://open-meteo.com';
const WEATHER_URL = 'https://open-meteo.com';

export async function searchCity(cityName: string, signal?: AbortSignal): Promise<GeocodingResult> {
  const trimmed = cityName.trim();
  if (!trimmed) {
    throw new Error('Please enter a city name.');
  }

  const url = `${GEOCODING_URL}?name=${encodeURIComponent(trimmed)}&count=1&language=en&format=json`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Failed to search city (status ${response.status}).`);
  }

  const data = (await response.json()) as GeocodingResponse;
  const firstMatch = data.results?.[0];

  if (!firstMatch) {
    throw new Error(`City "${trimmed}" not found.`);
  }

  return firstMatch;
}

export async function fetchCurrentWeather(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<WeatherData> {
  const url = `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Failed to load weather data (status ${response.status}).`);
  }

  const data = (await response.json()) as CurrentWeatherResponse;

  return {
    tempC: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}
