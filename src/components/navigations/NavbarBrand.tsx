'use client';

import { motion, useReducedMotion } from 'motion/react';

const name = 'Mayank Raj';

type NavbarBrandProps = {
  isScrolled: boolean;
};

export default function NavbarBrand({ isScrolled }: NavbarBrandProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      href="#hero"
      aria-label="Mayank Raj — Go to homepage"
      className={`inline-flex items-center font-semibold tracking-tight text-white transition-all duration-300 ${
        isScrolled ? 'text-lg' : 'text-xl'
      }`}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
    >
      {/* Animated brand name */}
      {name.split('').map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          aria-hidden="true"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.45,
            delay: shouldReduceMotion ? 0 : index * 0.045,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          className="inline-block transition-colors duration-200 hover:text-[#8B9CF6]"
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}

      {/* Blinking cursor appears after scrolling */}
      {isScrolled && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: [1, 0, 1] }}
          transition={{
            duration: 1,
            repeat: shouldReduceMotion ? 0 : Infinity,
            ease: 'linear',
          }}
          className="ml-1 inline-block h-5 w-[2px] rounded-full bg-[#8B9CF6]"
        />
      )}
    </motion.a>
  );
}
