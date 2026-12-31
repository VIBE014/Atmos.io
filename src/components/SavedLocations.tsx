import { MapPin, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect } from 'react';
import { EASE } from '../lib/motion';
import type { SavedLocation } from '../lib/types';
import { locationLabel } from '../lib/weather';

interface Props {
  open: boolean;
  onClose: () => void;
  favourites: SavedLocation[];
  activeQuery: string | null;
  onSelect: (location: SavedLocation) => void;
  onRemove: (query: string) => void;
}

export function SavedLocations({
  open,
  onClose,
  favourites,
  activeQuery,
  onSelect,
  onRemove,
}: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-40 bg-[#08090B]/70"
            onClick={onClose}
            role="presentation"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Saved locations"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-y-0 left-0 z-50 flex w-[min(21rem,88vw)] flex-col border-r border-white/[0.08] bg-[#141619] shadow-[24px_0_80px_rgba(0,0,0,0.5)]"
          >
            <header className="flex items-center justify-between px-5 py-5">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-silver/50">
                Saved locations
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close saved locations"
                className="rounded-full p-1.5 text-silver/40 transition-colors duration-200 hover:bg-white/5 hover:text-snow"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-3 pb-6">
              {favourites.length === 0 ? (
                <div className="px-3 py-10 text-center">
                  <MapPin className="mx-auto h-6 w-6 text-silver/25" strokeWidth={1.25} aria-hidden="true" />
                  <p className="mt-4 text-sm text-silver/50">No saved locations yet.</p>
                  <p className="mt-1 text-xs text-silver/35">
                    Tap the star on any location to save it.
                  </p>
                </div>
              ) : (
                <ul className="space-y-0.5">
                  {favourites.map((location) => {
                    const active = location.query === activeQuery;
                    return (
                      <li key={location.query}>
                        <div
                          className={`group flex items-center gap-1 rounded-lg transition-colors duration-150 ${
                            active ? 'bg-white/[0.07]' : 'hover:bg-white/[0.04]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => onSelect(location)}
                            aria-current={active ? 'true' : undefined}
                            className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left"
                          >
                            <MapPin
                              className="h-4 w-4 shrink-0 text-silver/35"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm text-snow/90">
                                {location.name}
                              </span>
                              <span className="block truncate text-xs text-silver/45">
                                {locationLabel({
                                  name: location.region || '',
                                  country: location.country,
                                })}
                              </span>
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemove(location.query)}
                            aria-label={`Remove ${location.name}`}
                            className="mr-1.5 rounded-full p-1.5 text-silver/30 opacity-0 transition-all duration-150 hover:bg-white/5 hover:text-snow focus-visible:opacity-100 group-hover:opacity-100"
                          >
                            <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}