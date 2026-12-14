import { useEffect, useState } from 'react';
import { fetchCurrentWeather, searchCity } from '../api/weatherApi';
import type { SavedLocation, Units } from '../types/weather';

export interface SearchRequest {
  city: string;
  units: Units;
  requestId: number;
}

interface SearchOutcome {
  requestId: number;
  location: SavedLocation | null;
  error: string | null;
}

async function fetchLocationWeather(
  request: SearchRequest,
  signal: AbortSignal,
): Promise<SavedLocation> {
  const place = await searchCity(request.city, signal);
  const weather = await fetchCurrentWeather(place.latitude, place.longitude, signal);
  const displayName = place.country ? `${place.name}, ${place.country}` : place.name;

  return {
    id: `${place.latitude.toFixed(3)}_${place.longitude.toFixed(3)}`,
    name: displayName,
    latitude: place.latitude,
    longitude: place.longitude,
    units: request.units,
    weather,
    status: 'success',
  };
}

export function useCitySearch(request: SearchRequest | null) {
  const [outcome, setOutcome] = useState<SearchOutcome | null>(null);

  useEffect(() => {
    if (!request) {
      return;
    }

    const controller = new AbortController();

    fetchLocationWeather(request, controller.signal)
      .then((location) => {
        setOutcome({ requestId: request.requestId, location, error: null });
      })
      .catch((err: unknown) => {
        if ((err as Error).name !== 'AbortError') {
          const error = err instanceof Error ? err.message : 'Failed to load weather.';
          setOutcome({ requestId: request.requestId, location: null, error });
        }
      });

    return () => controller.abort();
  }, [request]);

  const isCurrent = request !== null && outcome?.requestId === request.requestId;

  return {
    result: isCurrent ? outcome.location : null,
    isLoading: request !== null && !isCurrent,
    error: isCurrent ? outcome.error : null,
  };
}
