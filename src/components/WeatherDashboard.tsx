import { motion } from 'motion/react';
import { useEffect } from 'react';
import { useSettings } from '../context/SettingsContext';
import { useWeather } from '../hooks/useWeather';
import { timeLabel } from '../lib/format';
import { container } from '../lib/motion';
import { getSunsetInfo, themeFor } from '../lib/weather';
import { CurrentWeather } from './CurrentWeather';
import { DailyForecast } from './DailyForecast';
import { ErrorState } from './ErrorState';
import { HourlyForecast } from './HourlyForecast';
import { LoadingState } from './LoadingState';
import { Section } from './Section';
import { WeatherBackground } from './WeatherBackground';
import { WeatherDetails } from './WeatherDetails';

interface Props {
  query: string;
  onToggleFavourite: (location: {
    query: string;
    name: string;
    region: string;
    country: string;
  }) => void;
}

export function WeatherDashboard({ query, onToggleFavourite }: Props) {
  const { status, data, error, retry } = useWeather(query);
  const { isFavourite } = useSettings();

  const sunriseAstro = data?.forecast.forecastday[0]?.astro;
  const sunsetInfo =
    data && sunriseAstro
      ? getSunsetInfo(sunriseAstro, data.location.localtime_epoch, data.location.tz_id)
      : null;
  const theme =
    data && themeFor(data.current.condition.code, data.current.is_day === 1, sunsetInfo);

  // Sync accent + glow CSS variables with active theme.
  useEffect(() => {
    if (!theme) return;
    document.documentElement.style.setProperty('--accent', theme.accent);
    document.documentElement.style.setProperty('--glow', theme.glow);
    document.documentElement.setAttribute('data-theme', theme.id);
    return () => {
      document.documentElement.removeAttribute('data-theme');
    };
  }, [theme]);

  if (status === 'loading' && !data) return <LoadingState />;
  if (status === 'error') return <ErrorState message={error} onRetry={retry} />;
  if (!data || !theme) return null;

  const handleToggle = () => {
    onToggleFavourite({
      query,
      name: data.location.name,
      region: data.location.region,
      country: data.location.country,
    });
  };

  return (
    <>
      <WeatherBackground theme={theme} />
      <motion.div
        key={`${data.location.lat}-${data.location.lon}`}
        variants={container}
        initial="hidden"
        animate="show"
        className="relative"
      >
        <CurrentWeather
          data={data}
          isFavourite={isFavourite(query)}
          onToggleFavourite={handleToggle}
        />

        <Section title="Hourly">
          <HourlyForecast data={data} />
        </Section>

        <Section title="3-day forecast">
          <DailyForecast data={data} />
        </Section>

        <Section title="Details">
          <WeatherDetails data={data} />
        </Section>

        <p className="mt-14 text-center text-[11px] tracking-wide text-silver/30">
          Updated {timeLabel(data.current.last_updated_epoch, data.location.tz_id)} local time
        </p>
      </motion.div>
    </>
  );
}