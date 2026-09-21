import { motion } from "framer-motion";
import { CheckCircle2, Globe2, Landmark, ExternalLink } from "lucide-react";
import { ORIGINTRACE_FEATURES } from "@/data/content";

const AGRI_BG = "https://images.unsplash.com/photo-1627920769541-daa658ed6b59?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwzfHxhZ3JpY3VsdHVyZSUyMHRlY2hub2xvZ3klMjBzdXBwbHklMjBjaGFpbiUyMGV4cG9ydCUyMGNvbXBsaWFuY2V8ZW58MHx8fHwxNzg5ODkyMzU5fDA&ixlib=rb-4.1.0&q=85";

export const OriginTrace = () => {
  return (
    <section id="origintrace" data-testid="origintrace-spotlight-section" className="py-20 lg:py-28 bg-[#0E1017] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.07]">
        <img src={AGRI_BG} alt="" className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E1017] via-transparent to-[#0E1017]" />
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow-badge">Chapter 03 · Current Venture</span>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                OriginTrace
              </h2>
              <p className="mt-3 text-base md:text-lg text-slate-400 max-w-2xl leading-relaxed">
                Blockchain-backed agri-traceability and export compliance — so African cocoa, ginger, cashew and avocado
                clear EU, US, UK, China and UAE regulations with verifiable proof of origin.
              </p>
            </div>
            <a
              data-testid="origintrace-website-link"
              href="https://origintrace.trade"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-emerald-500/40 text-emerald-400 text-sm font-semibold hover:bg-emerald-500/10 transition-colors"
            >
              origintrace.trade <ExternalLink size={14} />
            </a>
          </div>
        </motion.div>

        <div className="mt-12 grid lg:grid-cols-3 gap-6 lg:gap-8">
          <motion.div
            data-testid="origintrace-solution-card"
            className="card-surface p-7 lg:col-span-2"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-display text-lg font-semibold text-slate-100">What we're building</h3>
            <p className="mt-2 text-sm text-slate-500">
              The problem: global export rules like EUDR demand verifiable farm-to-port traceability that paper records can't deliver.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-4">
              {ORIGINTRACE_FEATURES.map((f, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                  <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
          <div className="flex flex-col gap-6">
            <motion.div
              data-testid="origintrace-gitex-badge"
              className="card-surface p-7"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <Globe2 size={22} className="text-emerald-400" />
              <h3 className="font-display mt-4 text-lg font-semibold text-slate-100">GITEX AI Nigeria</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Exhibiting at Hall 5, Booth S074 in Lagos — putting African agri-compliance infrastructure on the global AI stage.
              </p>
            </motion.div>
            <motion.div
              data-testid="origintrace-government-engagement-card"
              className="card-surface p-7"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Landmark size={22} className="text-emerald-400" />
              <h3 className="font-display mt-4 text-lg font-semibold text-slate-100">Government engagement</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Strategic sessions with the Ministry of Digital Economy &amp; E-Government and Imo Digital City Limited on digital-trade infrastructure.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
