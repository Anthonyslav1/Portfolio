import { motion } from "framer-motion";
import { SPEAKING } from "@/data/content";

export const Speaking = () => {
  return (
    <section id="speaking" data-testid="speaking-ecosystem-section" className="py-20 sm:py-28 lg:py-36 border-b border-neutral-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono2 text-xs uppercase tracking-[0.25em] text-[#D95232]">07 / Ecosystem</span>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05] text-[#111210]">
            In the Rooms Where It Happens
          </h2>
          <p className="mt-4 text-base text-[#52544E] max-w-2xl">
            Active across Nigeria's digital-economy circuit — expos, government sessions and founder programs.
          </p>
        </motion.div>

        <div className="mt-14">
          {SPEAKING.map((s, i) => (
            <motion.div
              key={s.id}
              data-testid={s.id}
              className="border-t border-neutral-900/10 py-9 grid sm:grid-cols-12 gap-4 items-baseline group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <div className="sm:col-span-2">
                <span className="stamp">{s.tag}</span>
              </div>
              <div className="sm:col-span-6">
                <h3 className="font-display text-2xl sm:text-3xl text-[#111210] group-hover:text-[#D95232] transition-colors">
                  {s.event}
                </h3>
                <p className="mt-1 font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#D95232]">{s.role}</p>
              </div>
              <p className="sm:col-span-4 text-sm text-[#52544E] leading-relaxed">{s.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
