## Session 1 — Architecture, Data Layer & Core Hooks (2026-12-12)

### Architectural Decisions

1. **State Management (`useReducer` vs `useState`):**
   - **Choice:** `useReducer` for managing the saved locations list (`SavedLocation[]`).
   - **Justification:** Each saved location has its own asynchronous lifecycle (`idle` → `loading` → `success` / `error`). Isolating transitions (`ADD_LOCATION`, `REMOVE_LOCATION`, `FETCH_START`, `FETCH_SUCCESS`, `FETCH_ERROR`) inside a pure reducer function keeps components clean and makes state transitions straightforward to unit-test without mounting UI.
2. **Temperature Storage Format:**
   - **Choice:** Always fetch and store temperature in Celsius (`tempC`) and convert to Fahrenheit on render when `units === 'imperial'`.
   - **Justification:** Keeps persisted data in `localStorage` consistent regardless of unit changes.
3. **Custom Hook (`useLocalStorage`):**
   - **Choice:** Generic `useLocalStorage<T>` hook using lazy `useState` initialization and a `useEffect` sync.
   - **Justification:** Safely handles `JSON.parse` errors or restricted storage environments without cluttering UI components.

### Implemented

- Defined TypeScript interfaces for weather state and Open-Meteo API responses (`src/types/weather.ts`).
- Implemented pure `locationsReducer` (`src/reducers/locationsReducer.ts`).
- Created Open-Meteo geocoding and forecast API client with `AbortSignal` support (`src/api/weatherApi.ts`).
- Created `useLocalStorage` hook, `ErrorBoundary`, `SearchForm`, and weather formatting utilities.
