import { AnimatePresence, motion } from 'motion/react';
import { useSettings } from '../context/SettingsContext';
import { convertTemp } from '../lib/format';
import { EASE } from '../lib/motion';

interface Props {
  c: number;
  f: number;
  className?: string;
}

export function TemperatureDisplay({ c, f, className }: Props) {
  const { tempUnit } = useSettings();
  const value = convertTemp(c, f, tempUnit);

  return (
    <span className={className}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={`${value}-${tempUnit}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.26, ease: EASE }}
          className="tabular inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
      <span aria-hidden="true">°</span>
    </span>
  );
}