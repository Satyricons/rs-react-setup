import { describe, expect, it } from 'vitest';
import type { SavedLocation } from '../types/weather';
import { locationsReducer } from './locationsReducer';

const sampleLocation: SavedLocation = {
  id: '53.900_27.567',
  name: 'Minsk, Belarus',
  latitude: 53.9,
  longitude: 27.567,
  units: 'metric',
  status: 'idle',
};

describe('locationsReducer', () => {
  it('adds a new location and prevents duplicates', () => {
    const added = locationsReducer([], { type: 'ADD_LOCATION', payload: sampleLocation });
    expect(added).toHaveLength(1);
    expect(added[0].name).toBe('Minsk, Belarus');

    const duplicate = locationsReducer(added, { type: 'ADD_LOCATION', payload: sampleLocation });
    expect(duplicate).toHaveLength(1);
  });

  it('transitions through FETCH_START, FETCH_SUCCESS, and FETCH_ERROR', () => {
    const loading = locationsReducer([sampleLocation], {
      type: 'FETCH_START',
      payload: { id: sampleLocation.id },
    });
    expect(loading[0].status).toBe('loading');

    const success = locationsReducer(loading, {
      type: 'FETCH_SUCCESS',
      payload: {
        id: sampleLocation.id,
        weather: { tempC: 15, code: 0, fetchedAt: 1000 },
      },
    });
    expect(success[0].status).toBe('success');
    expect(success[0].weather?.tempC).toBe(15);

    const errored = locationsReducer(success, {
      type: 'FETCH_ERROR',
      payload: { id: sampleLocation.id, error: 'Network error' },
    });
    expect(errored[0].status).toBe('error');
    expect(errored[0].error).toBe('Network error');
  });

  it('removes a location by id', () => {
    const result = locationsReducer([sampleLocation], {
      type: 'REMOVE_LOCATION',
      payload: { id: sampleLocation.id },
    });
    expect(result).toHaveLength(0);
  });
});
