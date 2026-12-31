import { Loader2, MapPin, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { searchLocations } from '../lib/api';
import { EASE } from '../lib/motion';
import type { SearchResult } from '../lib/types';
import { locationLabel } from '../lib/weather';

interface Props {
  open: boolean;
  onClose: () => void;
  onSelect: (result: SearchResult) => void;
}

type Status = 'idle' | 'loading' | 'empty' | 'error';

export function LocationSearch({ open, onClose, onSelect }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [highlight, setHighlight] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const debounced = useDebouncedValue(query, 250);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setResults([]);
    setStatus('idle');
    setHighlight(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const term = debounced.trim();
    if (term.length < 2) {
      setResults([]);
      setStatus('idle');
      return;
    }

    const controller = new AbortController();
    setStatus('loading');

    searchLocations(term, controller.signal)
      .then((found) => {
        setResults(found);
        setHighlight(0);
        setStatus(found.length ? 'idle' : 'empty');
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setResults([]);
        setStatus('error');
      });

    return () => controller.abort();
  }, [debounced, open]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (!results.length) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlight((i) => (i + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlight((i) => (i - 1 + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const result = results[highlight];
      if (result) onSelect(result);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-[#08090B]/85"
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search locations"
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="mx-auto mt-[12vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141619] shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={handleKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
              <Search className="h-4 w-4 shrink-0 text-silver/35" strokeWidth={1.5} aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search for a city…"
                aria-label="Search for a city"
                autoComplete="off"
                spellCheck={false}
                className="h-14 flex-1 bg-transparent text-[15px] text-snow outline-none placeholder:text-silver/30"
              />
              {status === 'loading' && (
                <Loader2
                  className="h-4 w-4 shrink-0 animate-spin text-silver/30"
                  aria-hidden="true"
                />
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-full p-1.5 text-silver/40 transition-colors duration-200 hover:bg-white/5 hover:text-snow"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-1.5">
              {status === 'idle' && query.trim().length < 2 && (
                <p className="px-3 py-8 text-center text-sm text-silver/35">
                  Type at least two characters to search.
                </p>
              )}

              {status === 'empty' && (
                <p className="px-3 py-8 text-center text-sm text-silver/35">
                  No locations match “{query.trim()}”.
                </p>
              )}

              {status === 'error' && (
                <p role="alert" className="px-3 py-8 text-center text-sm text-silver/45">
                  Location search is unavailable right now.
                </p>
              )}

              {results.map((result, index) => (
                <button
                  key={result.id}
                  type="button"
                  onClick={() => onSelect(result)}
                  onMouseEnter={() => setHighlight(index)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-150 ${
                    index === highlight ? 'bg-white/[0.06]' : ''
                  }`}
                >
                  <MapPin
                    className="h-4 w-4 shrink-0 text-silver/30"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm text-snow/90">{result.name}</span>
                    <span className="block truncate text-xs text-silver/45">
                      {locationLabel({ name: result.region || '', country: result.country })}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}