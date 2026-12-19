const LINKEDIN_URL = "https://www.linkedin.com/in/YOUR-LINKEDIN-SLUG/";
const RESUME_URL = "/resume(2).pdf"; // Put your PDF in public/ with this exact filename.

function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-24 text-center scroll-mt-24">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-400 mb-3">Have an opportunity?</p>
      <h2 className="text-4xl font-bold text-white mb-6">Let's Connect</h2>
      <p className="text-slate-400 mb-10 max-w-xl mx-auto">
        Open to software engineering internships, collaborations, and opportunities
        to build useful products.
      </p>
      <div className="flex justify-center gap-4 flex-wrap">
        <a href="mailto:abhinav.r1296@gmail.com" className="px-6 py-3 rounded-xl bg-white text-black font-semibold transition hover:-translate-y-1">Email Me</a>
        <a href="https://github.com/abhinavvv12" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-xl border border-zinc-700 text-white transition hover:-translate-y-1 hover:border-cyan-400">GitHub</a>
        <a href="https://www.linkedin.com/in/abhinav-raparthi-54b1b2314/" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-xl border border-zinc-700 text-white transition hover:-translate-y-1 hover:border-cyan-400">LinkedIn</a>
        <a
          href={RESUME_URL}
          download="Abhinav_Raparthi_Resume.pdf"
          className="px-6 py-3 rounded-xl bg-cyan-400 text-black font-semibold transition hover:-translate-y-1 hover:bg-cyan-300"
        >
          Download Resume ↓
        </a>
      </div>
      {/* <p className="text-xs text-zinc-600 mt-6">Replace the LinkedIn placeholder and add your resume PDF before publishing.</p> */}
    </section>
  );
}

export default Contact;
