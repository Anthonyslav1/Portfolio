import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, Linkedin, ArrowRight } from "lucide-react";
import { SOCIALS } from "@/data/content";
import { Portrait } from "@/components/portfolio/Portrait";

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

const EASE = [0.22, 1, 0.36, 1];

const MaskedLine = ({ children, delay = 0, className = "" }) => (
  <span className={`block overflow-hidden ${className}`}>
    <motion.span
      className="block will-change-transform"
      initial={{ y: "115%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </motion.span>
  </span>
);

const FadeUp = ({ children, delay = 0, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay, ease: EASE }}
  >
    {children}
  </motion.div>
);

const PortraitCard = () => {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 140, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 140, damping: 18 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <div className="hidden lg:block" style={{ perspective: 1200 }}>
      <motion.div
        ref={ref}
        data-testid="hero-portrait-card"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        className="relative"
      >
        <div className="absolute -inset-5 rounded-[2.5rem] bg-emerald-500/15 blur-3xl" />
        <div className="relative overflow-hidden rounded-[2rem] border border-emerald-500/30">
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1.1, delay: 0.55, ease: EASE }}
          >
            <Portrait
              imgClassName="w-full aspect-[4/5] object-cover object-top"
              fallbackClassName="w-full aspect-[4/5] bg-emerald-500/10 flex items-center justify-center font-display font-extrabold text-6xl text-emerald-400"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/80 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between" style={{ transform: "translateZ(40px)" }}>
            <span className="font-mono2 text-[11px] uppercase tracking-widest text-emerald-300">Anthony Nweke</span>
            <span className="font-mono2 text-[11px] uppercase tracking-widest text-slate-400">COO @ OriginTrace</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const Hero = () => {
  return (
    <section id="top" data-testid="hero-section" className="relative grid-texture pt-36 pb-24 lg:pt-44 lg:pb-32 overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-emerald-500/10 blur-[140px] pointer-events-none" />
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-[1fr_340px] gap-12 items-center">
          <div>
            <FadeUp delay={0.1}>
              <span data-testid="hero-status-badge" className="eyebrow-badge">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                COO @ OriginTrace · Building Agri-Trust Web3 Infrastructure
              </span>
            </FadeUp>
            <h1 data-testid="hero-title-name" className="font-display mt-8 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] max-w-3xl">
              <MaskedLine delay={0.25}>Anthony Nweke</MaskedLine>
              <MaskedLine delay={0.42} className="mt-3 text-2xl sm:text-3xl lg:text-4xl text-slate-400 font-semibold">
                <span>aka <span className="text-emerald-400">"Anthony TheStartupGuide"</span></span>
              </MaskedLine>
            </h1>
            <FadeUp delay={0.65}>
              <p data-testid="hero-subtitle-role" className="mt-6 text-base md:text-lg text-slate-400 leading-relaxed max-w-2xl">
                Computer engineer and 5+ year blockchain operator from Enugu, Nigeria — bridging decentralized trust,
                agricultural compliance, and high-concurrency systems across emerging markets.
              </p>
            </FadeUp>
            <FadeUp delay={0.8} className="mt-10 flex flex-wrap items-center gap-4">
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
            </FadeUp>
            <FadeUp delay={0.92} className="mt-8 flex items-center gap-4">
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
            </FadeUp>
            <FadeUp delay={1.05} className="mt-12 flex flex-wrap gap-2.5 max-w-2xl">
              {TECH.map((t) => (
                <span key={t} className="font-mono2 text-xs text-slate-400 bg-[#12141D] border border-[#1F2433] px-3 py-1.5 rounded-full">
                  {t}
                </span>
              ))}
            </FadeUp>
          </div>
          <PortraitCard />
        </div>
      </div>
    </section>
  );
};
