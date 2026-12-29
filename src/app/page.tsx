import AnimatedHeadline from '@/components/hero/AnimatedHeadline';
import AnimatedHeroDetails from '@/components/hero/AnimatedHeroDetails';
import AnimatedPortrait from '@/components/hero/AnimatedPortrait';
import AnimatedHeroActions from '@/components/hero/AnimatedHeroActions';
import AnimatedHeroDescription from '@/components/hero/AnimatedHeroDescription';

import About from '@/components/about/About';
import Experience from '@/components/experience/Experience';
import Projects from '@/components/projects/Projects';
import Skills from '@/components/skills/Skills';

export default function Home() {
  return (
    <main>
      {/* Home / Hero Section */}
      <section
        id="hero"
        className="relative isolate flex min-h-svh snap-start items-center overflow-hidden bg-[#09090B] bg-[radial-gradient(ellipse_at_75%_45%,rgba(139,156,246,0.16),transparent_42%),radial-gradient(ellipse_at_15%_85%,rgba(139,156,246,0.09),transparent_35%)] text-white"
      >
        {/* Background grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_85%)]"
        />

        {/* Hero content */}
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 pb-12 pt-32 sm:px-8 md:min-h-svh md:grid-cols-[1.15fr_0.85fr] md:gap-10 md:px-10 md:py-16 lg:gap-12 lg:px-16 lg:py-20">
          <div className="min-w-0">
            <AnimatedHeroDetails />

            <div className="mt-6 sm:mt-8">
              <AnimatedHeadline />
            </div>

            <AnimatedHeroDescription />
            <AnimatedHeroActions />
          </div>

          <div className="w-full min-w-0">
            <AnimatedPortrait />
          </div>
        </div>
      </section>

      {/* About Section */}
      <About />

      {/* Experience Section */}
      <Experience />

      {/* Projects Section */}
      <Projects />

      {/* Skills Section */}
      <Skills />
    </main>
  );
}
