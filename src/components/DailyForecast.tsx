import { useMemo } from 'react';
import { useSettings } from '../context/SettingsContext';
import { convertTemp, weekdayLabel } from '../lib/format';
import type { ForecastResponse } from '../lib/types';
import { WeatherIcon } from './WeatherIcon';

interface Props {
  data: ForecastResponse;
}

export function DailyForecast({ data }: Props) {
  const { tempUnit } = useSettings();
  const { location, forecast } = data;

  const bounds = useMemo(() => {
    const mins = forecast.forecastday.map((d) => d.day.mintemp_c);
    const maxs = forecast.forecastday.map((d) => d.day.maxtemp_c);
    const min = Math.min(...mins);
    const max = Math.max(...maxs);
    return { min, range: max - min || 1 };
  }, [forecast.forecastday]);

  return (
    <div className="divide-y divide-white/[0.06]">
      {forecast.forecastday.map((day, index) => {
        const high = convertTemp(day.day.maxtemp_c, day.day.maxtemp_f, tempUnit);
        const low = convertTemp(day.day.mintemp_c, day.day.mintemp_f, tempUnit);
        const lowPct = ((day.day.mintemp_c - bounds.min) / bounds.range) * 100;
        const highPct = ((day.day.maxtemp_c - bounds.min) / bounds.range) * 100;

        return (
          <div key={day.date_epoch} className="flex items-center gap-3 py-4 sm:gap-4">
            <span className="w-11 shrink-0 text-sm text-snow/85 sm:w-14">
              {index === 0 ? 'Today' : weekdayLabel(day.date_epoch, location.tz_id)}
            </span>

            <WeatherIcon
              code={day.day.condition.code}
              isDay
              className="h-7 w-7 shrink-0"
            />

            <span className="hidden min-w-0 flex-1 truncate text-sm text-silver/55 sm:block">
              {day.day.condition.text}
            </span>

            <div className="ml-auto flex items-center gap-2 sm:ml-0 sm:flex-1">
              <span className="tabular w-7 text-right text-sm text-silver/40">{low}°</span>
              <div className="relative hidden h-1 flex-1 overflow-hidden rounded-full bg-white/[0.07] sm:block">
                <div
                  className="absolute inset-y-0 rounded-full"
                  style={{
                    left: `${lowPct}%`,
                    width: `${Math.max(highPct - lowPct, 4)}%`,
                    background:
                      'linear-gradient(90deg, rgba(255,255,255,0.25), var(--accent, #bfc4ca))',
                  }}
                />
              </div>
              <span className="tabular w-7 text-sm text-snow/90">{high}°</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}