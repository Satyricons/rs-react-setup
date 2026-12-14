# Changelog & Architectural Decision Log

This log tracks development sessions, architectural decisions (with considered alternatives and trade-offs), and key React/TypeScript concepts explored while building the Weather Dashboard.

---

## Session 1 — Project Setup, Core React Concepts & State Architecture (2026-12-12)

### What Was Done

- Cloned `rs-react-setup`, checked out `functional-components`, and created working branch `functional-components_Satyricons`.
- Installed dependencies with `pnpm` and verified baseline checks (`pnpm test`, `pnpm lint`, `pnpm verify:harness`).
- Defined strict TypeScript domain models (`Units`, `Status`, `WeatherData`, `SavedLocation`) and Open-Meteo API response contracts in `src/types/weather.ts`.
- Implemented pure `locationsReducer` (`src/reducers/locationsReducer.ts`) and Open-Meteo API client (`src/api/weatherApi.ts`).

### Concepts Explained & Applied

- **React Components, JSX & Virtual DOM:** Understood how JSX compiles into plain JS element descriptors and why component names must start with a capital letter.
- **Immutability & Reference Equality:** Learned why mutating arrays in state (e.g., `Array.prototype.push`) fails to trigger re-renders (`Object.is` comparison) and how to update arrays immutably with spread syntax and `.map()` / `.filter()`.
- **Strict Linter Constraints (`oxlint`):** Applied function decomposition (`updateLocationById`) to respect the maximum 50-lines-per-function rule and avoid negated ternary conditions.

### Decision Point 1: `useState` vs `useReducer` for Saved Locations & Per-Item Fetch Lifecycle

- **Context:** The saved locations list (`SavedLocation`) must support adding, removing, and independently refreshing individual cards, where each item transitions through `idle` → `loading` → `success` | `error`.
- **Options Considered:**
  1. **`useState` with functional updates (`setLocations(prev => ...)`):**
     - _Pros:_ Less boilerplate and fewer types to declare initially.
     - _Cons:_ Updating a single card's async status requires nested `.map()` callbacks scattered across event handlers and effects, making state transitions harder to trace and test in isolation.
  2. **`useReducer` with discriminated union actions (`ADD_LOCATION`, `REMOVE_LOCATION`, `FETCH_START`, `FETCH_SUCCESS`, `FETCH_ERROR`):**
     - _Pros:_ Centralizes all state transitions into a single pure function `(state, action) => newState`; makes async status updates predictable and allows unit testing state logic directly without mounting UI components.
     - _Cons:_ Requires defining explicit action types and a reducer switch block upfront.
- **Choice:** `useReducer` (`locationsReducer`).
- **Justification:** Because each saved location manages its own asynchronous fetch lifecycle, isolating every transition inside a pure reducer keeps UI components declarative and makes the business logic trivial to verify with unit tests.

---

## Session 2 — Side Effects, Custom Hooks & Error Boundary (2026-12-12)

### What Was Done

- Implemented `useLocalStorage<T>` (`src/hooks/useLocalStorage.ts`) and `useCitySearch` (`src/hooks/useCitySearch.ts`).
- Built `SearchForm`, `LocationCard`, `SavedLocationItem`, `ErrorBoundary`, and `CrashTrigger` in `src/components/`.
- Assembled `WeatherDashboard` inside `ErrorBoundary` (`src/App.tsx`), added responsive CSS (`src/App.css`), and verified live Open-Meteo geocoding and forecast requests.

### Concepts Explained & Applied

- **`useEffect` & Cleanup (`AbortController`):** Learned how to synchronize component state with external network requests and abort in-flight `fetch` calls when dependencies change or a component unmounts to prevent race conditions and memory leaks.
- **React 19 Compiler Rule (`set-state-in-effect`):** Replaced synchronous `setIsLoading(true)` inside `useEffect` with derived state (`request !== null && outcome?.requestId !== request.requestId`) to avoid cascading renders.
- **Class-Based `ErrorBoundary`:** Learned why `getDerivedStateFromError` and `componentDidCatch` still require a class component and why render-phase errors (via `CrashTrigger`) are caught while asynchronous/event-handler errors are not.

### Decision Point 2: When Logic Deserves a Custom Hook vs Inline Component Code

- **Context:** The app requires persisting saved locations in `localStorage` as well as executing two-step Open-Meteo API calls (geocoding + forecast) with `AbortController` cleanup.
- **Options Considered:**
  1. **Inline `useEffect` and `localStorage` calls inside `App`:**
     - _Pros:_ Fewer files to navigate in a small app.
     - _Cons:_ Bloats `App` with low-level `JSON.parse` try/catch blocks, `AbortController` boilerplate, and loading/error state management, violating single-responsibility and linter function-length limits.
  2. **Dedicated Custom Hooks (`useLocalStorage` and `useCitySearch`):**
     - _Pros:_ Encapsulates browser storage error handling and network abort lifecycles behind clean, reusable interfaces; keeps presentational components focused purely on rendering; allows testing storage persistence independently via `renderHook`.
     - _Cons:_ Adds indirection between component render and effect execution.
- **Choice:** Extracted both `useLocalStorage` and `useCitySearch` into custom hooks (and isolated per-card refresh effects in `SavedLocationItem`).
- **Justification:** Storage serialization and abortable network fetching are stateful side effects distinct from UI layout; extracting them keeps components concise, readable, and independently testable.

---

## Session 3 — Unit Testing Strategy, Coverage & CI Verification (2026-12-12)

### What Was Done

- Added unit tests for `locationsReducer` (`src/reducers/locationsReducer.test.ts`) and `useLocalStorage` (`src/hooks/useLocalStorage.test.ts`).
- Added integration tests for user flows and `ErrorBoundary` recovery (`src/App.test.tsx`), reaching **92.02%** statement coverage.
- Updated Playwright smoke test (`e2e/`) to match the new `Weather Dashboard` heading and verified green CI and GitHub Pages deployment.

### Concepts Explained & Applied

- **Vitest + React Testing Library (RTL):** Practiced querying DOM nodes by accessible roles and labels (`getByRole`, `getByLabelText`), simulating realistic user interactions with `userEvent`, and mocking global `fetch` with `vi.spyOn`.

### Decision Point 3: Testing Strategy — User-Visible Behavior vs Implementation Details

- **Context:** Unit tests must verify search, saving, refreshing, error alerts, persistence, and `ErrorBoundary` fallback without brittle assertions.
- **Options Considered:**
  1. **Testing Implementation Details:**
     - _Pros:_ Can directly assert internal state variables or mock child components.
     - _Cons:_ Tests break whenever internal refactoring occurs (e.g., changing state structure or CSS class names) even if the app still works for the user.
  2. **Testing User-Visible Behavior (RTL Philosophy) + Pure Logic Unit Tests:**
     - _Pros:_ Queries elements the way a user or screen reader finds them (labels, button names, alert roles, rendered temperatures) while mocking only the external network boundary (`fetch`); pairs UI flow tests with direct unit tests for pure functions (`locationsReducer`) and storage hooks (`useLocalStorage`).
     - _Cons:_ Requires proper semantic HTML and ARIA labels in components (which also improves accessibility).
- **Choice:** Behavior-driven component tests via RTL (`App.test.tsx`) combined with isolated unit tests for `locationsReducer` and `useLocalStorage`.
- **Justification:** Testing observable outcomes at the DOM and reducer boundaries guarantees that refactoring internal hooks or state shapes will not cause false test failures while still verifying every user requirement.
