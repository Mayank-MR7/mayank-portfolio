import ProjectGrid from './ProjectGrid';
import ProjectsIntroduction from './ProjectsIntroduction';

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative snap-start flex min-h-svh flex-col justify-center px-6 pt-24 pb-8 sm:px-10 lg:px-16 lg:pt-28 lg:pb-10"
    >
      <div className="mx-auto w-full max-w-7xl">
        <ProjectsIntroduction />
        <ProjectGrid />
      </div>
    </section>
  );
}
