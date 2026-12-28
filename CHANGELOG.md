# Decision log — Mini-shop (Task 3)

## Session 1 — Setup & State Management Choice

### Decisions

- **State library:** Chose **Redux Toolkit** (`@reduxjs/toolkit` + `react-redux`) over Zustand for a structured slice-based architecture and seamless pairing with RTK Query in Task 4.

## Session 2 — Store, Types & Cart Add Logic

### Changes

- Defined TypeScript types (`Product`, `CartItem`, `Theme`) in `src/type/shop.ts`.
- Configured Redux Toolkit store (`products` and `cart` slices) and exported typed `RootState`, `AppDispatch`, and `addProduct` action.
- Implemented `addProduct` reducer in `cartSlice` to add products and increment `count` without duplicates.
- Connected `Products` component to dispatch `addProduct` on button click.

# Session 3 — Cart Quantity Controls & Product List Fixes

### Changes

- Added `deleteProduct` (decrement count or remove item when count reaches 1) and `deleteAllProduct` (remove item completely) reducers in `cartSlice.ts`.
- Exported `deleteProduct` and `deleteAllProduct` actions from `Store.ts`.
- Built `Cart` component with increment (`+`), decrement (`-`), and remove (`❌`) controls.
- Fixed list key warning in `Products.tsx` by removing the redundant fragment wrapper inside `.map()`.

## Session 4 — Cart Summary Totals & Responsive Layout

### Changes

- Added total cost (`.toFixed(2)`) and total item quantity calculation in `Cart.tsx` using `.reduce()`.
- Updated `App.css` with a responsive sticky header, scrollable cart item list, and CSS custom properties (`:root` and `[data-theme='dark']`) prepared for light/dark theme switching.

## Session 5 — Cart Component Decomposition & Layout Alignment

### Changes

- Split cart UI into modular components (`Cart.tsx`, `CartItems.tsx`, and `TotalCost.tsx`) to keep functions concise and isolate Redux subscriptions.
- Replaced empty-state placeholder `<p></p>` with clean conditional rendering (`null` / empty cart message) and updated length checks to `.length > 0` to satisfy Oxlint rules.
- Styled `.cartItemTitle` (single-line ellipsis truncation) and `.cartControls` (`flex-shrink: 0`, `white-space: nowrap`) in `App.css` so quantity controls stay aligned on one line.

## Session 6 — Light/Dark Theme via React Context API

### Decisions & Changes

- **Theme State in React Context:** Implemented `ThemeContext`, `ThemeProvider`, and `useTheme` custom hook in `src/context/ThemeContext.tsx`.
- **DOM Synchronization:** Updated `document.documentElement.dataset.theme` inside `useEffect` (satisfying Oxlint's `prefer-dom-node-dataset` rule and the task's DOM manipulation rules).
- **UI Control:** Created `ThemeToggle` button in the header and wrapped the app in `ThemeProvider` in `App.tsx`.

## Session 7 — Root-Level ThemeProvider & Context vs Store Rationale

### Changes

- Moved `ThemeProvider` to wrap the entire application root in `App.tsx` (alongside Redux `Provider`) so all components can access the theme context.
- Structured semantic `<header>` and `<main>` layout at the top level.

## Session 8 — Cart Persistence via localStorage

### Changes

- Added `loadCartItems` helper with safe `JSON.parse` validation and hydrated initial cart state via `preloadedState` in `Store.ts`.
- Subscribed to store updates (`store.subscribe`) to persist `cart.items` to `localStorage` across page reloads.

## Session 9 — Unit & E2E Testing and Architecture Rationale

### Changes

- **Unit & Integration Tests (Vitest + RTL):**
  - Added `src/components/cartSlice.test.ts` covering initial state, `addProduct` (new item & count increment), `deleteProduct` (count decrement & removal at 1), and `deleteAllProduct`.
  - Updated `src/App.test.tsx` to test cart interactions (`+`, `-`, remove, totals), category filtering, and light/dark theme switching via `ThemeContext`.
  - Achieved **94.36% statements** and **93.65% lines** test coverage (exceeding the 80% threshold).
- **End-to-End Tests (Playwright):**
  - Verified key user journeys against the production preview build (`pnpm e2e`): adding items to cart, updating quantities, cart persistence across reloads (`localStorage`), and theme toggling.

### Rationale: Context API vs. Redux Store

- **Theme in React Context (`ThemeContext`):** Theme (`light` / `dark`) changes infrequently and affects the entire UI globally via CSS custom properties (`document.documentElement.dataset.theme` updated inside `useEffect`). Context provides a lightweight way to share this setting without extra boilerplate.
- **Cart & Products in Redux Store (`cartSlice`, `productsSlice`):** Cart state updates frequently as users add items and adjust quantities. `React Context` lacks selective subscriptions—every consumer re-renders whenever the context value changes. Using Redux Toolkit allows components (`Products`, `CartItems`, `TotalCost`) to subscribe only to the exact state slices they need, preventing unnecessary re-renders across unrelated parts of the app.
