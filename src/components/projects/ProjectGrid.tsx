import { projects } from './ProjectData';
import ProjectCard from './ProjectCard';

export default function ProjectGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
