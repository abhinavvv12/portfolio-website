const projects = [
  {
    title: "Nirmaan",
    featured: true,
    eyebrow: "Smart India Hackathon · Government of Jharkhand",
    desc: "A civic-tech platform that helps communities report societal challenges and connects issues with university teams. Includes AI-assisted duplicate-report matching and a transparent scoring workflow.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "AI integration"],
    highlights: ["6-language support", "14 database models", "13/13 tests passing", "90%+ duplicate-match threshold"],
    live: null,
    github: "https://github.com/abhinavvv12/nirmaan",
  },
  {
    title: "DevTrack",
    featured: false,
    eyebrow: "Developer productivity",
    desc: "A full-stack project and issue management platform with JWT authentication, role-based access, and dashboards for projects, tasks, and issues. Includes frontend and backend test suites.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Jest", "Vitest", "Vercel", "Render"],
    highlights: ["Role-based access", "Frontend + backend test suites", "Deployed frontend and API"],
    live: "https://devtrack-phi-steel.vercel.app/login",
    github: "https://github.com/abhinavvv12/devtrack",
  },
  {
    title: "Forever E-commerce",
    featured: false,
    eyebrow: "Full-stack commerce",
    desc: "A MERN e-commerce platform with separate customer storefront and admin dashboard, product management, cart and orders, payment integrations, and cloud image uploads.",
    stack: ["React", "Node.js", "Express", "MongoDB Atlas", "JWT", "Stripe", "Razorpay", "Cloudinary"],
    highlights: ["2 payment gateways", "Customer + admin applications", "Cloudinary media uploads"],
    live: "https://forever-frontend-vert-two.vercel.app",
    github: "https://github.com/abhinavvv12/Ecommerce-App",
  },
];

function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-400 mb-3">Selected work</p>
      <p className="text-zinc-400 mb-10 max-w-2xl">A selection of products I've designed, built, tested, and deployed.</p>
      <div className="grid lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <article key={project.title} className={`relative rounded-2xl border bg-zinc-950 p-6 md:p-8 transition duration-300 hover:-translate-y-1 ${project.featured ? "border-cyan-400/60 lg:col-span-2 shadow-[0_0_35px_rgba(34,211,238,0.07)]" : "border-zinc-800 hover:border-zinc-600"}`}>
            {project.featured && <span className="inline-flex rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200 mb-5">Featured · SIH</span>}
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500 mb-2">{project.eyebrow}</p>
            <h3 className="text-2xl font-semibold text-white mb-4">{project.title}</h3>
            <p className="text-zinc-400 leading-7">{project.desc}</p>
            <div className="flex flex-wrap gap-2 mt-5">
              {project.stack.map((tech) => <span key={tech} className="rounded-full border border-zinc-700 bg-black px-3 py-1 text-xs text-zinc-300">{tech}</span>)}
            </div>
            <ul className="grid sm:grid-cols-2 gap-2 mt-6">
              {project.highlights.map((highlight) => <li key={highlight} className="text-sm text-zinc-300"><span className="text-cyan-400 mr-2">↗</span>{highlight}</li>)}
            </ul>
            <div className="flex gap-5 mt-7 pt-5 border-t border-zinc-800">
              {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="text-sm font-semibold text-white hover:text-cyan-300">Live Demo ↗</a>}
              {!project.live && <span className="text-sm text-zinc-500">Demo available on request</span>}
              <a href={project.github} target="_blank" rel="noreferrer" className="text-sm font-semibold text-white hover:text-cyan-300">Source Code ↗</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
