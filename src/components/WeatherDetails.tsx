import {
  ArrowUp,
  Droplets,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  Sun,
  Wind,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { convertDistance, convertPressure, convertWind } from '../lib/format';
import type { ForecastResponse } from '../lib/types';
import { uvLabel } from '../lib/weather';

interface Props {
  data: ForecastResponse;
}

interface Tile {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  rotate?: number;
}

export function WeatherDetails({ data }: Props) {
  const { distanceUnit } = useSettings();
  const { current, forecast } = data;
  const astro = forecast.forecastday[0].astro;

  const tiles: Tile[] = [
    { icon: Droplets, label: 'Humidity', value: `${current.humidity}%` },
    {
      icon: Wind,
      label: 'Wind',
      value: convertWind(current.wind_kph, current.wind_mph, distanceUnit),
    },
    {
      icon: ArrowUp,
      label: 'Direction',
      value: current.wind_dir,
      hint: `${Math.round(current.wind_degree)}°`,
      rotate: current.wind_degree,
    },
    {
      icon: Sun,
      label: 'UV index',
      value: `${Math.round(current.uv)}`,
      hint: uvLabel(current.uv),
    },
    {
      icon: Eye,
      label: 'Visibility',
      value: convertDistance(current.vis_km, current.vis_miles, distanceUnit),
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: convertPressure(current.pressure_mb, current.pressure_in, distanceUnit),
    },
    { icon: Sunrise, label: 'Sunrise', value: astro.sunrise },
    { icon: Sunset, label: 'Sunset', value: astro.sunset },
  ];

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {tiles.map(({ icon: Icon, label, value, hint, rotate }) => (
        <div
          key={label}
          className="rounded-2xl border border-white/[0.06] bg-white/[0.03] px-4 py-4 transition-colors duration-200 hover:border-white/[0.12] hover:bg-white/[0.045]"
        >
          <div className="flex items-center gap-1.5 text-silver/45">
            <Icon
              className="h-3.5 w-3.5"
              strokeWidth={1.5}
              style={rotate !== undefined ? { transform: `rotate(${rotate}deg)` } : undefined}
              aria-hidden="true"
            />
            <span className="text-[10px] uppercase tracking-[0.12em]">{label}</span>
          </div>
          <p className="tabular mt-2.5 text-[18px] font-light leading-none text-snow/90">
            {value}
            {hint && <span className="ml-1.5 text-xs text-silver/40">{hint}</span>}
          </p>
        </div>
      ))}
    </div>
  );
}