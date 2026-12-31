import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useSettings } from '../context/SettingsContext';
import type { DistanceUnit, TempUnit } from '../lib/types';

interface PillProps {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
  label: string;
  groupId: string;
}

function Pill({ active, children, onClick, label, groupId }: PillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      className="relative px-2.5 py-1 text-[11px] font-medium tracking-wide transition-colors duration-200 hover:text-snow data-[active=false]:text-silver/50"
      data-active={active}
    >
      {active && (
        <motion.span
          layoutId={`pill-${groupId}`}
          className="absolute inset-0 rounded-full bg-white/10"
          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
}

export function UnitSwitcher() {
  const { tempUnit, setTempUnit, distanceUnit, setDistanceUnit } = useSettings();

  return (
    <div className="flex items-center gap-1.5">
      <div
        role="group"
        aria-label="Temperature unit"
        className="flex items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5"
      >
        {(['c', 'f'] as TempUnit[]).map((unit) => (
          <Pill
            key={unit}
            active={tempUnit === unit}
            onClick={() => setTempUnit(unit)}
            label={`Temperature ${unit}`}
            groupId="temp"
          >
            °{unit.toUpperCase()}
          </Pill>
        ))}
      </div>

      <div
        role="group"
        aria-label="Distance unit"
        className="hidden items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5 sm:flex"
      >
        {(['km', 'mi'] as DistanceUnit[]).map((unit) => (
          <Pill
            key={unit}
            active={distanceUnit === unit}
            onClick={() => setDistanceUnit(unit)}
            label={`Distance ${unit}`}
            groupId="distance"
          >
            {unit}
          </Pill>
        ))}
      </div>
    </div>
  );
}