'use client';

import { motion, useReducedMotion } from 'motion/react';

export default function AnimatedHeroActions() {
  const shouldReduceMotion = useReducedMotion();

  const buttonVariants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 14,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : 'hidden'}
      animate="visible"
      transition={{
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: shouldReduceMotion ? 0 : 0.65,
      }}
      className="mt-10 flex flex-col gap-4 sm:flex-row"
    >
      <motion.a
        href="#projects"
        variants={buttonVariants}
        whileHover={shouldReduceMotion ? undefined : { y: -3 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
        className="inline-flex items-center justify-center rounded-full bg-[#8B9CF6] px-8 py-4 text-sm font-semibold text-[#09090B] transition-colors duration-300 hover:bg-[#7488EF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B9CF6]"
      >
        Explore My Work
      </motion.a>

      <motion.a
        href="/resume.pdf"
        download
        variants={buttonVariants}
        whileHover={shouldReduceMotion ? undefined : { y: -3 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
        className="inline-flex items-center justify-center rounded-full border border-zinc-700 px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:border-[#8B9CF6] hover:text-[#8B9CF6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B9CF6]"
      >
        Download Resume
      </motion.a>
    </motion.div>
  );
}
