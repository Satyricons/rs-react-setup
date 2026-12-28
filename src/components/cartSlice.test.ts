import { describe, expect, it } from 'vitest';
import { cartSlice } from './cartSlice';
import { addProduct, deleteAllProduct, deleteProduct } from './Store';
import type { Product } from '../type/shop';

const mockProduct: Product = {
  id: 1,
  title: 'Test Backpack',
  price: 50,
  description: 'Test description',
  category: "men's clothing",
  image: 'https://example.com',
  rating: { rate: 4.5, count: 10 },
};

describe('cartSlice', () => {
  it('should return initial empty state', () => {
    const state = cartSlice.reducer(undefined, { type: '' });
    expect(state).toEqual({ items: [] });
  });

  it('should add a new product with count 1', () => {
    const nextState = cartSlice.reducer({ items: [] }, addProduct(mockProduct));
    expect(nextState.items).toEqual([{ product: mockProduct, count: 1 }]);
  });

  it('should increment count when adding existing product', () => {
    const stateWithItem = { items: [{ product: mockProduct, count: 1 }] };
    const nextState = cartSlice.reducer(stateWithItem, addProduct(mockProduct));
    expect(nextState.items).toHaveLength(1);
    expect(nextState.items[0].count).toBe(2);
  });

  it('should decrement count when deleteProduct is called and count > 1', () => {
    const stateWithItem = { items: [{ product: mockProduct, count: 2 }] };
    const nextState = cartSlice.reducer(stateWithItem, deleteProduct(mockProduct.id));
    expect(nextState.items).toHaveLength(1);
    expect(nextState.items[0].count).toBe(1);
  });

  it('should remove item when deleteProduct is called and count is 1', () => {
    const stateWithItem = { items: [{ product: mockProduct, count: 1 }] };
    const nextState = cartSlice.reducer(stateWithItem, deleteProduct(mockProduct.id));
    expect(nextState.items).toEqual([]);
  });

  it('should remove item completely when deleteAllProduct is called', () => {
    const stateWithItem = { items: [{ product: mockProduct, count: 3 }] };
    const nextState = cartSlice.reducer(stateWithItem, deleteAllProduct(mockProduct.id));
    expect(nextState.items).toEqual([]);
  });
});
