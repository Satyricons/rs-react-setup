import { useEffect, useState, type Dispatch } from 'react';
import { fetchCurrentWeather } from '../api/weatherApi';
import type { LocationsAction } from '../reducers/locationsReducer';
import type { SavedLocation } from '../types/weather';
import { LocationCard } from './LocationCard';

interface SavedLocationItemProps {
  location: SavedLocation;
  dispatch: Dispatch<LocationsAction>;
}

export function SavedLocationItem({ location, dispatch }: SavedLocationItemProps) {
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    if (refreshCount === 0) {
      return;
    }

    const controller = new AbortController();
    dispatch({ type: 'FETCH_START', payload: { id: location.id } });

    fetchCurrentWeather(location.latitude, location.longitude, controller.signal)
      .then((weather) => {
        dispatch({ type: 'FETCH_SUCCESS', payload: { id: location.id, weather } });
      })
      .catch((err: unknown) => {
        if ((err as Error).name !== 'AbortError') {
          const message = err instanceof Error ? err.message : 'Failed to refresh weather.';
          dispatch({ type: 'FETCH_ERROR', payload: { id: location.id, error: message } });
        }
      });

    return () => controller.abort();
  }, [refreshCount, location.id, location.latitude, location.longitude, dispatch]);

  return (
    <LocationCard
      location={location}
      isSaved
      onRefresh={() => setRefreshCount((prev) => prev + 1)}
      onRemove={(id) => dispatch({ type: 'REMOVE_LOCATION', payload: { id } })}
    />
  );
}
