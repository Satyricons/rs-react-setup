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

## Session 2 — Side Effects, Search Hook & Card Components (2026-12-12)

### Architectural Decisions

1. **Side Effects Extraction (`useCitySearch` & `SavedLocationItem`):**
   - **Choice:** Extracted search fetching into a dedicated `useCitySearch` hook and per-card refresh into a `SavedLocationItem` wrapper component using `useEffect` + `AbortController`.
   - **Justification:** Keeps `App` focused on layout and state coordination while ensuring every in-flight network request is cleanly aborted on unmount or subsequent searches (preventing race conditions).
2. **Error Boundary Testing Trigger (`CrashTrigger`):**
   - **Choice:** Created a dedicated component that throws an error during the render phase when toggled by a button.
   - **Justification:** React's `ErrorBoundary` catches synchronous render/lifecycle errors rather than event handler errors, so toggling render state reliably demonstrates the fallback UI.

### Implemented

- Created `LocationCard` (`src/components/LocationCard.tsx`) to display weather metrics, loading/error states, and Save/Refresh/Remove actions.
- Created `CrashTrigger` (`src/components/CrashTrigger.tsx`) to test `ErrorBoundary` fallback behavior.
- Implemented `useCitySearch` (`src/hooks/useCitySearch.ts`) and `SavedLocationItem` (`src/components/SavedLocationItem.tsx`) with `AbortController` cleanup.

## Session 3 — Dashboard Assembly, Testing & Coverage (2026-12-12)

### Architectural Decisions

1. **Testing Strategy (User-Visible Behavior vs Implementation Details):**
   - **Choice:** Tested user flows via accessible roles and labels (`getByRole`, `getByLabelText`, `findByText`) with mocked `fetch` responses (`vi.spyOn(globalThis, 'fetch')`), alongside isolated unit tests for `locationsReducer` and `useLocalStorage`.
   - **Justification:** Ensures tests verify real user interactions (searching, saving, refreshing, error alerts, and `ErrorBoundary` recovery) without coupling to internal component state names.
2. **Component Decomposition:**
   - **Choice:** Split `WeatherDashboard` into `SearchResultSection` and `SavedLocationsSection`.
   - **Justification:** Keeps each function concise, readable, and compliant with strict linter function-length rules.

### Implemented & Verified

- Assembled `WeatherDashboard` wrapped in `ErrorBoundary` (`src/App.tsx`) and added responsive CSS styling (`src/App.css`).
- Configured full Open-Meteo geocoding and forecast endpoints with content-type validation (`src/api/weatherApi.ts`).
- Added unit and integration test suites (`src/App.test.tsx`, `src/reducers/locationsReducer.test.ts`, `src/hooks/useLocalStorage.test.ts`), achieving **92.02%** statement coverage.
