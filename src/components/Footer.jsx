function Footer() {
  return (
    <footer className="border-t border-slate-800 py-8 px-6 text-center text-zinc-500">
      <p>© {new Date().getFullYear()} Abhinav Raparthi. Built with React &amp; Tailwind CSS.</p>
      <a href="#home" className="inline-block mt-3 text-sm text-cyan-400 hover:text-cyan-300">Back to top ↑</a>
    </footer>
  );
}

export default Footer;
