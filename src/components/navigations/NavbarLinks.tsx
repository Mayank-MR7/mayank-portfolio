'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FaGithub } from 'react-icons/fa';

import TypewriterText from './TypewriterText';

type NavigationItem = {
  label: string;
  href: `#${string}`;
};

// Named exports required by MobileMenu.tsx.
export const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

type SocialLink = {
  label: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Mayank-MR7',
  },
];

type NavbarLinksProps = {
  isScrolled: boolean;
};

export default function NavbarLinks({ isScrolled }: NavbarLinksProps) {
  const [activeSection, setActiveSection] = useState('hero');
  const shouldReduceMotion = useReducedMotion();

  // Track the active page section.
  useEffect(() => {
    const sections = navigationItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-25% 0px -65% 0px',
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex items-center gap-8">
      <ul className="flex items-center gap-7">
        {navigationItems.map((item) => {
          const isActive = activeSection === item.href.slice(1);

          return (
            <li key={item.href}>
              <motion.a
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -2,
                        scale: 1.07,
                      }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 25,
                }}
                className={`relative isolate inline-flex items-center justify-center rounded-full text-sm font-medium transition-all duration-300 ${
                  isScrolled
                    ? 'px-4 py-2 text-zinc-300 hover:text-white'
                    : 'px-0 py-1 text-zinc-400 hover:text-white'
                }`}
              >
                {/* Moving active HUD pill */}
                {isScrolled && isActive && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    className="absolute inset-0 -z-10 rounded-full border border-[#8B9CF6]/30 bg-[#8B9CF6]/10 shadow-[0_0_18px_rgba(139,156,246,0.16)]"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 30,
                    }}
                  >
                    {/* Green active status dot */}
                    <span className="absolute left-2 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                  </motion.span>
                )}

                {/* Animated text and active cursor */}
                <span className={`relative z-10 ${isScrolled && isActive ? 'pl-3' : 'pl-0'}`}>
                  <TypewriterText text={item.label} isActive={isScrolled && isActive} />
                </span>
              </motion.a>
            </li>
          );
        })}
      </ul>

      {/* GitHub icon */}
      <motion.a
        href={socialLinks[0].href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Mayank's GitHub profile"
        whileHover={shouldReduceMotion ? undefined : { scale: 1.12, y: -2 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
        className="group inline-flex items-center justify-center rounded-full p-2 transition-colors duration-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B9CF6]"
      >
        <FaGithub
          size={21}
          className="text-zinc-400 transition-colors duration-300 group-hover:text-white"
        />
      </motion.a>
    </div>
  );
}
