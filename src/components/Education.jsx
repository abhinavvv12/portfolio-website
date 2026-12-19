function Education() {
  const education = [
    { title: "B.Tech · Computer Science & Engineering (AI & ML)", institution: "Guru Nanak Institute of Technology, Hyderabad", period: "2024 – 2028", result: "CGPA: 8.5" },
    { title: "Intermediate", institution: "Ratna Junior College", period: "2022 – 2024", result: "975 / 1000" },
    { title: "SSC · Telangana Board", institution: "Shree Hanuman Vyayam Shala High School", period: "2022", result: "CGPA: 9.5" },
  ];

  return (
    <section id="education" className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-400 mb-3">Academic background</p>
      <div className="relative ml-2 border-l border-cyan-400/50 space-y-10">
        {education.map((item) => (
          <article key={item.title} className="relative pl-8">
            <span className="absolute -left-[6px] top-2 h-3 w-3 rounded-full bg-cyan-400 ring-4 ring-cyan-400/10" />
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition hover:border-cyan-400/60">
              <p className="text-sm text-cyan-300 mb-2">{item.period}</p>
              <h3 className="text-xl md:text-2xl font-semibold text-white">{item.title}</h3>
              <p className="text-zinc-400 mt-2">{item.institution}</p>
              <p className="text-zinc-500 mt-3">{item.result}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Education;
