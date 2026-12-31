import { MapPin, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { useSettings } from '../context/SettingsContext';
import { convertTemp } from '../lib/format';
import { item } from '../lib/motion';
import type { ForecastResponse } from '../lib/types';
import { locationLabel } from '../lib/weather';
import { TemperatureDisplay } from './TemperatureDisplay';
import { WeatherIcon } from './WeatherIcon';

interface Props {
  data: ForecastResponse;
  isFavourite: boolean;
  onToggleFavourite: () => void;
}

function LocalClock({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const formatters = useMemo(
    () => ({
      time: new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }),
      date: new Intl.DateTimeFormat('en-GB', {
        timeZone,
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }),
    }),
    [timeZone],
  );

  return (
    <span>
      {formatters.date.format(now)}
      <span className="mx-1.5 text-silver/25">·</span>
      <span className="tabular">{formatters.time.format(now)}</span>
    </span>
  );
}

export function CurrentWeather({ data, isFavourite, onToggleFavourite }: Props) {
  const { tempUnit } = useSettings();
  const { current, location, forecast } = data;
  const today = forecast.forecastday[0];

  const high = convertTemp(today.day.maxtemp_c, today.day.maxtemp_f, tempUnit);
  const low = convertTemp(today.day.mintemp_c, today.day.mintemp_f, tempUnit);
  const feels = convertTemp(current.feelslike_c, current.feelslike_f, tempUnit);
  const rainChance = today.day.daily_chance_of_rain;

  return (
    <motion.section variants={item} className="relative pt-14 text-center sm:pt-20">
      {/* Floating save button */}
      <button
        type="button"
        onClick={onToggleFavourite}
        aria-label={isFavourite ? 'Remove from saved locations' : 'Save this location'}
        aria-pressed={isFavourite}
        className="absolute right-0 top-14 rounded-full p-2 text-silver/50 transition-colors duration-200 hover:bg-white/5 hover:text-snow sm:top-20"
      >
        <Star
          className="h-4 w-4"
          strokeWidth={1.5}
          fill={isFavourite ? 'currentColor' : 'none'}
          aria-hidden="true"
        />
      </button>

      {/* Location */}
      <div className="flex items-center justify-center gap-1.5">
        <MapPin className="h-3.5 w-3.5 text-silver/50" strokeWidth={1.5} aria-hidden="true" />
        <h1 className="text-[15px] font-normal tracking-wide text-snow/95">{location.name}</h1>
      </div>
      <p className="mt-1 text-[13px] text-silver/50">
        <LocalClock timeZone={location.tz_id} />
      </p>
      {location.region || location.country ? (
        <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-silver/35">
          {locationLabel({ name: location.region || '', country: location.country })}
        </p>
      ) : null}

      {/* Temperature + condition glyph */}
      <div className="mt-10 flex items-center justify-center gap-3 sm:mt-12 sm:gap-5">
        <TemperatureDisplay
          c={current.temp_c}
          f={current.temp_f}
          className="text-[clamp(5.5rem,20vw,10.5rem)] font-extralight leading-[0.85] tracking-[-0.05em] text-snow"
        />
        <WeatherIcon
          code={current.condition.code}
          isDay={current.is_day === 1}
          className="h-14 w-14 shrink-0 drop-shadow-[0_4px_24px_rgba(255,255,255,0.12)] sm:h-20 sm:w-20"
        />
      </div>

      {/* Condition */}
      <p
        className="mt-5 text-[19px] font-light tracking-tight text-snow/90 sm:text-xl"
        aria-live="polite"
      >
        {current.condition.text}
      </p>

      {/* H / L */}
      <p className="mt-1.5 text-[15px] text-silver/70">
        H <span className="tabular">{high}°</span>
        <span className="mx-2 text-silver/25">·</span>
        L <span className="tabular">{low}°</span>
      </p>

      {/* Feels + rain */}
      <p className="mt-4 text-sm text-silver/50">
        Feels like <span className="tabular">{feels}°</span>
        {rainChance >= 20 && (
          <>
            <span className="mx-2 text-silver/25">·</span>
            <span className="tabular">{rainChance}%</span> chance of rain
          </>
        )}
      </p>
    </motion.section>
  );
}