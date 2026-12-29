'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { Project } from './ProjectCard';

type ProjectDetailsProps = {
  project: Project;
};

const responsibilityCategories = [
  'Full-stack Development',
  'Content Management',
  'API Engineering',
  'Performance',
  'Infrastructure',
  'Integrations',
];

export default function ProjectDetails({ project }: ProjectDetailsProps) {
  const shouldReduceMotion = useReducedMotion();

  if (project.responsibilities.length === 0 && project.highlights.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-white/10 py-20 sm:py-28">
      {/* Responsibilities */}
      {project.responsibilities.length > 0 && (
        <div>
          <div className="mb-14 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#A5B4FC]">
                My Contribution
              </p>

              <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
                From concept to
                <span className="block text-zinc-500">production.</span>
              </h2>
            </div>

            <p className="max-w-xl self-end text-sm leading-8 text-zinc-400 sm:text-base">
              The engineering responsibilities and implementation work involved in building and
              delivering this platform.
            </p>
          </div>

          <div className="border-t border-white/10">
            {project.responsibilities.map((responsibility, index) => (
              <motion.article
                key={responsibility}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                }}
                className="group grid gap-4 border-b border-white/10 py-7 transition-colors duration-300 hover:bg-white/[0.015] sm:grid-cols-[70px_1fr_180px] sm:items-center sm:gap-8"
              >
                <span className="text-sm tabular-nums text-zinc-600 transition-colors group-hover:text-[#A5B4FC]">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <p className="max-w-2xl text-base leading-7 text-zinc-300 transition-colors group-hover:text-white sm:text-lg">
                  {responsibility}
                </p>

                <span className="text-xs uppercase tracking-wider text-zinc-600">
                  {responsibilityCategories[index] ?? 'Engineering'}
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      )}

      {/* Engineering Highlights */}
      {project.highlights.length > 0 && (
        <div className="mt-24 sm:mt-32">
          <div className="mb-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#A5B4FC]">
              Engineering Decisions
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              The engineering behind it.
            </h2>
          </div>

          <div className="grid gap-x-12 sm:grid-cols-2">
            {project.highlights.map((highlight, index) => (
              <motion.article
                key={highlight}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                className="border-t border-white/10 py-7"
              >
                <span className="text-xs font-medium tabular-nums text-[#A5B4FC]">
                  0{index + 1}
                </span>

                <p className="mt-5 max-w-lg text-base leading-8 text-zinc-400">{highlight}</p>
              </motion.article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
