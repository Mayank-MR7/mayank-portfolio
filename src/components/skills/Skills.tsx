'use client';

import { motion, useReducedMotion } from 'motion/react';

import {
  siReact,
  siNextdotjs,
  siTypescript,
  siJavascript,
  siTailwindcss,
  siBootstrap,
  siNodedotjs,
  siExpress,
  siNestjs,
  siGraphql,
  siMysql,
  siMongodb,
  siPostgresql,
  siRedis,
  siDocker,
  siNginx,
  siCloudinary,
  siGit,
  siGithub,
  siPostman,
} from 'simple-icons';

type BrandIcon = {
  title: string;
  hex: string;
  path: string;
};

type Skill = {
  name: string;
  icon?: BrandIcon;
};

type SkillCategory = {
  number: string;
  title: string;
  description: string;
  skills: Skill[];
};

const skillCategories: SkillCategory[] = [
  {
    number: '01',
    title: 'Frontend Engineering',
    description: 'Building responsive, accessible and interactive user interfaces.',
    skills: [
      { name: 'React.js', icon: siReact },
      { name: 'Next.js', icon: siNextdotjs },
      { name: 'TypeScript', icon: siTypescript },
      { name: 'JavaScript', icon: siJavascript },
      { name: 'Tailwind CSS', icon: siTailwindcss },
      { name: 'Bootstrap', icon: siBootstrap },
    ],
  },
  {
    number: '02',
    title: 'Backend Engineering',
    description: 'Developing APIs, application logic and backend services.',
    skills: [
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'Express.js', icon: siExpress },
      { name: 'NestJS', icon: siNestjs },
      { name: 'REST APIs' },
      { name: 'GraphQL', icon: siGraphql },
    ],
  },
  {
    number: '03',
    title: 'Database & Data Management',
    description: 'Working with relational, document and in-memory data systems.',
    skills: [
      { name: 'MySQL', icon: siMysql },
      { name: 'MongoDB', icon: siMongodb },
      { name: 'PostgreSQL', icon: siPostgresql },
      { name: 'Redis', icon: siRedis },
    ],
  },
  {
    number: '04',
    title: 'Infrastructure & Cloud',
    description: 'Working with deployment infrastructure and cloud-based services.',
    skills: [
      { name: 'Docker', icon: siDocker },
      { name: 'Nginx', icon: siNginx },
      { name: 'Cloudinary', icon: siCloudinary },
    ],
  },
  {
    number: '05',
    title: 'Tools & Development Workflow',
    description: 'Using development tools and version control in daily workflows.',
    skills: [
      { name: 'Git', icon: siGit },
      { name: 'GitHub', icon: siGithub },
      { name: 'Postman', icon: siPostman },
    ],
  },
];

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative flex min-h-svh snap-start flex-col justify-center overflow-hidden bg-[#09090B] px-6 py-24 sm:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Introduction */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-20 max-w-3xl"
        >
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#A5B4FC]">
            Technical Capabilities
          </p>

          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
            Engineering
            <span className="block text-zinc-500">Expertise.</span>
          </h2>

          <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            The technologies, tools and engineering disciplines I work with to design, develop and
            deliver software applications.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="border-t border-white/10">
          {skillCategories.map((category, index) => (
            <motion.article
              key={category.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: shouldReduceMotion ? 0 : index * 0.06,
              }}
              className="grid gap-8 border-b border-white/10 py-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-12"
            >
              {/* Category Information */}
              <div>
                <div className="mb-5 flex items-center gap-4">
                  <span className="text-xs font-medium tabular-nums text-[#A5B4FC]">
                    {category.number}
                  </span>

                  <span className="h-px w-8 bg-white/20" />
                </div>

                <h3 className="max-w-sm text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
                  {category.title}
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-500">
                  {category.description}
                </p>
              </div>

              {/* Technology List */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {category.skills.map((skill) => {
                  const lightIcons = ['Express.js', 'GitHub'];

                  const iconColor = lightIcons.includes(skill.name)
                    ? '#E4E4E7'
                    : skill.icon
                      ? `#${skill.icon.hex}`
                      : '#A5B4FC';

                  return (
                    <div
                      key={skill.name}
                      className="group flex min-h-20 items-center gap-3 rounded-lg border border-white/[0.07] bg-white/[0.02] px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B9CF6]/40 hover:bg-white/[0.045]"
                    >
                      {skill.icon ? (
                        <svg
                          role="img"
                          aria-label={`${skill.name} logo`}
                          viewBox="0 0 24 24"
                          className={`shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                            skill.name === 'MySQL' ? 'h-8 w-8' : 'h-6 w-6'
                          }`}
                          fill={iconColor}
                        >
                          <path d={skill.icon.path} />
                        </svg>
                      ) : (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-xs font-semibold text-[#A5B4FC]">
                          API
                        </span>
                      )}

                      <span className="text-sm font-medium text-zinc-300 transition-colors group-hover:text-white">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
