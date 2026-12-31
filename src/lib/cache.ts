const PREFIX = 'atmos:v1:';
const hasStorage = typeof window !== 'undefined' && 'localStorage' in window;

interface Envelope<T> {
  value: T;
  expires: number;
}

export function readCache<T>(key: string): T | null {
  if (!hasStorage) return null;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Envelope<T>;
    if (typeof parsed?.expires !== 'number' || parsed.expires < Date.now()) {
      window.localStorage.removeItem(PREFIX + key);
      return null;
    }
    return parsed.value;
  } catch {
    return null;
  }
}

export function writeCache<T>(key: string, value: T, ttlMs: number): void {
  if (!hasStorage) return;
  try {
    window.localStorage.setItem(
      PREFIX + key,
      JSON.stringify({ value, expires: Date.now() + ttlMs } satisfies Envelope<T>),
    );
  } catch {
    // Storage full or blocked — caching is an optimisation, never a requirement.
  }
}