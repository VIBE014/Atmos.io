import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { item } from '../lib/motion';

interface Props {
  title: string;
  children: ReactNode;
  className?: string;
}

export function Section({ title, children, className = '' }: Props) {
  return (
    <motion.section
      variants={item}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      className={`mt-14 ${className}`}
    >
      <h2 className="mb-3 px-1 text-[10px] font-medium uppercase tracking-[0.22em] text-silver/40">
        {title}
      </h2>
      {children}
    </motion.section>
  );
}