import { Cloud, LocateFixed, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { container, item } from '../lib/motion';

interface Props {
  onSearch: () => void;
  onUseLocation: () => void;
  locating: boolean;
  error: string | null;
}

export function EmptyState({ onSearch, onUseLocation, locating, error }: Props) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="flex min-h-[72vh] flex-col items-center justify-center px-4 text-center"
    >
      <motion.div variants={item}>
        <Cloud className="h-12 w-12 text-silver/25" strokeWidth={1} aria-hidden="true" />
      </motion.div>

      <motion.h2
        variants={item}
        className="mt-7 text-2xl font-light tracking-tight text-snow sm:text-3xl"
      >
        Where are you?
      </motion.h2>

      <motion.p variants={item} className="mt-3 max-w-sm text-sm leading-relaxed text-silver/55">
        Search for any city in the world, or use your current location to see the weather.
      </motion.p>

      <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onSearch}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-snow px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:bg-white"
        >
          <Search className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          Search locations
        </button>

        <button
          type="button"
          onClick={onUseLocation}
          disabled={locating}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 px-5 py-2.5 text-sm text-snow transition-colors duration-200 hover:bg-white/5 disabled:opacity-50"
        >
          <LocateFixed className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          {locating ? 'Locating…' : 'Use my location'}
        </button>
      </motion.div>

      {error && (
        <motion.p variants={item} role="status" className="mt-5 text-xs text-silver/45">
          {error}
        </motion.p>
      )}
    </motion.div>
  );
}