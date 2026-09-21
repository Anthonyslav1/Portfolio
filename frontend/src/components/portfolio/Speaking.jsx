import { motion } from "framer-motion";
import { Mic2 } from "lucide-react";
import { SPEAKING } from "@/data/content";

const STAGE_BG = "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTJ8MHwxfHNlYXJjaHwzfHx0ZWNoJTIwY29uZmVyZW5jZSUyMHNwZWFraW5nJTIwcGFuZWwlMjBldmVudCUyMHByZXNlbnRlcnxlbnwwfHx8fDE3ODk4OTIzNjh8MA&ixlib=rb-4.1.0&q=85";

export const Speaking = () => {
  return (
    <section id="speaking" data-testid="speaking-ecosystem-section" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06]">
        <img src={STAGE_BG} alt="" className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow-badge">Chapter 07 · Speaking &amp; Ecosystem</span>
          <h2 className="font-display mt-6 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            In the rooms where it happens
          </h2>
          <p className="mt-4 text-base text-slate-400 max-w-2xl">
            Active across Nigeria's digital-economy circuit — expos, government sessions and founder programs.
          </p>
        </motion.div>
        <div className="mt-12 grid md:grid-cols-3 gap-6 lg:gap-8">
          {SPEAKING.map((s, i) => (
            <motion.div
              key={s.id}
              data-testid={s.id}
              className="card-surface p-7"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div className="flex items-center justify-between">
                <Mic2 size={20} className="text-emerald-400" />
                <span className="font-mono2 text-[11px] uppercase tracking-widest text-slate-500 border border-[#1F2433] px-2.5 py-1 rounded-full">
                  {s.tag}
                </span>
              </div>
              <h3 className="font-display mt-5 text-lg font-semibold text-slate-100">{s.event}</h3>
              <p className="mt-1 font-mono2 text-xs text-emerald-400">{s.role}</p>
              <p className="mt-4 text-sm text-slate-400 leading-relaxed">{s.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
