import type { DistanceUnit, ForecastDay, HourData, TempUnit } from './types';

export function convertTemp(c: number, f: number, unit: TempUnit): number {
  return Math.round(unit === 'c' ? c : f);
}

export function convertWind(kph: number, mph: number, unit: DistanceUnit): string {
  return unit === 'km' ? `${Math.round(kph)} km/h` : `${Math.round(mph)} mph`;
}

export function convertDistance(km: number, miles: number, unit: DistanceUnit): string {
  return unit === 'km'
    ? `${Math.round(km)} km`
    : `${miles < 10 ? miles.toFixed(1) : Math.round(miles)} mi`;
}

export function convertPressure(mb: number, inches: number, unit: DistanceUnit): string {
  return unit === 'km' ? `${Math.round(mb)} hPa` : `${inches.toFixed(2)} inHg`;
}

export function timeLabel(epoch: number, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(epoch * 1000));
}

export function hourLabel(epoch: number, timeZone: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    hour12: true,
  }).format(new Date(epoch * 1000));
}

export function weekdayLabel(epoch: number, timeZone: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
  }).format(new Date(epoch * 1000));
}

/** Build a continuous 24-hour window starting from roughly now. */
export function buildHourly(days: ForecastDay[], nowEpoch: number): HourData[] {
  const all = days.flatMap((day) => day.hour);
  return all.filter((hour) => hour.time_epoch >= nowEpoch - 1800).slice(0, 24);
}