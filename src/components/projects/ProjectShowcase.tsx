import ProjectVisual from './ProjectVisual';

export default function ProjectShowcase() {
  return (
    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <ProjectVisual
        image="/images/khattri-bank-homepage.png"
        alt="Khattri Co-operative Urban Bank homepage"
      />
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#8B9CF6]">
          Banking Platform / Production
        </p>
        <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
          The Khattri Co-operative Urban Bank Ltd.
        </h3>
        <p className="mt-6 max-w-xl text-base leading-8 text-zinc-400">
          An end-to-end digital banking platform built to deliver a responsive public-facing
          experience and streamline website administration through a custom content management
          system.
        </p>
        <p className="mt-5 text-sm font-medium text-zinc-300">
          Role: Full Stack Development & Production Deployment
        </p>
        <h4 className="mt-8 text-sm font-semibold uppercase tracking-wider text-white">
          Engineering Highlights
        </h4>
        <ul className="mt-5 space-y-4">
          <li className="text-sm leading-7 text-zinc-400">
            Developed responsive frontend interfaces and backend services, integrating REST APIs
            with MySQL database operations.
          </li>
          <li className="text-sm leading-7 text-zinc-400">
            Built a custom admin dashboard and CMS with role-based access control, enabling bank
            administrators to manage and update public website content dynamically.
          </li>
          <li className="text-sm leading-7 text-zinc-400">
            Integrated MySQL for persistent data management and Redis caching to support efficient
            application data retrieval.
          </li>
          <li className="text-sm leading-7 text-zinc-400">
            Configured Nginx for production deployment and supported hosting and server-side
            application delivery.
          </li>
          <li className="text-sm leading-7 text-zinc-400">
            Integrated OTP functionality and SMTP-based email workflows to support application
            communication and verification processes.
          </li>
          <li className="text-sm leading-7 text-zinc-400">
            Designed the public-facing banking experience with applicable RBI guidelines and
            banking-related regulatory requirements in consideration.
          </li>
        </ul>
        <h4 className="mt-8 text-sm font-semibold uppercase tracking-wider text-white">
          Technology Stack
        </h4>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300">
            React.js
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300">
            Node.js
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300">
            Express.js
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300">
            MySQL
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300">
            Redis
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300">
            REST APIs
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300">
            Nginx
          </span>
        </div>
        <a
          href="https://khattri.bank.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#8B9CF6] transition-colors hover:text-white"
        >
          Visit Live Website
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
