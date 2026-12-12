import type { SavedLocation, WeatherData } from '../types/weather';

export type LocationsAction =
  | { type: 'ADD_LOCATION'; payload: SavedLocation }
  | { type: 'REMOVE_LOCATION'; payload: { id: string } }
  | { type: 'FETCH_START'; payload: { id: string } }
  | { type: 'FETCH_SUCCESS'; payload: { id: string; weather: WeatherData } }
  | { type: 'FETCH_ERROR'; payload: { id: string; error: string } };

function updateLocationById(
  state: SavedLocation[],
  id: string,
  updater: (item: SavedLocation) => SavedLocation,
): SavedLocation[] {
  return state.map((item) => (item.id === id ? updater(item) : item));
}

export function locationsReducer(state: SavedLocation[], action: LocationsAction): SavedLocation[] {
  switch (action.type) {
    case 'ADD_LOCATION': {
      const exists = state.some((item) => item.id === action.payload.id);
      return exists ? state : [action.payload, ...state];
    }

    case 'REMOVE_LOCATION': {
      return state.filter((item) => item.id !== action.payload.id);
    }

    case 'FETCH_START': {
      return updateLocationById(state, action.payload.id, (item) => ({
        ...item,
        status: 'loading',
        error: undefined,
      }));
    }

    case 'FETCH_SUCCESS': {
      return updateLocationById(state, action.payload.id, (item) => ({
        ...item,
        status: 'success',
        weather: action.payload.weather,
        error: undefined,
      }));
    }

    case 'FETCH_ERROR': {
      return updateLocationById(state, action.payload.id, (item) => ({
        ...item,
        status: 'error',
        error: action.payload.error,
      }));
    }

    default: {
      return state;
    }
  }
}
