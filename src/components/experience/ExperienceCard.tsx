'use client';

import { motion, useReducedMotion } from 'motion/react';

type ExperienceCardProps = {
  role: string;
  company: string;
  duration: string;
  location: string;
  description: string;
};

export default function ExperienceCard({
  role,
  company,
  duration,
  location,
  description,
}: ExperienceCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group rounded-2xl border border-white/10 bg-[#11121D]/80 p-6 transition-all duration-300 hover:border-[#8B9CF6]/30 hover:bg-[#151625] sm:p-8"
    >
      <div>
        <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{role}</h3>

        <p className="mt-2 text-sm font-medium text-zinc-300 sm:text-base">{company}</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span className="font-medium text-[#8B9CF6]">{duration}</span>

        <span className="text-zinc-500" aria-hidden="true">
          /
        </span>

        <span className="text-zinc-400">{location}</span>
      </div>

      <p className="mt-5 text-sm leading-7 text-zinc-400 sm:text-base">{description}</p>
    </motion.article>
  );
}
