function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-400 mb-3">A little about me</p>
      <div className="max-w-4xl rounded-2xl border border-zinc-800 bg-zinc-950/80 p-7 md:p-9">
        <p className="text-slate-300 text-lg leading-8">
          I'm a third-year B.Tech student in Computer Science (AI &amp; ML) at
          Gurunanak Institute of Technology, Hyderabad. I build full-stack
          applications with React, Node.js, Express, and MongoDB, with a focus
          on clean architecture, authentication, testing, and deployment.
        </p>
        <p className="text-slate-300 text-lg leading-8 mt-5">
          I'm interested in the intersection of software engineering and AI/ML.
          I've built products including DevTrack, a MERN project and issue
          management platform, Nirmaan, a civic-tech platform developed for the
          Smart India Hackathon, and a full-stack e-commerce application.
          I'm looking for opportunities where I can contribute to real products
          and keep improving as an engineer.
        </p>
      </div>
    </section>
  );
}

export default About;
