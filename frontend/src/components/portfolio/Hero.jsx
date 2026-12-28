import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, Linkedin, ArrowUpRight } from "lucide-react";
import { SOCIALS } from "@/data/content";
import { Portrait } from "@/components/portfolio/Portrait";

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

const TECH = ["AI Agents", "Solidity", "TypeScript", "Python", "Java", "Kotlin", "React", "Smart Contracts", "Agri-Traceability"];

const SOCIAL_LINKS = [
  { id: "social-x", href: SOCIALS.x, label: "X", icon: <XIcon /> },
  { id: "social-github", href: SOCIALS.github, label: "GitHub", icon: <Github size={16} /> },
  { id: "social-linkedin", href: SOCIALS.linkedin, label: "LinkedIn", icon: <Linkedin size={16} /> },
  { id: "social-farcaster", href: SOCIALS.farcaster, label: "Farcaster", icon: <FarcasterIcon /> },
];

const EASE = [0.22, 1, 0.36, 1];

const MaskedLine = ({ children, delay = 0 }) => (
  <span className="block overflow-hidden">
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

const CornerTick = ({ className }) => (
  <span className={`absolute font-mono2 text-sm text-[#83867D] select-none ${className}`}>+</span>
);

const PortraitCard = () => {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 140, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 140, damping: 18 });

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
        <CornerTick className="-top-5 -left-5" />
        <CornerTick className="-top-5 -right-5" />
        <CornerTick className="-bottom-5 -left-5" />
        <CornerTick className="-bottom-5 -right-5" />
        <div className="bg-[#FAF8F5] border border-neutral-900/85 p-3">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#83867D]">Field Portrait</span>
            <span className="font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#D95232]">Nº 001</span>
          </div>
          <motion.div
            className="overflow-hidden"
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1.1, delay: 0.55, ease: EASE }}
          >
            <Portrait
              imgClassName="w-full aspect-[4/5] object-cover object-top"
              fallbackClassName="w-full aspect-[4/5] bg-[#EFECE3] flex items-center justify-center font-display text-7xl text-[#D95232]"
            />
          </motion.div>
          <div className="flex items-center justify-between mt-3 px-1">
            <span className="font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#52544E]">Enugu, NG</span>
            <span className="font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#83867D]">06.52°N / 07.51°E</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const Hero = () => {
  return (
    <section id="top" data-testid="hero-section" className="relative pt-32 pb-20 lg:pt-44 lg:pb-28 border-b border-neutral-900/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <FadeUp delay={0.1}>
              <span data-testid="hero-status-badge" className="stamp">
                <span className="w-1.5 h-1.5 bg-[#D95232] animate-pulse" />
                Dispatch Nº 002 — Enugu, Nigeria
              </span>
            </FadeUp>
            <h1 data-testid="hero-title-name" className="font-display mt-8 text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.95] text-[#111210]">
              <MaskedLine delay={0.25}>Computer Engineer.</MaskedLine>
              <MaskedLine delay={0.4}>Blockchain Architect.</MaskedLine>
              <MaskedLine delay={0.55}>
                <em className="text-[#D95232]">COO at OriginTrace.</em>
              </MaskedLine>
            </h1>
            <FadeUp delay={0.75}>
              <p data-testid="hero-subtitle-role" className="mt-8 text-lg sm:text-xl font-light text-[#52544E] leading-relaxed max-w-xl">
                I build tools for developers and traceability systems for African exporters. My latest project,{" "}
                <a className="text-[#AC381F] font-medium underline underline-offset-4" href="#agent-control">Agent Control</a>, helps developers manage AI coding agents.
              </p>
            </FadeUp>
            <FadeUp delay={0.9} className="mt-10 flex flex-wrap items-center gap-4">
              <a
                data-testid="hero-cta-explore"
                href="#agent-control"
                className="group inline-flex items-center gap-2 px-7 py-4 bg-[#B63D22] text-white font-mono2 text-xs uppercase tracking-[0.2em] hover:bg-[#C24224] transition-colors"
              >
                Explore Agent Control
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                data-testid="hero-cta-journal"
                href="#journal"
                className="group inline-flex items-center gap-2 px-7 py-4 border border-neutral-900/40 text-[#111210] font-mono2 text-xs uppercase tracking-[0.2em] hover:border-neutral-900 hover:bg-neutral-900/5 transition-colors"
              >
                Read Field Journal
              </a>
            </FadeUp>
            <FadeUp delay={1.0} className="mt-10 flex items-center gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.id}
                  data-testid={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  className="w-11 h-11 border border-neutral-900/20 flex items-center justify-center text-[#52544E] hover:text-[#D95232] hover:border-[#D95232] transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </FadeUp>
            <FadeUp delay={1.1} className="mt-12 flex flex-wrap gap-2 max-w-xl">
              {TECH.map((t) => (
                <span key={t} className="font-mono2 text-[10px] uppercase tracking-[0.15em] text-[#52544E] border border-neutral-900/15 px-2.5 py-1.5">
                  {t}
                </span>
              ))}
            </FadeUp>
          </div>
          <div className="lg:col-span-5">
            <PortraitCard />
          </div>
        </div>
      </div>
    </section>
  );
};
