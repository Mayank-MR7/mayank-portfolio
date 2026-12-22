'use client';

import { motion, useReducedMotion } from 'motion/react';

type TypewriterTextProps = {
  text: string;
  isActive: boolean;
};

export default function TypewriterText({ text, isActive }: TypewriterTextProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span className="inline-flex items-center">
      <span>{text}</span>

      {isActive && (
        <motion.span
          aria-hidden="true"
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: [1, 0, 1] }}
          transition={{
            duration: 0.6,
            repeat: shouldReduceMotion ? 0 : Infinity,
            ease: 'linear',
          }}
          className="ml-0.5 inline-block h-4 w-[2px] rounded-full bg-[#8B9CF6]"
        />
      )}
    </span>
  );
}
