export interface Condition {
  text: string;
  code: number;
  icon: string;
}

export interface LocationInfo {
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  tz_id: string;
  localtime_epoch: number;
  localtime: string;
}

export interface CurrentWeatherData {
  temp_c: number;
  temp_f: number;
  feelslike_c: number;
  feelslike_f: number;
  humidity: number;
  wind_kph: number;
  wind_mph: number;
  wind_dir: string;
  wind_degree: number;
  pressure_mb: number;
  pressure_in: number;
  vis_km: number;
  vis_miles: number;
  uv: number;
  is_day: number;
  condition: Condition;
  last_updated: string;
  last_updated_epoch: number;
}

export interface HourData {
  time_epoch: number;
  time: string;
  temp_c: number;
  temp_f: number;
  is_day: number;
  condition: Condition;
  chance_of_rain: number;
  chance_of_snow: number;
  humidity: number;
  wind_kph: number;
  wind_mph: number;
}

export interface Astro {
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
}

export interface DayData {
  maxtemp_c: number;
  maxtemp_f: number;
  mintemp_c: number;
  mintemp_f: number;
  avgtemp_c: number;
  avgtemp_f: number;
  daily_chance_of_rain: number;
  uv: number;
  condition: Condition;
}

export interface ForecastDay {
  date: string;
  date_epoch: number;
  day: DayData;
  hour: HourData[];
  astro: Astro;
}

export interface ForecastResponse {
  location: LocationInfo;
  current: CurrentWeatherData;
  forecast: {
    forecastday: ForecastDay[];
  };
}

export interface SearchResult {
  id: number;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  url?: string;
}

export interface SavedLocation {
  query: string;
  name: string;
  region: string;
  country: string;
}

export type TempUnit = 'c' | 'f';
export type DistanceUnit = 'km' | 'mi';