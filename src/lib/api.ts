import { readCache, writeCache } from './cache';
import type { ForecastResponse, SearchResult } from './types';

/** All requests go through the same-origin /api proxy — the API key never
 *  appears in the browser. */
const BASE = '/api';

const FORECAST_TTL = 10 * 60 * 1000; // 10 minutes
const SEARCH_TTL = 30 * 60 * 1000; // 30 minutes

export class WeatherApiError extends Error {
  readonly code?: number;

  constructor(message: string, code?: number) {
    super(message);
    this.name = 'WeatherApiError';
    this.code = code;
  }
}

async function request<T>(
  path: string,
  params: Record<string, string>,
  signal?: AbortSignal,
): Promise<T> {
  const search = new URLSearchParams({ ...params, aqi: 'no', alerts: 'no' });
  let response: Response;

  try {
    response = await fetch(`${BASE}/${path}?${search.toString()}`, {
      signal,
      headers: { accept: 'application/json' },
    });
  } catch (error) {
    if ((error as Error)?.name === 'AbortError') throw error;
    throw new WeatherApiError('Unable to reach the weather service.');
  }

  if (!response.ok) {
    let message = 'The weather service returned an error.';
    let code: number | undefined;
    try {
      const body = (await response.json()) as { error?: { message?: string; code?: number } };
      if (body?.error?.message) message = body.error.message;
      code = body?.error?.code;
    } catch {
      /* keep the default message */
    }
    throw new WeatherApiError(message, code);
  }

  return (await response.json()) as T;
}

export async function getForecast(query: string, signal?: AbortSignal): Promise<ForecastResponse> {
  const cacheKey = `forecast:${query}`;
  const cached = readCache<ForecastResponse>(cacheKey);
  if (cached) return cached;

  const data = await request<ForecastResponse>('forecast.json', { q: query, days: '3' }, signal);
  writeCache(cacheKey, data, FORECAST_TTL);
  return data;
}

export async function searchLocations(
  query: string,
  signal?: AbortSignal,
): Promise<SearchResult[]> {
  const cacheKey = `search:${query.toLowerCase()}`;
  const cached = readCache<SearchResult[]>(cacheKey);
  if (cached) return cached;

  const data = await request<SearchResult[]>('search.json', { q: query }, signal);
  writeCache(cacheKey, data, SEARCH_TTL);
  return data;
}