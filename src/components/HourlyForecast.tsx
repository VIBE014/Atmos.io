import { useMemo } from 'react';
import { useSettings } from '../context/SettingsContext';
import { buildHourly, convertTemp, hourLabel } from '../lib/format';
import type { ForecastResponse } from '../lib/types';
import { WeatherIcon } from './WeatherIcon';

interface Props {
  data: ForecastResponse;
}

export function HourlyForecast({ data }: Props) {
  const { tempUnit } = useSettings();
  const { location, forecast } = data;

  const hours = useMemo(
    () => buildHourly(forecast.forecastday, location.localtime_epoch),
    [forecast.forecastday, location.localtime_epoch],
  );

  return (
    <div className="no-scrollbar -mx-5 snap-x snap-mandatory overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <div className="flex gap-0.5 rounded-2xl border border-white/[0.06] bg-white/[0.025] px-1.5 py-1.5">
        {hours.map((hour, index) => {
          const isNow = index === 0;
          return (
            <div
              key={hour.time_epoch}
              className={`flex w-[68px] shrink-0 snap-start flex-col items-center gap-1.5 rounded-xl py-4 transition-colors duration-200 ${
                isNow ? 'bg-white/[0.05]' : 'hover:bg-white/[0.03]'
              }`}
            >
              <span
                className={`text-[10px] uppercase tracking-[0.14em] ${
                  isNow ? 'text-silver/70' : 'text-silver/40'
                }`}
              >
                {isNow ? 'Now' : hourLabel(hour.time_epoch, location.tz_id)}
              </span>
              <WeatherIcon
                code={hour.condition.code}
                isDay={hour.is_day === 1}
                className="h-6 w-6"
              />
              <span className="tabular text-[15px] font-light text-snow/90">
                {convertTemp(hour.temp_c, hour.temp_f, tempUnit)}°
              </span>
              <span
                className={`tabular text-[10px] ${
                  hour.chance_of_rain > 0 ? 'text-mist/80' : 'text-silver/20'
                }`}
              >
                {hour.chance_of_rain}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}