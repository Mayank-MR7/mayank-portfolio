'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';

export default function AnimatedPortrait() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, x: 35, y: 15 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 1,
        delay: shouldReduceMotion ? 0 : 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative mx-auto aspect-[3/4] w-full max-w-[480px] overflow-hidden rounded-2xl border border-white/10 bg-[#151519] p-2 shadow-2xl shadow-black/40 transition-all duration-500 hover:border-[#8B9CF6]/40 hover:shadow-[0_20px_70px_rgba(139,156,246,0.12)]"
    >
      <Image
        src="/images/profile.png"
        alt="Mayank Raj - Lead Software Engineer and Full Stack Developer"
        width={600}
        height={800}
        priority
        className="h-full w-full rounded-xl object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
      />

      <div className="pointer-events-none absolute inset-x-2 bottom-2 flex h-1/3 flex-col justify-end rounded-b-xl bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6">
        <p className="text-xl font-semibold tracking-tight text-white">Mayank Raj</p>

        <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-zinc-300">
          Lead Software Engineer
        </p>
      </div>
    </motion.div>
  );
}
