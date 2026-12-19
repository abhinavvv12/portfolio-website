import profile from "../assets/abhinav.JPG";

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-black text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/3 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 lg:min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-3xl" />
              <div className="relative w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] md:w-[350px] md:h-[350px] overflow-hidden rounded-full border border-cyan-400/40 shadow-[0_0_70px_rgba(34,211,238,0.12)]">
                <img src={profile} alt="Portrait of Abhinav Raparthi" loading="eager" fetchPriority="high" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/5 mb-8">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="uppercase tracking-[0.2em] text-cyan-200 text-xs">Full-Stack Developer · AI/ML Enthusiast</span>
            </div>
            <h1 className="font-bold leading-tight">
              <span className="block text-5xl sm:text-6xl md:text-7xl">Hi, I'm</span>
              <span className="block text-5xl sm:text-6xl md:text-7xl mt-2 bg-gradient-to-r from-white via-cyan-200 to-cyan-500 bg-clip-text text-transparent">Abhinav.</span>
            </h1>
            <p className="text-zinc-400 mt-8 text-lg leading-8 max-w-xl mx-auto lg:mx-0">
              I build full-stack web applications with the MERN stack, focusing on
              reliable backend systems, thoughtful user experiences, and practical AI-driven ideas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center lg:justify-start">
              <a href="#projects" className="px-8 py-4 bg-white text-black rounded-xl font-semibold hover:-translate-y-1 transition">Explore Projects</a>
              <a href="#contact" className="px-8 py-4 border border-zinc-700 rounded-xl hover:border-cyan-400 hover:text-cyan-300 transition">Contact Me</a>
            </div>
            <p className="mt-8 text-xs font-mono text-zinc-600">$ whoami → abhinav · mern · software engineering · ai/ml</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
