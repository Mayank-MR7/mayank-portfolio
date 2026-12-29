'use client';
import { motion, useReducedMotion } from 'motion/react';
import type { Project } from './ProjectCard';

type ProjectHeroProps = {
  project: Project;
};

export default function ProjectHero({ project }: ProjectHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  const entrance = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section className="relative overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-40 lg:pb-20 lg:pt-44">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid items-end gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20">
          {/* Main project introduction */}
          <motion.div {...entrance}>
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5B4FC]">
                {project.category}
              </span>

              <span className="h-1 w-1 rounded-full bg-zinc-600" />

              <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
                {project.status}
              </span>
            </div>

            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
              {project.title}
              <span className="text-[#A5B4FC]">.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg sm:leading-9">
              {project.description}
            </p>
          </motion.div>

          {/* Project metadata */}
          <motion.aside
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: shouldReduceMotion ? 0 : 0.15 }}
            className="border-t border-white/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
          >
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              Project Snapshot
            </p>

            <div className="space-y-6">
              <div>
                <p className="mb-2 text-xs text-zinc-500">Project Status</p>
                <p className="text-sm font-medium text-white">{project.status}</p>
              </div>

              <div>
                <p className="mb-2 text-xs text-zinc-500">Engineering Domain</p>
                <p className="text-sm font-medium text-white">{project.category}</p>
              </div>

              <div>
                <p className="mb-2 text-xs text-zinc-500">Technology Stack</p>
                <p className="text-sm font-medium text-white">
                  {project.technologies.length} Technologies
                </p>
              </div>
            </div>

            <div className="mt-8 h-px w-full bg-gradient-to-r from-[#8B9CF6]/60 to-transparent" />
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
