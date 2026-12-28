import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { STATS } from "@/data/content";
import { Portrait } from "@/components/portfolio/Portrait";

const Counter = ({ value, prefix = "", suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-5xl sm:text-6xl text-[#111210]">
      {prefix}{display}{suffix}
    </span>
  );
};

const MANIFESTO = [
  ["01", "Build systems people can trust."],
  ["02", "Ship in the open."],
  ["03", "Lift the ecosystem as you climb."],
];

export const About = ({ repositoryCount }) => {
  return (
    <section id="about" data-testid="about-section" className="py-20 sm:py-28 lg:py-36 border-b border-neutral-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <span className="font-mono2 text-xs uppercase tracking-[0.25em] text-[#D95232]">01 /</span>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05] text-[#111210]">
              Manifesto
            </h2>
            <p className="mt-4 font-mono2 text-[11px] uppercase tracking-[0.25em] text-[#83867D]">
              The operator behind the dispatches
            </p>
          </div>
        </div>
        <div className="lg:col-span-8">
          <motion.div
            data-testid="about-bio-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-display text-2xl sm:text-3xl leading-snug text-[#111210]">
              Technology is only as powerful as the friction it removes.
            </p>
            <p className="mt-6 text-base text-[#52544E] leading-relaxed">
              I'm a computer engineer who has spent the last five years building blockchain systems that real people
              depend on — exchanges handling tens of thousands of concurrent users, community-savings protocols on Celo,
              on-chain voting for universities, and now farm-to-port traceability for African exports at OriginTrace.
            </p>
            <p className="mt-4 text-base text-[#52544E] leading-relaxed">
              As <span className="text-[#111210] font-medium">Anthony TheStartupGuide</span>, I share what I learn about
              Web3 architecture, startup execution and the Nigerian tech ecosystem — from Founder Dojo Imo to GITEX AI Nigeria.
            </p>
            <div className="mt-8 flex items-center gap-4 border-t border-neutral-900/10 pt-6">
              <Portrait
                imgClassName="w-14 h-14 object-cover object-top border border-neutral-900/25"
                fallbackClassName="w-14 h-14 bg-[#EFECE3] border border-neutral-900/25 flex items-center justify-center font-display text-xl text-[#D95232]"
              />
              <div>
                <p className="font-display text-lg text-[#111210]">Anthony Nweke</p>
                <p className="font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#83867D]">@anthonyslav1 · Enugu, Nigeria</p>
              </div>
            </div>
          </motion.div>

          <div className="mt-14 grid grid-cols-2 border-t border-l border-neutral-900/10">
            {STATS.map((s, i) => (
              <motion.div
                key={s.id}
                data-testid={s.id}
                className="border-b border-r border-neutral-900/10 p-6 sm:p-8"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Counter value={s.id === "stat-repos" ? repositoryCount : s.value} prefix={s.prefix} suffix={s.suffix} />
                <p className="mt-2 font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#83867D]">{s.label}</p>
              </motion.div>
            ))}
          </div>

          <div data-testid="about-manifesto" className="mt-14 space-y-5">
            {MANIFESTO.map(([n, line], i) => (
              <motion.div
                key={n}
                className="flex items-baseline gap-5 border-b border-neutral-900/10 pb-5"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <span className="font-mono2 text-xs text-[#E29933]">{n}</span>
                <p className="font-display text-xl sm:text-2xl text-[#111210]">{line}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
