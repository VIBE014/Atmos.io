import { useCallback, useEffect, useState } from 'react';
import { getForecast } from '../lib/api';
import type { ForecastResponse } from '../lib/types';

export type WeatherStatus = 'idle' | 'loading' | 'success' | 'error';

interface State {
  status: WeatherStatus;
  data: ForecastResponse | null;
  error: string | null;
}

export function useWeather(query: string) {
  const [state, setState] = useState<State>({
    status: query ? 'loading' : 'idle',
    data: null,
    error: null,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!query) {
      setState({ status: 'idle', data: null, error: null });
      return;
    }

    const controller = new AbortController();
    let active = true;

    // Keep the previous reading visible while the next one loads.
    setState((prev) => ({ status: 'loading', data: prev.data, error: null }));

    getForecast(query, controller.signal)
      .then((data) => {
        if (active) setState({ status: 'success', data, error: null });
      })
      .catch((error: unknown) => {
        if (!active || controller.signal.aborted) return;
        setState({
          status: 'error',
          data: null,
          error: error instanceof Error ? error.message : 'Something went wrong.',
        });
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [query, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { ...state, retry };
}