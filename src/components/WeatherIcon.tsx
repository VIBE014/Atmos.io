import { conditionKind, type ConditionKind } from '../lib/weather';

interface Props {
  code: number;
  isDay: boolean;
  className?: string;
  strokeWidth?: number; // retained for API compatibility; ignored in new SVG icons
}

function Sun() {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g>
      <g stroke="#ffd88a" strokeWidth="3" strokeLinecap="round" opacity="0.9">
        {rays.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 32 + Math.cos(rad) * 20;
          const y1 = 32 + Math.sin(rad) * 20;
          const x2 = 32 + Math.cos(rad) * 27;
          const y2 = 32 + Math.sin(rad) * 27;
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>
      <circle cx="32" cy="32" r="14" fill="url(#atmos-sun)" />
    </g>
  );
}

function Moon() {
  return (
    <path
      d="M 42 12 C 28 12 18 22 18 36 C 18 50 28 60 42 60 C 46 60 50 59 53 57 C 44 53 39 45 39 36 C 39 27 44 19 53 15 C 50 13 46 12 42 12 Z"
      fill="url(#atmos-moon)"
    />
  );
}

function Cloud({ dark }: { dark?: boolean }) {
  return (
    <path
      d="M 20 46 C 13 46 8 41 8 35 C 8 29 12 25 18 24 C 20 17 26 12 34 12 C 43 12 50 18 52 26 C 57 27 61 31 61 37 C 61 42 57 46 52 46 Z"
      fill={dark ? 'url(#atmos-cloud-dark)' : 'url(#atmos-cloud)'}
    />
  );
}

function CloudSun() {
  return (
    <g>
      <circle cx="46" cy="20" r="9" fill="url(#atmos-sun)" />
      <g stroke="#ffd88a" strokeWidth="2.5" strokeLinecap="round" opacity="0.9">
        <line x1="46" y1="4" x2="46" y2="8" />
        <line x1="60" y1="10" x2="57" y2="13" />
        <line x1="62" y1="22" x2="58" y2="22" />
        <line x1="33" y1="10" x2="36" y2="13" />
      </g>
      <path
        d="M 16 48 C 10 48 6 44 6 39 C 6 34 10 30 15 29 C 17 23 22 19 29 19 C 37 19 43 24 44 31 C 49 32 52 35 52 40 C 52 44 49 48 44 48 Z"
        fill="url(#atmos-cloud)"
      />
    </g>
  );
}

function CloudMoon() {
  return (
    <g>
      <circle cx="46" cy="20" r="9" fill="url(#atmos-moon)" />
      <path
        d="M 16 48 C 10 48 6 44 6 39 C 6 34 10 30 15 29 C 17 23 22 19 29 19 C 37 19 43 24 44 31 C 49 32 52 35 52 40 C 52 44 49 48 44 48 Z"
        fill="url(#atmos-cloud)"
      />
    </g>
  );
}

function Rain() {
  return (
    <g>
      <Cloud dark />
      <g stroke="#8fb0cc" strokeWidth="3" strokeLinecap="round">
        <line x1="22" y1="52" x2="19" y2="60" />
        <line x1="32" y1="54" x2="29" y2="62" />
        <line x1="42" y1="52" x2="39" y2="60" />
      </g>
    </g>
  );
}

function Snow() {
  return (
    <g>
      <Cloud />
      <g stroke="#d8e6f2" strokeWidth="2" strokeLinecap="round">
        {[22, 32, 42].map((x) => (
          <g key={x} transform={`translate(${x}, 56)`}>
            <line x1="0" y1="-3.5" x2="0" y2="3.5" />
            <line x1="-3" y1="-2" x2="3" y2="2" />
            <line x1="-3" y1="2" x2="3" y2="-2" />
          </g>
        ))}
      </g>
    </g>
  );
}

function Thunder() {
  return (
    <g>
      <Cloud dark />
      <path d="M 35 46 L 27 56 L 33 56 L 31 64 L 41 52 L 35 52 Z" fill="#ffe28a" />
    </g>
  );
}

function Fog() {
  return (
    <g>
      <Cloud />
      <g stroke="#c5ccd3" strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M 12 52 Q 20 50 28 52 T 44 52 T 58 52" />
        <path d="M 16 59 Q 24 57 32 59 T 48 59" />
      </g>
    </g>
  );
}

function render(kind: ConditionKind, isDay: boolean, code: number) {
  switch (kind) {
    case 'clear':
      return isDay ? <Sun /> : <Moon />;
    case 'cloudy':
      if (code === 1003) return isDay ? <CloudSun /> : <CloudMoon />;
      return <Cloud />;
    case 'rain':
      return <Rain />;
    case 'snow':
      return <Snow />;
    case 'thunder':
      return <Thunder />;
    case 'fog':
      return <Fog />;
  }
}

export function WeatherIcon({ code, isDay, className }: Props) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {render(conditionKind(code), isDay, code)}
    </svg>
  );
}