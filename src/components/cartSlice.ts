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
      }
    },
    deleteProduct: (state, action: PayloadAction<number>) => {
      const existingItem = state.items.find((item) => item.product.id === action.payload);
      if (existingItem && existingItem.count > 1) {
        existingItem.count -= 1;
      } else {
        state.items = state.items.filter((element) => element.product.id !== action.payload);
      }
    },

    deleteAllProduct: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((element) => element.product.id !== action.payload);
    },

    // getAllPrice:(state):number => {
    //   console.log(
    //     state.items.reduce((acc, element) => acc + element.product.price, 0)
    //   )
    //   return 22
    // }
  },
});
