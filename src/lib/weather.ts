export type ConditionKind = 'clear' | 'cloudy' | 'rain' | 'snow' | 'thunder' | 'fog';

export interface WeatherTheme {
  id: string;
  kind: ConditionKind;
  isDay: boolean;
  isSunset: boolean;
  skyTop: string;
  skyMid: string;
  skyBottom: string;
  accent: string;
  glow: string;
  glowX: string;
  glowY: string;
  stars: boolean;
  rain: boolean;
  snow: boolean;
  clouds: 'none' | 'light' | 'heavy';
  lightning: boolean;
  sun: boolean;
  moon: boolean;
}

export interface SunsetInfo {
  localMinute: number;
  sunriseMinute: number;
  sunsetMinute: number;
}

const THUNDER = new Set([1087, 1273, 1276, 1279, 1282]);
const SNOW = new Set([
  1066, 1069, 1114, 1117, 1204, 1207, 1210, 1213, 1216, 1219, 1222, 1225, 1237, 1249, 1252, 1255,
  1258, 1261, 1264,
]);
const RAIN = new Set([
  1063, 1072, 1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243,
  1246,
]);
const FOG = new Set([1030, 1135, 1147]);
const CLOUDY = new Set([1003, 1006, 1009]);

export function conditionKind(code: number): ConditionKind {
  if (THUNDER.has(code)) return 'thunder';
  if (SNOW.has(code)) return 'snow';
  if (RAIN.has(code)) return 'rain';
  if (FOG.has(code)) return 'fog';
  if (CLOUDY.has(code)) return 'cloudy';
  return 'clear';
}

const THEMES: Record<string, WeatherTheme> = {
  'clear-day': {
    id: 'clear-day', kind: 'clear', isDay: true, isSunset: false,
    skyTop: '#0b3559', skyMid: '#2263a0', skyBottom: '#4a7fb0',
    accent: '#ffd9a8',
    glow: 'rgba(255, 214, 150, 0.38)',
    glowX: '82%', glowY: '8%',
    stars: false, rain: false, snow: false, clouds: 'light', lightning: false, sun: true, moon: false,
  },
  'clear-night': {
    id: 'clear-night', kind: 'clear', isDay: false, isSunset: false,
    skyTop: '#04060d', skyMid: '#0a1120', skyBottom: '#16243a',
    accent: '#cddff5',
    glow: 'rgba(140, 170, 220, 0.20)',
    glowX: '80%', glowY: '12%',
    stars: true, rain: false, snow: false, clouds: 'none', lightning: false, sun: false, moon: true,
  },
  sunset: {
    id: 'sunset', kind: 'clear', isDay: true, isSunset: true,
    skyTop: '#1c1830', skyMid: '#592f4c', skyBottom: '#b86a48',
    accent: '#ffc898',
    glow: 'rgba(255, 150, 90, 0.40)',
    glowX: '50%', glowY: '80%',
    stars: false, rain: false, snow: false, clouds: 'light', lightning: false, sun: true, moon: false,
  },
  'cloudy-day': {
    id: 'cloudy-day', kind: 'cloudy', isDay: true, isSunset: false,
    skyTop: '#1e2733', skyMid: '#303c4c', skyBottom: '#465666',
    accent: '#d4dbe3',
    glow: 'rgba(200, 210, 220, 0.16)',
    glowX: '50%', glowY: '18%',
    stars: false, rain: false, snow: false, clouds: 'heavy', lightning: false, sun: false, moon: false,
  },
  'cloudy-night': {
    id: 'cloudy-night', kind: 'cloudy', isDay: false, isSunset: false,
    skyTop: '#080b11', skyMid: '#101822', skyBottom: '#1c2836',
    accent: '#b6c2d0',
    glow: 'rgba(120, 140, 170, 0.14)',
    glowX: '50%', glowY: '22%',
    stars: false, rain: false, snow: false, clouds: 'heavy', lightning: false, sun: false, moon: false,
  },
  'rain-day': {
    id: 'rain-day', kind: 'rain', isDay: true, isSunset: false,
    skyTop: '#131c26', skyMid: '#1f2c3b', skyBottom: '#33475c',
    accent: '#9cbbd4',
    glow: 'rgba(140, 180, 210, 0.16)',
    glowX: '50%', glowY: '10%',
    stars: false, rain: true, snow: false, clouds: 'heavy', lightning: false, sun: false, moon: false,
  },
  'rain-night': {
    id: 'rain-night', kind: 'rain', isDay: false, isSunset: false,
    skyTop: '#060a10', skyMid: '#0d1620', skyBottom: '#1b2836',
    accent: '#8ba7c0',
    glow: 'rgba(100, 140, 180, 0.14)',
    glowX: '50%', glowY: '10%',
    stars: false, rain: true, snow: false, clouds: 'heavy', lightning: false, sun: false, moon: false,
  },
  'snow-day': {
    id: 'snow-day', kind: 'snow', isDay: true, isSunset: false,
    skyTop: '#1f2a35', skyMid: '#324150', skyBottom: '#5a6c7d',
    accent: '#e2ebf2',
    glow: 'rgba(210, 225, 240, 0.20)',
    glowX: '50%', glowY: '16%',
    stars: false, rain: false, snow: true, clouds: 'heavy', lightning: false, sun: false, moon: false,
  },
  'snow-night': {
    id: 'snow-night', kind: 'snow', isDay: false, isSunset: false,
    skyTop: '#0b1018', skyMid: '#16212d', skyBottom: '#283644',
    accent: '#ccd8e3',
    glow: 'rgba(160, 190, 220, 0.16)',
    glowX: '50%', glowY: '16%',
    stars: false, rain: false, snow: true, clouds: 'heavy', lightning: false, sun: false, moon: false,
  },
  'thunder-day': {
    id: 'thunder-day', kind: 'thunder', isDay: true, isSunset: false,
    skyTop: '#0a0e14', skyMid: '#161d28', skyBottom: '#263240',
    accent: '#b4c5d8',
    glow: 'rgba(140, 160, 190, 0.16)',
    glowX: '50%', glowY: '14%',
    stars: false, rain: true, snow: false, clouds: 'heavy', lightning: true, sun: false, moon: false,
  },
  'thunder-night': {
    id: 'thunder-night', kind: 'thunder', isDay: false, isSunset: false,
    skyTop: '#05080c', skyMid: '#0a1017', skyBottom: '#151d27',
    accent: '#a1b3c6',
    glow: 'rgba(100, 120, 150, 0.14)',
    glowX: '50%', glowY: '14%',
    stars: false, rain: true, snow: false, clouds: 'heavy', lightning: true, sun: false, moon: false,
  },
  'fog-day': {
    id: 'fog-day', kind: 'fog', isDay: true, isSunset: false,
    skyTop: '#22272d', skyMid: '#353d46', skyBottom: '#5a636c',
    accent: '#c2c9d0',
    glow: 'rgba(200, 205, 210, 0.16)',
    glowX: '50%', glowY: '50%',
    stars: false, rain: false, snow: false, clouds: 'heavy', lightning: false, sun: false, moon: false,
  },
  'fog-night': {
    id: 'fog-night', kind: 'fog', isDay: false, isSunset: false,
    skyTop: '#0f1317', skyMid: '#1b2025', skyBottom: '#2d3339',
    accent: '#a6aeb6',
    glow: 'rgba(150, 155, 160, 0.12)',
    glowX: '50%', glowY: '50%',
    stars: false, rain: false, snow: false, clouds: 'heavy', lightning: false, sun: false, moon: false,
  },
};

function toMinutes(hhmm: string): number {
  const match = hhmm.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return -1;
  let hour = parseInt(match[1], 10);
  const min = parseInt(match[2], 10);
  const ampm = match[3].toUpperCase();
  if (ampm === 'PM' && hour !== 12) hour += 12;
  if (ampm === 'AM' && hour === 12) hour = 0;
  return hour * 60 + min;
}

function localMinutes(epoch: number, tz: string): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(new Date(epoch * 1000));
  const h = parseInt(parts.find((p) => p.type === 'hour')?.value ?? '0', 10);
  const m = parseInt(parts.find((p) => p.type === 'minute')?.value ?? '0', 10);
  return h * 60 + m;
}

export function getSunsetInfo(
  astro: { sunrise: string; sunset: string },
  epoch: number,
  tz: string,
): SunsetInfo | null {
  const sunrise = toMinutes(astro.sunrise);
  const sunset = toMinutes(astro.sunset);
  if (sunrise < 0 || sunset < 0) return null;
  return { localMinute: localMinutes(epoch, tz), sunriseMinute: sunrise, sunsetMinute: sunset };
}

function withinCircular(now: number, target: number, before: number, after: number): boolean {
  let diff = now - target;
  if (diff > 720) diff -= 1440;
  if (diff < -720) diff += 1440;
  return diff >= -before && diff <= after;
}

export function themeFor(
  code: number,
  isDay: boolean,
  sunset?: SunsetInfo | null,
): WeatherTheme {
  const kind = conditionKind(code);

  if (kind === 'clear' && isDay && sunset) {
    const nearSunset = withinCircular(sunset.localMinute, sunset.sunsetMinute, 90, 45);
    const nearSunrise = withinCircular(sunset.localMinute, sunset.sunriseMinute, 60, 60);
    if (nearSunset || nearSunrise) return THEMES.sunset;
  }

  const key = `${kind}-${isDay ? 'day' : 'night'}`;
  return THEMES[key] ?? THEMES[isDay ? 'cloudy-day' : 'cloudy-night'];
}

export function uvLabel(uv: number): string {
  if (uv <= 2) return 'Low';
  if (uv <= 5) return 'Moderate';
  if (uv <= 7) return 'High';
  if (uv <= 10) return 'Very high';
  return 'Extreme';
}

export function locationLabel(parts: { name: string; region?: string; country?: string }): string {
  return [parts.name, parts.region, parts.country].filter(Boolean).join(', ');
}