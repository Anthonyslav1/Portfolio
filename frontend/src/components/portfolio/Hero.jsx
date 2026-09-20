import { motion } from "framer-motion";
import { Github, Linkedin, ArrowRight } from "lucide-react";
import { SOCIALS } from "@/data/content";

const XIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const FarcasterIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M5.16 3h13.68v3.14h1.02v5.66h-1.6v9.2h-3.94v-9.2h-4.64V21H5.74v-9.2H4.14V6.14h1.02V3zm2.05 2.05v1.04H6.19v3.66h1.6v9.2h.84v-9.2h6.72v9.2h.84v-9.2h1.6V6.09h-1.02V5.05H7.21z" />
  </svg>
);

const TECH = ["Solidity", "TypeScript", "Python", "Java", "Kotlin", "React", "Smart Contracts", "Agri-Traceability"];

const SOCIAL_LINKS = [
  { id: "hero-social-x-link", href: SOCIALS.x, label: "X", icon: <XIcon /> },
  { id: "hero-social-github-link", href: SOCIALS.github, label: "GitHub", icon: <Github size={18} /> },
  { id: "hero-social-linkedin-link", href: SOCIALS.linkedin, label: "LinkedIn", icon: <Linkedin size={18} /> },
  { id: "hero-social-farcaster-link", href: SOCIALS.farcaster, label: "Farcaster", icon: <FarcasterIcon /> },
];

export const Hero = () => {
  return (
    <section id="top" data-testid="hero-section" className="relative grid-texture pt-36 pb-24 lg:pt-44 lg:pb-32 overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-emerald-500/10 blur-[140px] pointer-events-none" />
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto relative">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span data-testid="hero-status-badge" className="eyebrow-badge">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            COO @ OriginTrace · Building Agri-Trust Web3 Infrastructure
          </span>
          <h1 data-testid="hero-title-name" className="font-display mt-8 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl">
            Anthony Nweke
            <span className="block mt-3 text-2xl sm:text-3xl lg:text-4xl text-slate-400 font-semibold">
              aka <span className="text-emerald-400">"Anthony TheStartupGuide"</span>
            </span>
          </h1>
          <p data-testid="hero-subtitle-role" className="mt-6 text-base md:text-lg text-slate-400 leading-relaxed max-w-2xl">
            Computer engineer and 5+ year blockchain operator from Enugu, Nigeria — bridging decentralized trust,
            agricultural compliance, and high-concurrency systems across emerging markets.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              data-testid="hero-cta-primary"
              href="#origintrace"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 text-[#090A0F] font-semibold text-sm hover:bg-emerald-400 transition-colors"
            >
              Explore OriginTrace Venture <ArrowRight size={16} />
            </a>
            <a
              data-testid="hero-cta-secondary"
              href={SOCIALS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#1F2433] text-slate-200 font-semibold text-sm hover:border-emerald-500/50 hover:text-emerald-400 transition-colors"
            >
              <Github size={16} /> View GitHub Repos
            </a>
          </div>
          <div className="mt-8 flex items-center gap-4">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.id}
                data-testid={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={s.label}
                className="w-10 h-10 rounded-full border border-[#1F2433] flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-2.5 max-w-2xl">
            {TECH.map((t) => (
              <span key={t} className="font-mono2 text-xs text-slate-400 bg-[#12141D] border border-[#1F2433] px-3 py-1.5 rounded-full">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
