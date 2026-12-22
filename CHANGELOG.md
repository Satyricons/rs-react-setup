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
