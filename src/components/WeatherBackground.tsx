import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { useMemo, type ReactNode } from 'react';
import type { WeatherTheme } from '../lib/weather';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface Props {
  theme: WeatherTheme;
  lowPower?: boolean;
}

export function WeatherBackground({ theme, lowPower = false }: Props) {
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 1200], [0, 70]);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden="true"
      style={{ zIndex: 0 }}
    >
      {/* Base sky gradient — crossfades on theme change */}
      <AnimatePresence mode="sync">
        <motion.div
          key={theme.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: EASE }}
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, ${theme.skyTop} 0%, ${theme.skyMid} 45%, ${theme.skyBottom} 100%)`,
          }}
        />
      </AnimatePresence>

      {/* Sun / moon glow + disc (with parallax) */}
      <motion.div className="absolute inset-0" style={{ y: drift }}>
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 90% 55% at ${theme.glowX} ${theme.glowY}, ${theme.glow} 0%, transparent 65%)`,
          }}
        />

        <FadeLayer show={theme.sun}>
          <Sun lowPower={lowPower} />
        </FadeLayer>
        <FadeLayer show={theme.moon}>
          <Moon lowPower={lowPower} />
        </FadeLayer>
      </motion.div>

      {/* Stars */}
      <FadeLayer show={theme.stars && !lowPower}>
        <Stars />
      </FadeLayer>

      {/* Clouds — keyed by intensity for smooth crossfade */}
      <AnimatePresence mode="sync">
        {theme.clouds !== 'none' && (
          <motion.div
            key={theme.clouds}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: EASE }}
            className="absolute inset-0"
          >
            <Clouds intensity={theme.clouds} lowPower={lowPower} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Precipitation */}
      <FadeLayer show={theme.rain && !lowPower}>
        <Rain />
      </FadeLayer>
      <FadeLayer show={theme.snow && !lowPower}>
        <Snow />
      </FadeLayer>
      <FadeLayer show={theme.lightning && !lowPower}>
        <Lightning />
      </FadeLayer>

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 100% 80% at 50% 50%, transparent 50%, rgba(0, 0, 0, 0.5) 100%)',
        }}
      />

      {/* Readability overlay — deeper at bottom so details section stays legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,9,11,0.15) 0%, rgba(8,9,11,0.35) 100%)',
        }}
      />
    </div>
  );
}

/* ---------- Layer helpers ---------- */

function FadeLayer({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: EASE }}
          className="absolute inset-0"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Sun({ lowPower }: { lowPower: boolean }) {
  return (
    <div className="absolute" style={{ left: '82%', top: '8%' }}>
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: '520px',
          height: '520px',
          background:
            'radial-gradient(circle, rgba(255,235,190,0.45) 0%, rgba(255,220,160,0.12) 40%, transparent 70%)',
          animation: lowPower ? undefined : 'sun-pulse 14s ease-in-out infinite',
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: '96px',
          height: '96px',
          background:
            'radial-gradient(circle at 40% 35%, #fff7dd 0%, #ffd996 60%, #f0a14b 100%)',
          boxShadow: '0 0 60px 10px rgba(255, 214, 150, 0.45)',
        }}
      />
    </div>
  );
}

function Moon({ lowPower }: { lowPower: boolean }) {
  return (
    <div className="absolute" style={{ left: '80%', top: '10%' }}>
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: '420px',
          height: '420px',
          background:
            'radial-gradient(circle, rgba(190,215,245,0.35) 0%, rgba(150,180,220,0.1) 40%, transparent 70%)',
          animation: lowPower ? undefined : 'sun-pulse 14s ease-in-out infinite',
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: '64px',
          height: '64px',
          background:
            'radial-gradient(circle at 40% 35%, #f2f7fc 0%, #c5d5e8 70%, #8fa8c4 100%)',
          boxShadow: '0 0 50px 8px rgba(180, 205, 240, 0.35)',
        }}
      />
    </div>
  );
}

function Stars() {
  const stars = useMemo(
    () =>
      Array.from({ length: 48 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 62,
        size: 1 + Math.random() * 1.4,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
      })),
    [],
  );

  return (
    <div className="absolute inset-0">
      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: 0.5,
            animation: `star-twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Clouds({
  intensity,
  lowPower,
}: {
  intensity: 'light' | 'heavy';
  lowPower: boolean;
}) {
  const layers = intensity === 'heavy' ? 3 : 1;

  const pattern = `
    radial-gradient(ellipse 22% 42% at 15% 55%, rgba(255,255,255,0.22), transparent 70%),
    radial-gradient(ellipse 25% 48% at 40% 42%, rgba(255,255,255,0.18), transparent 70%),
    radial-gradient(ellipse 23% 44% at 68% 56%, rgba(255,255,255,0.20), transparent 70%),
    radial-gradient(ellipse 22% 42% at 88% 46%, rgba(255,255,255,0.16), transparent 70%)
  `;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {Array.from({ length: layers }).map((_, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: 0,
            top: `${4 + i * 13}%`,
            width: '200%',
            height: `${38 + i * 8}%`,
            opacity: 0.55 - i * 0.12,
            animation: lowPower ? undefined : `cloud-drift ${160 + i * 70}s linear infinite`,
            animationDelay: `${-i * 50}s`,
          }}
        >
          <div
            className="h-full w-full"
            style={{
              backgroundImage: pattern,
              backgroundSize: '50% 100%',
              backgroundRepeat: 'repeat-x',
            }}
          />
        </div>
      ))}
    </div>
  );
}

function Rain() {
  return (
    <div
      className="absolute"
      style={{
        left: 0,
        right: 0,
        top: '-200px',
        bottom: 0,
        backgroundImage: `repeating-linear-gradient(
          100deg,
          transparent 0px,
          transparent 8px,
          rgba(190, 212, 232, 0.35) 8px,
          rgba(190, 212, 232, 0.35) 9px,
          transparent 9px,
          transparent 60px
        )`,
        backgroundSize: '100% 200px',
        animation: 'rain-fall 0.55s linear infinite',
        willChange: 'transform',
      }}
    />
  );
}

function Snow() {
  return (
    <div
      className="absolute"
      style={{
        left: 0,
        right: 0,
        top: '-200px',
        bottom: 0,
        backgroundImage: `
          radial-gradient(2px 2px at 15% 20%, rgba(255,255,255,0.85), transparent),
          radial-gradient(1.5px 1.5px at 45% 40%, rgba(255,255,255,0.7), transparent),
          radial-gradient(2px 2px at 70% 15%, rgba(255,255,255,0.8), transparent),
          radial-gradient(1.5px 1.5px at 85% 55%, rgba(255,255,255,0.65), transparent),
          radial-gradient(2px 2px at 25% 70%, rgba(255,255,255,0.75), transparent),
          radial-gradient(1.5px 1.5px at 60% 85%, rgba(255,255,255,0.6), transparent)
        `,
        backgroundSize: '200px 200px',
        backgroundRepeat: 'repeat',
        animation: 'snow-fall 9s linear infinite',
        willChange: 'transform',
      }}
    />
  );
}

function Lightning() {
  return (
    <div
      className="absolute inset-0 bg-white"
      style={{ opacity: 0, animation: 'lightning 14s ease-out infinite' }}
    />
  );
}