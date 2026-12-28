import Image from 'next/image';
import { notFound } from 'next/navigation';
import { projects } from '@/components/projects/ProjectData';
import ProjectArchitecture from '@/components/projects/ProjectArchitecture';


export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen px-6 pb-20 pt-32 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-[#8B9CF6]">
          {project.category} / {project.status}
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
          {project.description}
        </p>
        <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-900">
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover"
          />
        </div>
        <section className="mt-12 max-w-4xl">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
            Project Overview
          </h2>
          <p className="mt-5 text-base leading-8 text-zinc-400">{project.overview}</p>
        </section>
        <h2 className="mt-12 text-sm font-semibold uppercase tracking-[0.18em] text-white">
          Technology Stack
        </h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-300"
            >
              {technology}
            </span>
          ))}
        </div>
        {project.responsibilities.length > 0 && (
          <section className="mt-12 max-w-4xl">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Key Responsibilities
            </h2>

            <ul className="mt-5 space-y-4">
              {project.responsibilities.map((responsibility) => (
                <li key={responsibility} className="flex gap-3 text-base leading-7 text-zinc-400">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B9CF6]" />
                  {responsibility}
                </li>
              ))}
            </ul>
          </section>
        )}
        {project.highlights.length > 0 && (
          <section className="mt-12 max-w-4xl">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Engineering Highlights
            </h2>

            <ul className="mt-5 space-y-4">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-base leading-7 text-zinc-400">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B9CF6]" />
                  {highlight}
                </li>
              ))}
            </ul>
          </section>
        )}
        {project.architecture && (
          <section className="mt-16">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              System Architecture
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-400">
              A high-level overview of the application architecture, data flow and integrated
              services.
            </p>

            <ProjectArchitecture architecture={project.architecture} />
          </section>
        )}
      </div>
    </main>
  );
}
