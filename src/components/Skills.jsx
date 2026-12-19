const categories = [
  { title: "Languages", depth: "Used across academic work and application development.", skills: ["JavaScript", "Python", "Java", "C", "SQL"] },
  { title: "Frontend", depth: "Building responsive interfaces and reusable components.", skills: ["React", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Backend & APIs", depth: "Building REST APIs, authentication, and application workflows.", skills: ["Node.js", "Express.js", "JWT", "Socket.IO"] },
  { title: "Databases & Services", depth: "Working with relational and document databases and media/payment services.", skills: ["MongoDB", "MongoDB Atlas", "MySQL", "Cloudinary", "Stripe", "Razorpay"] },
  { title: "Testing & Tools", depth: "Version control, API testing, and automated test suites.", skills: ["Git", "GitHub", "Postman", "Jest", "Vitest", "VS Code"] },
  { title: "Core CS", depth: "Foundational concepts for problem solving and software engineering.", skills: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"] },
  { title: "Deployment", depth: "Deploying frontend applications and backend services.", skills: ["Vercel", "Render"] },
];

function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-400 mb-3">What I work with</p>
      <div className="grid md:grid-cols-2 gap-5">
        {categories.map((category) => (
          <article key={category.title} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60">
            <h3 className="text-xl font-semibold text-white mb-2">{category.title}</h3>
            <p className="text-sm text-zinc-500 mb-5">{category.depth}</p>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => <span key={skill} className="px-3 py-2 rounded-lg bg-black border border-zinc-800 text-sm text-zinc-300 hover:border-cyan-400/60 hover:text-cyan-200 transition">{skill}</span>)}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-dashed border-zinc-700 p-6">
        <h3 className="text-white font-semibold mb-3">Currently learning</h3>
        <div className="flex flex-wrap gap-2">
          {["TypeScript", "Docker", "AWS", "PyTorch"].map((skill) => <span key={skill} className="rounded-full border border-cyan-400/30 bg-cyan-400/5 px-3 py-1.5 text-sm text-cyan-200">{skill}</span>)}
        </div>
        <p className="text-xs text-zinc-600 mt-3">Keep this list accurate as your learning priorities change.</p>
      </div>
    </section>
  );
}

export default Skills;
