'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: 'Production' | 'In Development';
  description: string;
  overview: string;
  responsibilities: string[];
  highlights: string[];
  architecture: string;
  technologies: string[];
  image: string;
  liveUrl?: string;
};

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <motion.article
        whileHover={shouldReduceMotion ? undefined : { y: -6 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors duration-300 group-hover:border-[#8B9CF6]/40"
      >
        <div className="relative h-32 overflow-hidden bg-zinc-900 sm:h-36 lg:h-40">
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
        <div className="p-3 sm:p-4">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
              {project.category}
            </p>

            <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-zinc-300">
              {project.status}
            </span>
          </div>
          <h3 className="text-xl font-semibold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-[#A5B4FC] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
            {project.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-400"
              >
                {technology}
              </span>
            ))}
          </div>
          {/* <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-xs font-medium text-zinc-500 transition-colors group-hover:text-zinc-300">
              Explore project
            </span>

            <span className="text-lg text-zinc-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8B9CF6]">
              ↗
            </span>
          </div> */}
        </div>
      </motion.article>
    </Link>
  );
}
