'use client';

import { motion, useReducedMotion } from 'motion/react';
import ExperienceTimeline from './ExperienceTimeline';

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id="experience"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative flex min-h-svh snap-start items-center bg-[#09090B] px-6 py-20 text-white sm:px-8 lg:px-16"
    >
      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Section introduction */}
        <div>
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#8B9CF6]">
            02 / Career Journey
          </p>

          <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Professional
            <span className="block text-[#8B9CF6]">Experience.</span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-zinc-400">
            My professional journey, the teams I've worked with, and the experience I've gained
            building software solutions.
          </p>
        </div>

        {/* Experience timeline */}
        <ExperienceTimeline />
      </div>
    </motion.section>
  );
}
