'use client';

import { motion, useReducedMotion } from 'motion/react';

export default function AnimatedHeroDetails() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: 0,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : 'hidden'}
      animate="visible"
      variants={containerVariants}
    >
      <motion.div
        variants={itemVariants}
        className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-2"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#8B9CF6] shadow-[0_0_14px_rgba(139,156,246,0.8)]" />

        <span className="text-base font-bold uppercase tracking-[0.12em] text-white sm:text-lg">
          Lead Software Engineer
        </span>

        <span className="hidden h-5 w-px bg-zinc-700 sm:block" />

        <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#8B9CF6] sm:text-sm">
          Full Stack Developer
        </span>
      </motion.div>
    </motion.div>
  );
}
