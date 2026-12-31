import { LocateFixed, Menu, Search } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { EmptyState } from './components/EmptyState';
import { LocationSearch } from './components/LocationSearch';
import { SavedLocations } from './components/SavedLocations';
import { WeatherDashboard } from './components/WeatherDashboard';
import { WeatherIconDefs } from './components/WeatherIconDefs';
import { useSettings } from './context/SettingsContext';
import { useLowPower } from './hooks/useLowPower';
import type { SavedLocation, SearchResult } from './lib/types';

const ACTIVE_QUERY_KEY = 'atmos:active';

export default function App() {
  const { favourites, isFavourite, addFavourite, removeFavourite } = useSettings();
  const lowPower = useLowPower();

  const [activeQuery, setActiveQuery] = useState<string>(() => {
    try {
      return window.localStorage.getItem(ACTIVE_QUERY_KEY) || '';
    } catch {
      return '';
    }
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (activeQuery) window.localStorage.setItem(ACTIVE_QUERY_KEY, activeQuery);
    } catch {
      /* ignore quota errors */
    }
  }, [activeQuery]);

  const handleUseLocation = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }
    setLocating(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        setActiveQuery(`${pos.coords.latitude.toFixed(4)},${pos.coords.longitude.toFixed(4)}`);
      },
      (err) => {
        setLocating(false);
        const messages: Record<number, string> = {
          1: 'Location permission was denied.',
          2: 'Your location is currently unavailable.',
          3: 'Location request timed out.',
        };
        setGeoError(messages[err.code] ?? 'Unable to determine your location.');
      },
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 60_000 },
    );
  }, []);

  const handleToggleFavourite = useCallback(
    (location: SavedLocation) => {
      if (isFavourite(location.query)) removeFavourite(location.query);
      else addFavourite(location);
    },
    [isFavourite, addFavourite, removeFavourite],
  );

  const handleSelectSearch = useCallback((result: SearchResult) => {
    setSearchOpen(false);
    setActiveQuery(`${result.lat},${result.lon}`);
  }, []);

  const handleSelectSaved = useCallback((location: SavedLocation) => {
    setSavedOpen(false);
    setActiveQuery(location.query);
  }, []);

  return (
    <MotionConfig reducedMotion={lowPower ? 'always' : 'user'}>
      <WeatherIconDefs />

      <div className="relative flex min-h-full flex-col">
        <Header
          onOpenSaved={() => setSavedOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onUseLocation={handleUseLocation}
          locating={locating}
        />

        <main className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-5 pb-20 sm:px-8">
          {activeQuery ? (
            <WeatherDashboard query={activeQuery} onToggleFavourite={handleToggleFavourite} />
          ) : (
            <EmptyState
              onSearch={() => setSearchOpen(true)}
              onUseLocation={handleUseLocation}
              locating={locating}
              error={geoError}
            />
          )}
        </main>

        <LocationSearch
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelect={handleSelectSearch}
        />

        <SavedLocations
          open={savedOpen}
          onClose={() => setSavedOpen(false)}
          favourites={favourites}
          activeQuery={activeQuery}
          onSelect={handleSelectSaved}
          onRemove={removeFavourite}
        />
      </div>
    </MotionConfig>
  );
}

interface HeaderProps {
  onOpenSaved: () => void;
  onOpenSearch: () => void;
  onUseLocation: () => void;
  locating: boolean;
}

function Header({ onOpenSaved, onOpenSearch, onUseLocation, locating }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-gradient-to-b from-[#08090B]/85 via-[#08090B]/45 to-transparent">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-5 sm:px-8">
        <button
          type="button"
          onClick={onOpenSaved}
          aria-label="Open saved locations"
          className="rounded-full p-2 text-silver/70 transition-colors duration-200 hover:bg-white/[0.06] hover:text-snow"
        >
          <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </button>

        <span className="text-[11px] font-medium uppercase tracking-[0.36em] text-snow/80">
          ATMOS
        </span>

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={onUseLocation}
            disabled={locating}
            aria-label="Use my current location"
            className="rounded-full p-2 text-silver/70 transition-colors duration-200 hover:bg-white/[0.06] hover:text-snow disabled:opacity-40"
          >
            <LocateFixed className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search locations"
            className="rounded-full p-2 text-silver/70 transition-colors duration-200 hover:bg-white/[0.06] hover:text-snow"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}