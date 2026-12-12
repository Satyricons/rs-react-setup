import type { SavedLocation } from '../types/weather';
import { formatTemperature, getWeatherDescription } from '../utils/weatherFormat';

interface LocationCardProps {
  location: SavedLocation;
  isSaved: boolean;
  onSave?: (location: SavedLocation) => void;
  onRefresh?: (id: string) => void;
  onRemove?: (id: string) => void;
}

export function LocationCard({
  location,
  isSaved,
  onSave,
  onRefresh,
  onRemove,
}: LocationCardProps) {
  const { id, name, units, status, weather, error } = location;

  return (
    <article className="weather-card" aria-label={`Weather for ${name}`}>
      <header className="weather-card__header">
        <h3>{name}</h3>
        <span className="weather-card__units">{units === 'metric' ? '°C' : '°F'}</span>
      </header>

      {status === 'loading' && <p className="weather-card__status">Loading weather...</p>}
      {status === 'error' && (
        <p role="alert" className="weather-card__error">
          {error ?? 'Failed to load weather.'}
        </p>
      )}
      {status === 'success' && weather && (
        <div className="weather-card__body">
          <p className="weather-card__temp">{formatTemperature(weather.tempC, units)}</p>
          <p className="weather-card__desc">{getWeatherDescription(weather.code)}</p>
        </div>
      )}

      <div className="weather-card__actions">
        {!isSaved && onSave && (
          <button type="button" onClick={() => onSave(location)}>
            Save
          </button>
        )}
        {isSaved && onRefresh && (
          <button type="button" onClick={() => onRefresh(id)} disabled={status === 'loading'}>
            Refresh
          </button>
        )}
        {isSaved && onRemove && (
          <button type="button" onClick={() => onRemove(id)}>
            Remove
          </button>
        )}
      </div>
    </article>
  );
}
