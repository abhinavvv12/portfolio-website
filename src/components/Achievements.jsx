function Achievements() {
  const achievements = [
    { value: "400+", label: "DSA problems solved", note: "LeetCode and GeeksforGeeks" },
    { value: "40+", label: "GitHub repositories", note: "Update this figure when your profile changes" },
    { value: "5+", label: "Full-stack projects", note: "Including deployed applications" },
    { value: "8.5", label: "CGPA", note: "B.Tech · CSE (AI & ML)" },
  ];

  return (
    <section id="highlights" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-24">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-400 mb-3">By the numbers</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {achievements.map((item) => (
          <article key={item.label} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/70">
            <p className="text-4xl font-bold text-white">{item.value}</p>
            <h3 className="text-white font-semibold mt-3">{item.label}</h3>
            <p className="text-sm text-zinc-500 mt-2">{item.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Achievements;
