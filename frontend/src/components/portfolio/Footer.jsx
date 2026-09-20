import { Github, Linkedin } from "lucide-react";
import { SOCIALS } from "@/data/content";

const XIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const FarcasterIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M5.16 3h13.68v3.14h1.02v5.66h-1.6v9.2h-3.94v-9.2h-4.64V21H5.74v-9.2H4.14V6.14h1.02V3zm2.05 2.05v1.04H6.19v3.66h1.6v9.2h.84v-9.2h6.72v9.2h.84v-9.2h1.6V6.09h-1.02V5.05H7.21z" />
  </svg>
);

const LINKS = [
  { id: "footer-social-x", href: SOCIALS.x, icon: <XIcon />, label: "X" },
  { id: "footer-social-github", href: SOCIALS.github, icon: <Github size={16} />, label: "GitHub" },
  { id: "footer-social-linkedin", href: SOCIALS.linkedin, icon: <Linkedin size={16} />, label: "LinkedIn" },
  { id: "footer-social-farcaster", href: SOCIALS.farcaster, icon: <FarcasterIcon />, label: "Farcaster" },
];

const JUMPS = [
  { label: "About", href: "#about" },
  { label: "Career", href: "#career" },
  { label: "OriginTrace", href: "#origintrace" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const Footer = () => {
  return (
    <footer data-testid="main-footer-section" className="relative border-t border-[#1F2433] pt-16 pb-10 overflow-hidden">
      <span className="font-display absolute -bottom-8 left-1/2 -translate-x-1/2 text-[16vw] font-extrabold text-white/[0.02] whitespace-nowrap pointer-events-none select-none">
        ANTHONY NWEKE
      </span>
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto relative">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div>
            <p className="font-display font-bold text-lg text-white">
              ANTHONY NWEKE<span className="text-emerald-400">.</span>
            </p>
            <p className="mt-2 text-sm text-slate-500 max-w-xs">
              COO @ OriginTrace · Blockchain builder · Anthony TheStartupGuide
            </p>
            <div className="mt-5 flex items-center gap-3">
              {LINKS.map((l) => (
                <a
                  key={l.id}
                  data-testid={l.id}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={l.label}
                  className="w-9 h-9 rounded-full border border-[#1F2433] flex items-center justify-center text-slate-500 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
                >
                  {l.icon}
                </a>
              ))}
            </div>
          </div>
          <nav className="flex flex-col gap-2.5">
            {JUMPS.map((j) => (
              <a key={j.href} data-testid={`footer-jump-${j.label.toLowerCase()}`} href={j.href} className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">
                {j.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-12 pt-6 border-t border-[#1F2433] flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-slate-600">© {new Date().getFullYear()} Anthony Nweke. All rights reserved.</p>
          <span className="font-mono2 text-[11px] uppercase tracking-widest text-emerald-500/70 border border-emerald-900/60 bg-emerald-950/40 px-3 py-1 rounded-full">
            Nigerian Web3 Builder
          </span>
        </div>
      </div>
    </footer>
  );
};
