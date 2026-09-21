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
    <span ref={ref} className="font-mono2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-emerald-400">
      {prefix}{display}{suffix}
    </span>
  );
};

export const About = () => {
  return (
    <section id="about" data-testid="about-section" className="py-20 lg:py-28 bg-[#0E1017]">
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow-badge">Chapter 01 · About</span>
          <h2 className="font-display mt-6 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white max-w-2xl">
            Engineer. Consultant. Startup operator.
          </h2>
        </motion.div>
        <div className="mt-12 grid lg:grid-cols-5 gap-6 lg:gap-8">
          <motion.div
            data-testid="about-bio-card"
            className="card-surface p-8 lg:col-span-3"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center gap-5">
              <Portrait
                imgClassName="w-16 h-16 rounded-2xl object-cover border border-emerald-500/30"
                fallbackClassName="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center font-display font-extrabold text-2xl text-emerald-400"
              />
              <div>
                <p className="font-display font-semibold text-lg text-slate-100">Anthony Nweke</p>
                <p className="font-mono2 text-xs text-slate-500">@anthonyslav1 · Enugu, Nigeria</p>
              </div>
            </div>
            <p className="mt-6 text-base text-slate-400 leading-relaxed">
              I'm a computer engineer who has spent the last five years building blockchain systems that real people depend
              on — exchanges handling tens of thousands of concurrent users, community-savings protocols on Celo, on-chain
              voting for universities, and now farm-to-port traceability for African exports at OriginTrace.
            </p>
            <p className="mt-4 text-base text-slate-400 leading-relaxed">
              As <span className="text-slate-200 font-medium">Anthony TheStartupGuide</span>, I share what I learn about
              Web3 architecture, startup execution and the Nigerian tech ecosystem — from Founder Dojo Imo to GITEX AI Nigeria.
            </p>
            <p className="mt-6 font-mono2 text-sm text-emerald-400 border-l-2 border-emerald-500 pl-4">
              "Architecture is trust executed at scale."
            </p>
            <div data-testid="about-manifesto" className="mt-8 pt-6 border-t border-[#1F2433] space-y-4">
              {[
                ["01", "Build systems people can trust."],
                ["02", "Ship in the open."],
                ["03", "Lift the ecosystem as you climb."],
              ].map(([n, line]) => (
                <div key={n} className="flex items-baseline gap-4">
                  <span className="font-mono2 text-xs text-emerald-500">{n}</span>
                  <p className="font-display text-base text-slate-200">{line}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="lg:col-span-2 grid grid-cols-2 gap-6">
            {STATS.map((s, i) => (
              <motion.div
                key={s.id}
                data-testid={s.id}
                className="card-surface p-6 flex flex-col justify-center"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              >
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                <p className="mt-2 text-sm text-slate-400">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
