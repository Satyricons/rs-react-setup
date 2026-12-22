import { PRODUCTS } from '../data/constants';
import type { Product } from '../type/shop';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const initialState: { items: Product[]; selectedCategory: string } = {
  items: PRODUCTS,
  selectedCategory: 'all',
};

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
  },
});
