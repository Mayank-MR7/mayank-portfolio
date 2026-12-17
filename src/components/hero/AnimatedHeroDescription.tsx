'use client';

import { motion, useReducedMotion } from 'motion/react';

export default function AnimatedHeroDescription() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.p
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.7,
        delay: shouldReduceMotion ? 0 : 0.38,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
    >
      I design and develop modern web applications, robust backend systems, and reliable software
      experiences.
    </motion.p>
  );
}
