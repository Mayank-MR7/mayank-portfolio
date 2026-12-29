'use client';

import { motion, useReducedMotion } from 'motion/react';
import { siReact, siNodedotjs, siExpress, siMysql, siRedis, siNginx } from 'simple-icons';

type BrandIcon = {
  title: string;
  hex: string;
  path: string;
};

type ProjectTechnologyProps = {
  technologies: string[];
};

const technologyIcons: Record<string, BrandIcon> = {
  'React.js': siReact,
  'Node.js': siNodedotjs,
  'Express.js': siExpress,
  MySQL: siMysql,
  Redis: siRedis,
  Nginx: siNginx,
};

const technologyCategories: Record<string, string> = {
  'React.js': 'Frontend',
  'Node.js': 'Runtime',
  'Express.js': 'Backend',
  MySQL: 'Database',
  Redis: 'Caching',
  Nginx: 'Infrastructure',
};

export default function ProjectTechnology({ technologies }: ProjectTechnologyProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="border-y border-white/10 py-16 sm:py-20">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[#8B9CF6]">
            The Technology
          </p>

          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Built with the right tools.
          </h2>
        </div>

        <p className="max-w-sm text-sm leading-7 text-zinc-500">
          Technologies used to engineer, power and deploy this platform.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {technologies.map((technology, index) => {
          const icon = technologyIcons[technology];

          const iconColor =
            technology === 'Express.js' || icon?.hex === '000000'
              ? '#E4E4E7'
              : icon
                ? `#${icon.hex}`
                : '#8B9CF6';

          return (
            <motion.div
              key={technology}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              className="group flex min-h-36 flex-col justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors duration-300 hover:border-[#8B9CF6]/40 hover:bg-white/[0.045]"
            >
              <div className="flex h-9 items-center">
                {icon ? (
                  <svg
                    role="img"
                    aria-label={`${technology} logo`}
                    viewBox="0 0 24 24"
                    className="h-7 w-7 transition-transform duration-300 group-hover:scale-110"
                    fill={iconColor}
                  >
                    <path d={icon.path} />
                  </svg>
                ) : (
                  <span className="text-xl font-semibold" style={{ color: iconColor }}>
                    {technology.charAt(0)}
                  </span>
                )}
              </div>

              <div className="mt-5">
                <h3 className="text-sm font-semibold text-zinc-100">{technology}</h3>

                <p className="mt-1 text-xs text-zinc-500">
                  {technologyCategories[technology] ?? 'Technology'}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
