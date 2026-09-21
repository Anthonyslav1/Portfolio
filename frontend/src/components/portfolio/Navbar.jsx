import { useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { id: "nav-link-about", label: "About", href: "#about" },
  { id: "nav-link-career", label: "Career", href: "#career" },
  { id: "nav-link-origintrace", label: "OriginTrace", href: "#origintrace" },
  { id: "nav-link-projects", label: "Projects", href: "#projects" },
  { id: "nav-link-brand", label: "Educator", href: "#brand" },
  { id: "nav-link-journal", label: "Journal", href: "#journal" },
  { id: "nav-link-speaking", label: "Ecosystem", href: "#speaking" },
  { id: "nav-link-contact", label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header data-testid="main-navigation-bar" className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-[#090A0F]/80 border-b border-white/10">
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto h-20 flex items-center justify-between">
        <a href="#top" data-testid="nav-brand-logo" className="font-display font-bold text-lg tracking-tight text-white">
          ANTHONY NWEKE<span className="text-emerald-400">.</span>
        </a>
        <nav className="hidden lg:flex items-center gap-7">
          {LINKS.map((l) => (
            <a key={l.id} data-testid={l.id} href={l.href} className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">
              {l.label}
            </a>
          ))}
          <a
            data-testid="nav-cta-contact-button"
            href="#contact"
            className="text-sm font-semibold px-5 py-2.5 rounded-full bg-emerald-500 text-[#090A0F] hover:bg-emerald-400 transition-colors"
          >
            Get in Touch
          </a>
        </nav>
        <button data-testid="nav-mobile-menu-button" className="lg:hidden text-slate-300" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-white/10 bg-[#090A0F]/95 px-6 py-4 flex flex-col gap-4">
          {LINKS.map((l) => (
            <a key={l.id} data-testid={`${l.id}-mobile`} href={l.href} onClick={() => setOpen(false)} className="text-sm text-slate-300 hover:text-emerald-400">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
