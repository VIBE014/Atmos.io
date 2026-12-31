# ATMOS

A premium, minimal weather instrument. Built with React, Vite, TypeScript,
Tailwind CSS and Motion for React, powered by [WeatherAPI.com](https://www.weatherapi.com/).

ATMOS pairs an Apple-inspired, restrained interface with an immersive,
weather-reactive environment — animated skies, sun and moon light, drifting
clouds, rain, snow, lightning and stars — while staying lightweight on
low-end devices.

---

## Features

- **Current conditions** — large, lightweight temperature typography, condition
  illustration, feels-like, today's high/low, location and live local clock
- **Hourly forecast** — 24-hour horizontal strip with "Now" highlight and
  precipitation chance
- **3-day forecast** — compact rows with temperature range bars
- **Weather details** — humidity, wind speed, wind direction, UV index,
  visibility, pressure, sunrise and sunset
- **Location search** — debounced, keyboard-navigable, abortable
- **Geolocation** — one-tap "use my location" with graceful permission errors
- **Saved locations** — favourites persisted to `localStorage`
- **Units** — °C / °F and km / mi, persisted
- **Immersive background** — sky gradient, sun/moon disc + glow, twinkling
  stars, drifting cloud layers, rain, snow, occasional lightning, and a
  sunset palette when the local time is near sunrise/sunset
- **Smooth transitions** — crossfading environments and temperatures, staggered
  section reveals, subtle parallax on the sky layer
- **Resilience** — response caching, request cancellation, skeleton loading,
  error + retry, empty states
- **Performance & accessibility** — reduced-motion support, low-power device
  detection, semantic HTML, keyboard navigation, focus indicators, ARIA labels

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS 3 |
| Animation | Motion for React (`motion/react`) |
| Icons | Lucide React + custom SVG weather illustrations |
| Data | WeatherAPI.com (`forecast.json`, `search.json`) |
| Hosting | Vercel (static frontend + Edge Function proxy) |

---

## Getting started

### Requirements

- Node.js **20.19+** (22 LTS recommended) — includes `npm`
- A free API key from [weatherapi.com](https://www.weatherapi.com/)
- Git (optional, for version control)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the API key

Create a file named `.env` in the project root (same folder as `package.json`):

```env
WEATHER_API_KEY=your_api_key_here
```

Replace the placeholder with your real key — 32 characters, no quotes, no
spaces. `.env` is git-ignored and must never be committed.

A `.env.example` with the placeholder is committed as a template.

### 3. Start the dev server

```bash
npm run dev
```

Open the URL printed in the terminal (usually `http://localhost:5173`).

> Vite reads `.env` only at startup. After editing it, stop the server
> (`Ctrl+C`) and run `npm run dev` again.

### 4. Build

```bash
npm run build
npm run preview
```

> `npm run preview` serves static files only — the `/api` proxy is not
> available there. Use `npm run dev` locally, or deploy to Vercel to test the
> production path.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with `/api` proxy |
| `npm run build` | Type-check `src/` and build to `dist/` |
| `npm run preview` | Serve the production build locally |

---

## How the API key stays secret

The browser never calls `api.weatherapi.com` directly. All requests go to the
same-origin path `/api/*` and are forwarded by a server-side proxy that adds
the key:

```
Browser ──► /api/forecast.json?q=London
                │
                ▼
        Server-side proxy (adds key)
                │
                ▼
        api.weatherapi.com/v1/forecast.json?key=…&q=London
```

- **Development** — `vite.config.ts` proxies `/api/*` to WeatherAPI and injects
  `WEATHER_API_KEY` from `.env` inside the Vite dev server. The key never
  enters the client bundle.
- **Production (Vercel)** — `api/[...path].ts` is a Vercel Edge Function that
  does the same: routes `/api/*` → `https://api.weatherapi.com/v1/*`, adds
  `process.env.WEATHER_API_KEY`, and returns the upstream response with a
  short cache header.

Client code in `src/lib/api.ts` always uses `BASE = '/api'` — it has no
knowledge of the key or the upstream host.

---

## Deploying to Vercel

1. Push the repository to GitHub.
   - Include `src/`, `api/`, config files, `package.json`, `.env.example`.
   - Exclude `node_modules/`, `dist/`, `.env`.
2. In Vercel, **Add New → Project** and import the repository.
3. **Root Directory** — leave as the repository root (the folder containing
   `package.json` and `vite.config.ts`). Do not select `src/` or `api/`.
4. **Environment Variables** — in Project Settings → Environment Variables, add:
   - **Key:** `WEATHER_API_KEY`
   - **Value:** your real WeatherAPI key
   - **Type:** Secret
   - **Environments:** Production (and Preview / Development if desired)
5. Deploy.
6. After changing any environment variable, **redeploy** the project
   (Deployments → latest → ⋯ → Redeploy). Variables are not applied
   retroactively.

Vercel automatically detects Vite and builds with `npm run build`, serving
`dist/`. The `api/` folder is picked up as an Edge Function at `/api/*` — no
`vercel.json` is required.

### Other hosts

`api/[...path].ts` is Vercel-specific. On another platform (Netlify,
Cloudflare, a Node server), replicate the same proxy logic in that platform's
function format and route `/api/*` to it. Static-only hosts (GitHub Pages, S3)
cannot run the proxy and will fail with "Weather unavailable".

---

## Project structure

```text
atmos/
├── .env                        # local only — real key (git-ignored)
├── .env.example                # template with placeholder
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts              # dev server + /api proxy
├── README.md
├── structure.txt
│
├── api/
│   └── [...path].ts            # Vercel Edge proxy (production)
│
└── src/
    ├── main.tsx                # React entry
    ├── App.tsx                 # Header, routing, modals
    ├── index.css               # Tailwind + global styles + keyframes
    ├── vite-env.d.ts
    │
    ├── components/
    │   ├── WeatherDashboard.tsx   # orchestrates sections, theme, background
    │   ├── CurrentWeather.tsx     # hero: location, temperature, condition
    │   ├── HourlyForecast.tsx     # 24h horizontal scroll
    │   ├── DailyForecast.tsx      # 3-day forecast with range bars
    │   ├── WeatherDetails.tsx     # 8-tile details grid
    │   ├── LocationSearch.tsx     # debounced search modal
    │   ├── SavedLocations.tsx     # slide-in favourites drawer
    │   ├── WeatherIcon.tsx        # custom SVG weather illustrations
    │   ├── WeatherIconDefs.tsx    # shared SVG gradient definitions
    │   ├── WeatherBackground.tsx  # immersive environment layer
    │   ├── TemperatureDisplay.tsx # animated temperature value
    │   ├── UnitSwitcher.tsx       # °C/°F and km/mi pills
    │   ├── Section.tsx            # animated section wrapper
    │   ├── LoadingState.tsx       # skeleton
    │   ├── ErrorState.tsx         # error + retry
    │   └── EmptyState.tsx         # "Where are you?" screen
    │
    ├── context/
    │   └── SettingsContext.tsx    # units + favourites (localStorage)
    │
    ├── hooks/
    │   ├── useWeather.ts          # fetch, abort, retry, keep-previous
    │   ├── useDebouncedValue.ts   # search debounce
    │   ├── useLocalStorage.ts     # typed localStorage state
    │   └── useLowPower.ts         # low-end device heuristic
    │
    └── lib/
        ├── api.ts                 # /api client + errors
        ├── cache.ts               # localStorage TTL cache
        ├── format.ts              # units, time, dates
        ├── motion.ts              # shared variants + easing
        ├── types.ts               # WeatherAPI response types
        └── weather.ts             # conditions, themes, sunset detection
```

---

## How the weather themes work

`src/lib/weather.ts` maps WeatherAPI condition codes to a small set of visual
themes (`clear-day`, `clear-night`, `sunset`, `cloudy-day`, `cloudy-night`,
`rain-day`, `rain-night`, `snow-day`, `snow-night`, `thunder-day`,
`thunder-night`, `fog-day`, `fog-night`).

Each theme carries a sky gradient (top / mid / bottom), an accent colour, a
glow, and flags for which environmental layers to render — sun, moon, stars,
clouds (none / light / heavy), rain, snow, lightning.

`WeatherDashboard` derives the active theme from the current condition,
day/night flag and — for clear daytime conditions — the location's local time
versus sunrise/sunset (`getSunsetInfo`), then passes it to `WeatherBackground`.
The background crossfades between themes, and each layer fades in or out via
`AnimatePresence`, so changing locations or weather never causes a pop.

---

## Caching and request behaviour

- Forecast responses cached in `localStorage` for **10 minutes**; location
  search results for **30 minutes** (`src/lib/cache.ts`).
- Search input is debounced (250 ms) and previous requests are aborted via
  `AbortController` (`src/lib/api.ts`, `src/hooks/useWeather.ts`).
- While a new location loads, the previous reading stays on screen rather than
  flashing to a skeleton.
- No polling. No fabricated or placeholder weather data is ever displayed.

---

## Performance

- Only `transform` and `opacity` are animated; no blur filters, canvas or
  particle systems.
- The background is a single fixed, `pointer-events-none` layer.
- Cloud drift, sun/moon pulse, rain, snow, stars and lightning are disabled
  when `useLowPower()` detects a constrained device (≤ 4 GB memory or ≤ 2
  cores), or when `prefers-reduced-motion` is set — via CSS media query and
  `MotionConfig reducedMotion={lowPower ? 'always' : 'user'}`.
- SVG icons are drawn inline; icon gradients are defined once in
  `WeatherIconDefs` to avoid duplicate SVG IDs.
- System font stack with optional Inter — no external font required.
- WeatherAPI responses are cached and reused to minimise requests.

---

## Accessibility

- Semantic landmarks (`header`, `main`, `section`, `nav` roles on dialogs).
- All interactive controls are real `<button>` / `<input>` elements with
  `aria-label`, `aria-pressed` or `aria-current` where relevant.
- Focus-visible outlines are provided globally; modals and drawers close with
  `Escape`; search results support arrow-key navigation and `Enter` to select.
- Weather condition, precipitation and ranges are conveyed with text and
  numbers — not colour alone.
- `prefers-reduced-motion: reduce` collapses all animation and transition
  durations.

---

## Error handling

| Situation | What happens |
|---|---|
| Key missing or invalid | Error state shows WeatherAPI's message + retry button |
| Network failure | "Unable to reach the weather service." + retry |
| No location set | Empty state with search and geolocation actions |
| Geolocation denied / unavailable | Inline message on the empty state |
| Search yields nothing | "No locations match …" inside the search modal |
| Empty favourites list | Guidance text inside the saved locations drawer |

---

## Troubleshooting

**"API key is invalid" (WeatherAPI error 2006)**
- Confirm `.env` contains `WEATHER_API_KEY=<32-char key>` with no quotes or
  trailing spaces, and restart `npm run dev`.
- Test the key directly:
  `https://api.weatherapi.com/v1/current.json?key=YOUR_KEY&q=London`
- Check the key is Active and unrestricted in the WeatherAPI dashboard, and
  that the account email is verified.
- On Vercel: confirm `WEATHER_API_KEY` is set under Environment Variables and
  that you **redeployed** after adding it.

**`Cannot find name 'process'` in `api/[...path].ts`**
- Run `npm i --save-dev @types/node`, then restart the TypeScript server in
  your editor. This is an editor-level error; `npm run build` is unaffected
  because `tsconfig.json` includes only `src/`.

**Production shows "Weather unavailable" but local dev works**
- The `api/[...path].ts` function isn't running, or the env var is missing.
  Confirm the filename retains its brackets, the Root Directory is the repo
  root, and `WEATHER_API_KEY` is set for Production, then redeploy.

---

## License

Private / personal project unless otherwise specified.
