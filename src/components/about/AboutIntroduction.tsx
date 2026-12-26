'use client';
import { motion, useReducedMotion } from 'motion/react';

export default function AboutIntroduction() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="max-w-3xl">
      <motion.p
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.5,
        }}
        className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-[#8B9CF6]"
      >
        01 / About Me
      </motion.p>
      <motion.h2
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.6,
          delay: shouldReduceMotion ? 0 : 0.1,
        }}
        className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
      >
        Engineering ideas into <span className="text-[#8B9CF6]">scalable products.</span>
      </motion.h2>
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.6,
          delay: shouldReduceMotion ? 0 : 0.2,
        }}
        className="mt-8 space-y-5 text-base leading-8 text-zinc-400 sm:text-lg"
      >
        <p>
          I&apos;m a Full Stack Software Engineer with 3+ years of professional experience building
          web applications and solving real-world engineering problems.
        </p>
        <p>
          I enjoy working across the stack — from designing intuitive user interfaces to developing
          robust backend systems and database architectures.
        </p>
        <p>
          My focus is on writing maintainable code, building reliable systems, and continuously
          improving the way software is designed and delivered.
        </p>
      </motion.div>
    </div>
  );
}
