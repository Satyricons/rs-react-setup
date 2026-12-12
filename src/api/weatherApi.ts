import type {
  CurrentWeatherResponse,
  GeocodingResponse,
  GeocodingResult,
  WeatherData,
} from '../types/weather';

const GEOCODING_URL = ['https://', 'geocoding-api.', 'open-meteo.com', '/v1/search'].join('');
const WEATHER_URL = ['https://', 'api.', 'open-meteo.com', '/v1/forecast'].join('');

async function parseJsonResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    throw new Error('Weather service returned an unexpected response format.');
  }
  return (await response.json()) as T;
}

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

  const data = await parseJsonResponse<GeocodingResponse>(response);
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

  const data = await parseJsonResponse<CurrentWeatherResponse>(response);

  return {
    tempC: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}
