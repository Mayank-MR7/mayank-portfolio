'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import type { Project } from './ProjectCard';

type ProjectShowcaseHeroProps = {
  project: Project;
};

export default function ProjectShowcaseHero({ project }: ProjectShowcaseHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  const showcase = (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      className="group overflow-hidden rounded-xl border border-white/10 bg-[#111114] shadow-2xl shadow-black/40"
    >
      {/* Browser chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#151519] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </div>

        <div className="mx-4 flex min-w-0 flex-1 justify-center">
          <div className="w-full max-w-md truncate rounded-md border border-white/[0.06] bg-black/30 px-4 py-1.5 text-center text-xs text-zinc-500">
            {project.liveUrl
              ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
              : 'Project Preview'}
          </div>
        </div>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-xs font-medium text-[#A5B4FC] transition-colors hover:text-white"
          >
            Visit ↗
          </a>
        ) : (
          <span className="shrink-0 text-xs text-zinc-600">Preview</span>
        )}
      </div>

      {/* Website preview */}
      <div className="relative aspect-[16/9] overflow-hidden bg-zinc-900">
        <Image
          src={project.image}
          alt={`${project.title} website preview`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1200px"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.015]"
        />
      </div>
    </motion.div>
  );

  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 lg:px-16 lg:pb-28">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A5B4FC]">
            Project Preview
          </p>
          <p className="mt-2 text-sm text-zinc-500">A look at the live product interface.</p>
        </div>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-400 transition-colors hover:text-white"
          >
            Open live website ↗
          </a>
        )}
      </div>

      {showcase}
    </section>
  );
}
