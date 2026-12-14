import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useLocalStorage } from './useLocalStorage';

describe('useLocalStorage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns initial value when storage is empty and updates storage on change', () => {
    const { result } = renderHook(() => useLocalStorage('test_key', ['Minsk']));
    expect(result.current[0]).toEqual(['Minsk']);

    act(() => {
      result.current[1](['Minsk', 'London']);
    });

    expect(result.current[0]).toEqual(['Minsk', 'London']);
    expect(JSON.parse(window.localStorage.getItem('test_key') ?? '[]')).toEqual([
      'Minsk',
      'London',
    ]);
  });

  it('falls back to initial value when stored JSON is malformed', () => {
    window.localStorage.setItem('broken_key', '{not-valid-json');
    const { result } = renderHook(() => useLocalStorage('broken_key', 'default'));
    expect(result.current[0]).toBe('default');
  });
});
