import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { DistanceUnit, SavedLocation, TempUnit } from '../lib/types';

interface SettingsState {
  tempUnit: TempUnit;
  distanceUnit: DistanceUnit;
  favourites: SavedLocation[];
}

interface SettingsValue extends SettingsState {
  setTempUnit: (unit: TempUnit) => void;
  setDistanceUnit: (unit: DistanceUnit) => void;
  isFavourite: (query: string) => boolean;
  addFavourite: (location: SavedLocation) => void;
  removeFavourite: (query: string) => void;
}

const DEFAULTS: SettingsState = { tempUnit: 'c', distanceUnit: 'km', favourites: [] };

const SettingsContext = createContext<SettingsValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useLocalStorage<SettingsState>('atmos:settings:v1', DEFAULTS);

  const setTempUnit = useCallback(
    (tempUnit: TempUnit) => setState((prev) => ({ ...prev, tempUnit })),
    [setState],
  );

  const setDistanceUnit = useCallback(
    (distanceUnit: DistanceUnit) => setState((prev) => ({ ...prev, distanceUnit })),
    [setState],
  );

  const isFavourite = useCallback(
    (query: string) => state.favourites.some((f) => f.query === query),
    [state.favourites],
  );

  const addFavourite = useCallback(
    (location: SavedLocation) =>
      setState((prev) =>
        prev.favourites.some((f) => f.query === location.query)
          ? prev
          : { ...prev, favourites: [...prev.favourites, location] },
      ),
    [setState],
  );

  const removeFavourite = useCallback(
    (query: string) =>
      setState((prev) => ({
        ...prev,
        favourites: prev.favourites.filter((f) => f.query !== query),
      })),
    [setState],
  );

  const value = useMemo<SettingsValue>(
    () => ({
      ...state,
      setTempUnit,
      setDistanceUnit,
      isFavourite,
      addFavourite,
      removeFavourite,
    }),
    [state, setTempUnit, setDistanceUnit, isFavourite, addFavourite, removeFavourite],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsValue {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used inside <SettingsProvider>.');
  return context;
}