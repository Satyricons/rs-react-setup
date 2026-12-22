import type { Product } from '../type/shop';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const initialState: { items: { product: Product; count: number }[] } = {
  items: [],
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find((item) => item.product.id === action.payload.id);

      if (existingItem) {
        existingItem.count += 1;
      } else {
        state.items = [...state.items, { product: action.payload, count: 1 }];

        console.log(state.items);
      }
    },
  },
});
