export function WeatherIconDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <radialGradient id="atmos-sun" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#fff6d8" />
          <stop offset="55%" stopColor="#ffd27a" />
          <stop offset="100%" stopColor="#ef9c45" />
        </radialGradient>
        <radialGradient id="atmos-moon" cx="40%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#f4f8fd" />
          <stop offset="65%" stopColor="#c8d6e6" />
          <stop offset="100%" stopColor="#9bb0c6" />
        </radialGradient>
        <linearGradient id="atmos-cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2f5f9" />
          <stop offset="100%" stopColor="#bfc9d4" />
        </linearGradient>
        <linearGradient id="atmos-cloud-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9aa6b2" />
          <stop offset="100%" stopColor="#6c7885" />
        </linearGradient>
      </defs>
    </svg>
  );
}