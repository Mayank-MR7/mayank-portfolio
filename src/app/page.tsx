import AnimatedHeadline from '@/components/hero/AnimatedHeadline';
import AnimatedHeroDetails from '@/components/hero/AnimatedHeroDetails';
import AnimatedPortrait from '@/components/hero/AnimatedPortrait';
import AnimatedHeroActions from '@/components/hero/AnimatedHeroActions';
import AnimatedHeroDescription from '@/components/hero/AnimatedHeroDescription';

export default function Home() {
  return (
    <main>
      <section
        id="hero"
        className="relative isolate min-h-screen overflow-hidden bg-[#09090B] bg-[radial-gradient(ellipse_at_75%_45%,rgba(139,156,246,0.13),transparent_42%),radial-gradient(ellipse_at_15%_85%,rgba(139,156,246,0.07),transparent_35%)] text-white"
      >
        {/* Background grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_85%)]"
        />

        {/* Hero content */}
        <div className="mx-auto grid min-h-[calc(100svh-96px)] w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 pt-24 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-16">
          {/* Left content */}
          <div>
            <AnimatedHeroDetails />

            <div className="mt-8">
              <AnimatedHeadline />
            </div>

            <AnimatedHeroDescription />

            {/* Call to action buttons */}
            <AnimatedHeroActions />
          </div>

          {/* Right content - Profile image */}
          <AnimatedPortrait />
        </div>
      </section>
    </main>
  );
}
