import ExperienceCard from './ExperienceCard';

type Experience = {
  id: number;
  role: string;
  company: string;
  duration: string;
  location: string;
  description: string;
};

const experiences: Experience[] = [
  {
    id: 1,
    role: 'Lead Software Engineer',
    company: 'Brilliant Edge Systems and Technologies Pvt. Ltd.',
    duration: 'February 2023 – July 2026',
    location: 'Noida, India',
    description: 'Your professional responsibilities here.',
  },
  {
    id: 2,
    role: 'Android Developer Intern',
    company: 'CloudeShope Technology Pvt. Ltd.',
    duration: 'August 2022 – December 2022',
    location: 'India',
    description: 'Your internship responsibilities here.',
  },
];

export default function ExperienceTimeline() {
  return (
    <div className="relative">
      {/* Vertical timeline line */}
      <div
        aria-hidden="true"
        className="absolute left-3 top-4 bottom-4 w-px bg-gradient-to-b from-[#8B9CF6]/60 via-[#8B9CF6]/25 to-transparent"
      />

      {/* Experience cards */}
      <div className="relative space-y-8 pl-12">
        {experiences.map((experience) => (
          <div key={experience.id} className="relative">
            <div
              aria-hidden="true"
              className="absolute -left-12 top-8 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-[#8B9CF6]/40 bg-[#09090B]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#8B9CF6] shadow-[0_0_12px_rgba(139,156,246,0.65)]" />
            </div>

            <ExperienceCard
              role={experience.role}
              company={experience.company}
              duration={experience.duration}
              location={experience.location}
              description={experience.description}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
