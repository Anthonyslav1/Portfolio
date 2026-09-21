import { Github, Linkedin } from "lucide-react";
import { SOCIALS } from "@/data/content";

const XIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const FarcasterIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M5.16 3h13.68v3.14h1.02v5.66h-1.6v9.2h-3.94v-9.2h-4.64V21H5.74v-9.2H4.14V6.14h1.02V3zm2.05 2.05v1.04H6.19v3.66h1.6v9.2h.84v-9.2h6.72v9.2h.84v-9.2h1.6V6.09h-1.02V5.05H7.21z" />
  </svg>
);

const LINKS = [
  { id: "footer-social-x", href: SOCIALS.x, icon: <XIcon />, label: "X" },
  { id: "footer-social-github", href: SOCIALS.github, icon: <Github size={15} />, label: "GitHub" },
  { id: "footer-social-linkedin", href: SOCIALS.linkedin, icon: <Linkedin size={15} />, label: "LinkedIn" },
  { id: "footer-social-farcaster", href: SOCIALS.farcaster, icon: <FarcasterIcon />, label: "Farcaster" },
];

const JUMPS = [
  { label: "About", href: "#about" },
  { label: "Career", href: "#career" },
  { label: "Venture", href: "#origintrace" },
  { label: "Projects", href: "#projects" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export const Footer = () => {
  return (
    <footer data-testid="main-footer-section" className="bg-[#141513] text-[#F5F2EB] pt-20 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div>
            <p className="font-mono2 text-[11px] uppercase tracking-[0.25em] text-[#E29933]">The Startup Guide — Field Dispatches</p>
            <div className="mt-6 flex items-center gap-3">
              {LINKS.map((l) => (
                <a
                  key={l.id}
                  data-testid={l.id}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={l.label}
                  className="w-10 h-10 border border-[#F5F2EB]/20 flex items-center justify-center text-[#F5F2EB]/60 hover:text-[#D95232] hover:border-[#D95232] transition-colors"
                >
                  {l.icon}
                </a>
              ))}
            </div>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 gap-y-3">
            {JUMPS.map((j, i) => (
              <a key={j.href} data-testid={`footer-jump-${j.label.toLowerCase()}`} href={j.href} className="text-sm text-[#F5F2EB]/60 hover:text-[#F5F2EB] transition-colors">
                <span className="font-mono2 text-[10px] text-[#D95232] mr-2">0{i + 1}.</span>
                {j.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="font-display mt-16 text-[13.5vw] lg:text-[11vw] leading-none tracking-tight text-[#F5F2EB]/95 select-none whitespace-nowrap">
          Anthony Nweke<span className="text-[#D95232]">.</span>
        </p>

        <div className="mt-10 pt-6 border-t border-[#F5F2EB]/10 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#F5F2EB]/40">
            © {new Date().getFullYear()} Anthony Nweke — All rights reserved
          </p>
          <span className="font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#E29933]">
            Nigerian Web3 Builder
          </span>
        </div>
      </div>
    </footer>
  );
};
