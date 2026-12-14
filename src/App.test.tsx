import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

function mockJsonResponse(body: unknown, ok = true, status = 200): Response {
  return {
    ok,
    status,
    headers: new Headers({ 'content-type': 'application/json' }),
    json: () => Promise.resolve(body),
  } as Response;
}

describe('Weather Dashboard Search & Saved Locations', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('searches a city, saves it, refreshes, and removes it', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        mockJsonResponse({
          results: [
            { id: 1, name: 'Minsk', latitude: 53.9, longitude: 27.567, country: 'Belarus' },
          ],
        }),
      )
      .mockResolvedValueOnce(
        mockJsonResponse({ current: { temperature_2m: 18.4, weather_code: 1 } }),
      )
      .mockResolvedValueOnce(
        mockJsonResponse({ current: { temperature_2m: 20.1, weather_code: 0 } }),
      );

    render(<App />);
    await user.type(screen.getByLabelText(/city name/iu), 'Minsk');
    await user.click(screen.getByRole('button', { name: /search/iu }));

    expect(await screen.findByText('Minsk, Belarus')).toBeInTheDocument();
    expect(screen.getByText('18°C')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^save$/iu }));
    await user.click(screen.getByRole('button', { name: /refresh/iu }));
    expect(await screen.findByText('20°C')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /remove/iu }));
    await waitFor(() => {
      expect(screen.getByText(/no saved locations yet/iu)).toBeInTheDocument();
    });
  });
});

describe('Weather Dashboard Errors & Boundary', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('displays an error message when city is not found and supports imperial units', async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(mockJsonResponse({ results: [] }));

    render(<App />);
    await user.selectOptions(screen.getByLabelText(/temperature units/iu), 'imperial');
    await user.type(screen.getByLabelText(/city name/iu), 'UnknownCity');
    await user.click(screen.getByRole('button', { name: /search/iu }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/city "UnknownCity" not found/iu);
  });

  it('renders ErrorBoundary fallback when render error is triggered', async () => {
    const user = userEvent.setup();
    vi.spyOn(console, 'error').mockImplementation(() => {});

    render(<App />);
    await user.click(screen.getByRole('button', { name: /trigger render error/iu }));

    expect(screen.getByRole('alert')).toHaveTextContent(/something went wrong/iu);
    await user.click(screen.getByRole('button', { name: /try again/iu }));
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });
});
