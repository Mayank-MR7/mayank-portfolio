import { notFound } from 'next/navigation';

import { projects } from '@/components/projects/ProjectData';
import ProjectHero from '@/components/projects/ProjectHero';
import ProjectShowcaseHero from '@/components/projects/ProjectShowcaseHero';
import ProjectOverview from '@/components/projects/ProjectOverview';
import ProjectTechnology from '@/components/projects/ProjectTechnology';
import ProjectDetails from '@/components/projects/ProjectDetails';
import ProjectArchitecture from '@/components/projects/ProjectArchitecture';

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen pb-20">
      {/* Project Introduction */}
      <ProjectHero project={project} />

      {/* Product Showcase */}
      <ProjectShowcaseHero project={project} />

      {/* Project Overview */}
      <ProjectOverview project={project} />

      {/* Project Details */}
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* Technology Stack */}
        <ProjectTechnology technologies={project.technologies} />

        {/* Responsibilities and Engineering Highlights */}
        <ProjectDetails project={project} />

        {/* System Architecture */}
        {project.architecture?.trim() && (
          <section className="border-t border-white/10 py-20 sm:py-28">
            <div className="mb-12">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#A5B4FC]">
                Under the Hood
              </p>

              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                System architecture.
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-zinc-400 sm:text-base">
                A high-level view of the application layers, data flow and integrated services.
              </p>
            </div>

            <ProjectArchitecture architecture={project.architecture} />
          </section>
        )}
      </div>
    </main>
  );
}
