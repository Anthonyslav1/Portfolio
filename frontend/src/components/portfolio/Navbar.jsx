import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const LINKS = [
  { id: "nav-link-about", num: "01", label: "About", href: "#about" },
  { id: "nav-link-career", num: "02", label: "Career", href: "#career" },
  { id: "nav-link-ventures", num: "03", label: "Venture", href: "#origintrace" },
  { id: "nav-link-projects", num: "04", label: "Projects", href: "#projects" },
  { id: "nav-link-journal", num: "05", label: "Journal", href: "#journal" },
  { id: "nav-link-contact", num: "06", label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header data-testid="navbar" className="fixed top-0 inset-x-0 z-50 bg-[#F5F2EB]/85 backdrop-blur-md border-b border-neutral-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        <a href="#top" data-testid="nav-brand-logo" className="flex items-baseline gap-3">
          <span className="font-display text-2xl text-[#111210]">Anthony Nweke</span>
          <span className="hidden sm:inline font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#83867D]">
            NGA // 06.52°N
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-7">
          {LINKS.map((l) => (
            <a key={l.id} data-testid={l.id} href={l.href} className="text-sm text-[#52544E] hover:text-[#111210] transition-colors">
              <span className="font-mono2 text-[10px] text-[#D95232] mr-1.5">{l.num}.</span>
              {l.label}
            </a>
          ))}
          <a
            data-testid="nav-cta-dispatch"
            href="#contact"
            className="group inline-flex items-center gap-2 font-mono2 text-[11px] uppercase tracking-[0.2em] px-5 py-3 bg-[#D95232] text-white hover:bg-[#C24224] transition-colors"
          >
            Initiate Dispatch
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </nav>
        <button data-testid="nav-mobile-menu-button" className="lg:hidden text-[#111210]" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-neutral-900/10 bg-[#F5F2EB] px-6 py-6 flex flex-col gap-5">
          {LINKS.map((l) => (
            <a key={l.id} data-testid={`${l.id}-mobile`} href={l.href} onClick={() => setOpen(false)} className="font-display text-3xl text-[#111210]">
              <span className="font-mono2 text-sm text-[#D95232] mr-3">{l.num}.</span>
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
