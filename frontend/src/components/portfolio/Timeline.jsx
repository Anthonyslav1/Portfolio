import { motion } from "framer-motion";
import { TIMELINE } from "@/data/content";

export const Timeline = () => {
  return (
    <section id="career" data-testid="career-timeline-section" className="py-20 sm:py-28 lg:py-36 border-b border-neutral-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono2 text-xs uppercase tracking-[0.25em] text-[#D95232]">02 /</span>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05] text-[#111210]">
            Operating History
          </h2>
          <p className="mt-4 text-base text-[#52544E] max-w-2xl">
            From blockchain lead in Nsukka to COO of an export-compliance venture — every role shipped working systems.
          </p>
        </motion.div>

        <div className="mt-16">
          {TIMELINE.map((t, i) => (
            <motion.article
              key={t.id}
              data-testid={t.id}
              className="border-t border-neutral-900/10 py-10 grid sm:grid-cols-12 gap-6 group"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
            >
              <div className="sm:col-span-3">
                <p className="font-mono2 text-xs uppercase tracking-[0.2em] text-[#83867D]">{t.period}</p>
                <p className="mt-2 font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#83867D]">{t.location}</p>
                {t.current && (
                  <span className="stamp mt-4 !text-[#D95232] !border-[#D95232]/40 !bg-[#D95232]/5">Active</span>
                )}
              </div>
              <div className="sm:col-span-3">
                <h3 className="font-display text-2xl sm:text-3xl text-[#111210] group-hover:text-[#D95232] transition-colors">
                  {t.company}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#52544E]">{t.role}</p>
              </div>
              <ul className="sm:col-span-6 space-y-3">
                {t.points.map((p, j) => (
                  <li key={j} className="text-sm text-[#52544E] leading-relaxed flex gap-3">
                    <span className="font-mono2 text-[#D95232] shrink-0">—</span>
                    {p}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
