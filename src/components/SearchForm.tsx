import { useState, type SubmitEvent } from 'react';
import type { Units } from '../types/weather';

interface SearchFormProps {
  units: Units;
  isLoading: boolean;
  onUnitsChange: (units: Units) => void;
  onSearch: (city: string) => void;
}

export function SearchForm({ units, isLoading, onUnitsChange, onSearch }: SearchFormProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }
    onSearch(trimmed);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <label htmlFor="city-input" className="visually-hidden">
        City name
      </label>
      <input
        id="city-input"
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Enter city name (e.g. Minsk, London)"
      />

      <label htmlFor="units-select" className="visually-hidden">
        Temperature units
      </label>
      <select
        id="units-select"
        value={units}
        onChange={(event) => onUnitsChange(event.target.value as Units)}
      >
        <option value="metric">°C (Metric)</option>
        <option value="imperial">°F (Imperial)</option>
      </select>

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
