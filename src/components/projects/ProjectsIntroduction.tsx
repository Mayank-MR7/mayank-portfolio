'use client';

import { motion, useReducedMotion } from 'motion/react';

export default function ProjectsIntroduction() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mb-6 max-w-3xl text-left">
      <motion.p
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.5,
        }}
        className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#8B9CF6]"
      >
        03 / Selected Work
      </motion.p>

      <motion.h2
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.6,
          delay: shouldReduceMotion ? 0 : 0.1,
        }}
        className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
      >
        Selected <span className="text-[#8B9CF6]">Projects.</span>
      </motion.h2>
      <motion.p
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.6,
          delay: shouldReduceMotion ? 0 : 0.2,
        }}
        className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base"
      >
        A selection of production applications and engineering projects built to solve real-world
        problems.
      </motion.p>
    </div>
  );
}
