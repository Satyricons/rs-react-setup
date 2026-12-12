export type Units = 'metric' | 'imperial';

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface WeatherData {
  tempC: number;
  code: number;
  fetchedAt: number;
}

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: WeatherData;
  status: Status;
  error?: string;
}

// Типы для ответов Open-Meteo API
export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface CurrentWeatherResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}
