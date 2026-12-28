'use client';

import { motion, useReducedMotion } from 'motion/react';

import AboutIntroduction from './AboutIntroduction';
import AboutStats from './AboutStats';

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="about"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative flex min-h-svh snap-start items-center overflow-x-clip bg-[#09090B] px-6 py-16 text-white sm:px-8 lg:px-16 lg:py-20"
    >
      {/* Background glow */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#8B9CF6]/[0.07] blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <AboutIntroduction />
        <AboutStats />
      </div>
    </motion.section>
  );
}
