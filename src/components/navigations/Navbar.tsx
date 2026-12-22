'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

import NavbarBrand from './NavbarBrand';
import NavbarLinks from './NavbarLinks';
import MobileMenu from './MobileMenu';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Detect whether the page has been scrolled.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    // Set the correct state on initial render.
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Shared transition configuration.
  const transition = {
    duration: shouldReduceMotion ? 0 : 0.45,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <motion.header
      initial={false}
      animate={{
        paddingLeft: isScrolled ? 0 : 16,
        paddingRight: isScrolled ? 0 : 16,
        paddingTop: isScrolled ? 0 : 16,
      }}
      transition={transition}
      className="fixed inset-x-0 top-0 z-50"
    >
      <motion.nav
        aria-label="Main navigation"
        initial={false}
        animate={{
          borderRadius: isScrolled ? 0 : 16,
          backgroundColor: isScrolled ? 'rgba(9, 9, 11, 0.96)' : 'rgba(9, 9, 11, 0.80)',
          boxShadow: isScrolled
            ? '0 8px 30px rgba(0, 0, 0, 0.25)'
            : '0 10px 30px rgba(0, 0, 0, 0.20)',
        }}
        transition={transition}
        className="border border-white/10 backdrop-blur-2xl"
      >
        <div
          className={`mx-auto flex w-full items-center justify-between px-6 transition-all duration-300 ${
            isScrolled ? 'max-w-full py-3' : 'max-w-7xl py-4'
          }`}
        >
          {/* Brand */}
          <NavbarBrand isScrolled={isScrolled} />

          {/* Desktop navigation */}
          <div className="hidden md:flex">
            <NavbarLinks isScrolled={isScrolled} />
          </div>

          {/* Mobile navigation */}
          <div className="md:hidden">
            <MobileMenu />
          </div>
        </div>
      </motion.nav>
    </motion.header>
  );
}
