export default function Home() {
  return (
    <main>
      <section id="hero" className="min-h-screen bg-[#09090B] text-white">
        <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-6 py-24 md:px-12 lg:px-16">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-[#8B9CF6]">
            LEAD SOFTWARE ENGINEER / FULL STACK DEVELOPER
          </p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Building scalable systems and meaningful digital experiences.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            I design and develop modern web applications, robust backend systems, and reliable
            software experiences.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-[#8B9CF6] px-8 py-4 text-sm font-semibold text-[#09090B] transition-all duration-300 hover:bg-[#7488EF] hover:-translate-y-1 focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#8B9CF6]"
            >
              Explore My Work
            </a>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center justify-center rounded-full border border-zinc-700 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#8B9CF6] hover:text-[#8B9CF6] focus-visible:outline-2
              focus-visible:outline-offset-4
            focus-visible:outline-[#8B9CF6]"
            >
              Download Resume
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
