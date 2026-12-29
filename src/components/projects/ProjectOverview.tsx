'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { Project } from './ProjectCard';

type ProjectOverviewProps = {
  project: Project;
};

export default function ProjectOverview({ project }: ProjectOverviewProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      {/* Section divider */}
      <div className="mb-16 h-px w-full bg-gradient-to-r from-white/20 via-white/10 to-transparent" />

      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        {/* Editorial heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#A5B4FC]">
            Behind the Build
          </p>

          <h2 className="max-w-lg text-3xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
            Engineering with
            <span className="block text-zinc-500">purpose and ownership.</span>
          </h2>

          <p className="mt-6 max-w-sm text-sm leading-7 text-zinc-500">
            From the initial implementation to production deployment, a closer look at the
            engineering behind this project.
          </p>
        </motion.div>

        {/* Project description */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="flex flex-col justify-center"
        >
          <p className="text-base leading-8 text-zinc-400 sm:text-lg sm:leading-9">
            {project.overview}
          </p>

          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-2xl font-semibold tracking-tight text-white">
                {project.technologies.length}
              </p>
              <p className="mt-2 text-xs uppercase tracking-wider text-zinc-500">Technologies</p>
            </div>

            <div>
              <p className="text-2xl font-semibold tracking-tight text-white">
                {project.status === 'Production' ? 'Live' : 'Ongoing'}
              </p>
              <p className="mt-2 text-xs uppercase tracking-wider text-zinc-500">Project Status</p>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-lg font-semibold tracking-tight text-white">{project.category}</p>
              <p className="mt-2 text-xs uppercase tracking-wider text-zinc-500">Domain</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
