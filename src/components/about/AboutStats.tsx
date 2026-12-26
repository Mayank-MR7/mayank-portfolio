'use client';

import { motion, useReducedMotion } from 'motion/react';

const stats = [
  {
    value: '3+',
    label: 'Years of Experience',
  },
  {
    value: 'Full Stack',
    label: 'Engineering Focus',
  },
  {
    value: 'End-to-End',
    label: 'Product Development',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function AboutStats() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={containerVariants}
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className="grid grid-cols-1 gap-4 sm:grid-cols-3"
    >
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          variants={itemVariants}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#8B9CF6]/40 hover:bg-[#8B9CF6]/[0.05]"
        >
          <p className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {stat.value}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-zinc-400">{stat.label}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
