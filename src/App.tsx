import { useEffect, useReducer, useState, type Dispatch } from 'react';
import './App.css';
import { CrashTrigger } from './components/CrashTrigger';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LocationCard } from './components/LocationCard';
import { SavedLocationItem } from './components/SavedLocationItem';
import { SearchForm } from './components/SearchForm';
import { useCitySearch, type SearchRequest } from './hooks/useCitySearch';
import { useLocalStorage } from './hooks/useLocalStorage';
import { locationsReducer, type LocationsAction } from './reducers/locationsReducer';
import type { SavedLocation, Units } from './types/weather';

const STORAGE_KEY = 'weather_dashboard_locations';

interface SearchResultSectionProps {
  result: SavedLocation;
  isSaved: boolean;
  onSave: (location: SavedLocation) => void;
}

function SearchResultSection({ result, isSaved, onSave }: SearchResultSectionProps) {
  return (
    <section className="search-result" aria-label="Search result">
      <h2>Search Result</h2>
      <LocationCard location={result} isSaved={isSaved} onSave={onSave} />
    </section>
  );
}

interface SavedLocationsSectionProps {
  locations: SavedLocation[];
  dispatch: Dispatch<LocationsAction>;
}

function SavedLocationsSection({ locations, dispatch }: SavedLocationsSectionProps) {
  return (
    <section className="saved-locations" aria-label="Saved locations">
      <h2>Saved Locations</h2>
      {locations.length === 0 ? (
        <p className="empty-message">No saved locations yet. Search a city to add one.</p>
      ) : (
        <div className="cards-grid">
          {locations.map((location) => (
            <SavedLocationItem key={location.id} location={location} dispatch={dispatch} />
          ))}
        </div>
      )}
    </section>
  );
}

function WeatherDashboard() {
  const [persistedLocations, setPersistedLocations] = useLocalStorage<SavedLocation[]>(
    STORAGE_KEY,
    [],
  );
  const [locations, dispatch] = useReducer(locationsReducer, persistedLocations);
  const [units, setUnits] = useState<Units>('metric');
  const [searchRequest, setSearchRequest] = useState<SearchRequest | null>(null);
  const { result, isLoading, error } = useCitySearch(searchRequest);

  useEffect(() => {
    setPersistedLocations(locations);
  }, [locations, setPersistedLocations]);

  const handleSearch = (city: string) => {
    setSearchRequest((prev) => ({ city, units, requestId: (prev?.requestId ?? 0) + 1 }));
  };

  const isResultSaved = result !== null && locations.some((item) => item.id === result.id);

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Weather Dashboard</h1>
        <CrashTrigger />
      </header>
      <SearchForm
        units={units}
        isLoading={isLoading}
        onUnitsChange={setUnits}
        onSearch={handleSearch}
      />
      {isLoading && <p className="status-message">Searching for weather...</p>}
      {error && (
        <p role="alert" className="error-message">
          {error}
        </p>
      )}
      {result && !isLoading && (
        <SearchResultSection
          result={result}
          isSaved={isResultSaved}
          onSave={(loc) => dispatch({ type: 'ADD_LOCATION', payload: loc })}
        />
      )}
      <SavedLocationsSection locations={locations} dispatch={dispatch} />
    </main>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <WeatherDashboard />
    </ErrorBoundary>
  );
}
