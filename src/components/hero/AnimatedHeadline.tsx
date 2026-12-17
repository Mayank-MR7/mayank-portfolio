'use client';

import { motion, useReducedMotion } from 'motion/react';

export default function AnimatedHeadline() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.h1
      className="max-w-[700px] text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[72px]"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.8,
        delay: shouldReduceMotion ? 0 : 0.18,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      Building reliable software. Engineering for scale.
    </motion.h1>
  );
}
