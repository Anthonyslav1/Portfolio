import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { TIMELINE } from "@/data/content";

export const Timeline = () => {
  return (
    <section id="career" data-testid="career-timeline-section" className="py-20 lg:py-28">
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow-badge">Chapter 02 · Career</span>
          <h2 className="font-display mt-6 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            The operating history
          </h2>
          <p className="mt-4 text-base text-slate-400 max-w-2xl">
            From blockchain lead in Nsukka to COO of an export-compliance venture — every role shipped working systems.
          </p>
        </motion.div>
        <div className="mt-14 relative timeline-line pl-10 flex flex-col gap-8">
          {TIMELINE.map((t, i) => (
            <motion.article
              key={t.id}
              data-testid={t.id}
              className="card-surface p-7 relative"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
            >
              <span className={`absolute -left-[38px] top-8 w-6 h-6 rounded-full border-2 flex items-center justify-center ${t.current ? "bg-emerald-500 border-emerald-400" : "bg-[#12141D] border-[#1F2433]"}`}>
                <Briefcase size={12} className={t.current ? "text-[#090A0F]" : "text-slate-500"} />
              </span>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-100">{t.company}</h3>
                  <p className="text-sm text-emerald-400 font-medium mt-1">{t.role}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono2 text-xs text-slate-400">{t.period}</p>
                  <p className="font-mono2 text-xs text-slate-500 mt-1">{t.location}</p>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5">
                {t.points.map((p, j) => (
                  <li key={j} className="text-sm text-slate-400 leading-relaxed flex gap-2.5">
                    <span className="text-emerald-500 mt-0.5">▸</span>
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
