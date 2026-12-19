import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = links.map((link) => document.querySelector(link.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.4] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navLinkClass = (href) =>
    `transition hover:text-white ${active === href ? "text-cyan-300" : "text-zinc-400"}`;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/85 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
        <a href="#home" className="text-xl md:text-2xl font-bold text-white">Abhinav Raparthi<span className="text-cyan-400">.</span></a>
        <ul className="hidden md:flex gap-7">
          {links.map((link) => <li key={link.href}><a href={link.href} className={navLinkClass(link.href)}>{link.label}</a></li>)}
        </ul>
        <button type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} className="md:hidden text-white" onClick={() => setOpen((value) => !value)}>
          {open ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-black border-t border-zinc-800">
          <ul className="flex flex-col items-center gap-6 py-6">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={navLinkClass(link.href)} onClick={() => setOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
