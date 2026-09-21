import { motion } from "framer-motion";
import { Globe2, Landmark, ArrowUpRight } from "lucide-react";
import { ORIGINTRACE_FEATURES } from "@/data/content";

const FARM_BG = "https://images.unsplash.com/photo-1755505801186-63eb6ab867de?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHwzfHxhZnJpY2FuJTIwYWdyaWN1bHR1cmFsJTIwbGFuZHNjYXBlJTIwZmllbGQlMjBmYXJtJTIwZXhwb3J0fGVufDB8fHx8MTc5MDAzMjAyNHww&ixlib=rb-4.1.0&q=85";

export const OriginTrace = () => {
  return (
    <section id="origintrace" data-testid="origintrace-spotlight-section" className="relative py-20 sm:py-28 lg:py-36 bg-[#141513] text-[#F5F2EB] border-b border-neutral-900/10 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.08]">
        <img src={FARM_BG} alt="" className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-end justify-between gap-8"
        >
          <div>
            <span className="font-mono2 text-xs uppercase tracking-[0.25em] text-[#E29933]">03 / Current Venture</span>
            <h2 className="font-display mt-3 text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.0]">
              OriginTrace
            </h2>
            <p className="mt-5 text-lg font-light text-[#F5F2EB]/70 max-w-2xl leading-relaxed">
              Blockchain-backed agri-traceability and export compliance — so African cocoa, ginger, cashew and avocado
              clear EU, US, UK, China and UAE regulations with verifiable proof of origin.
            </p>
          </div>
          <a
            data-testid="origintrace-website-link"
            href="https://origintrace.trade"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono2 text-[11px] uppercase tracking-[0.2em] px-6 py-4 border border-[#F5F2EB]/30 hover:border-[#D95232] hover:text-[#D95232] transition-colors"
          >
            origintrace.trade
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        <div className="mt-16 grid lg:grid-cols-12 gap-10">
          <motion.div
            data-testid="origintrace-solution-card"
            className="lg:col-span-7 border border-[#F5F2EB]/15 p-8 sm:p-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="font-mono2 text-[11px] uppercase tracking-[0.25em] text-[#E29933]">The Problem</p>
            <p className="mt-3 text-sm text-[#F5F2EB]/60 leading-relaxed">
              Global export rules like EUDR demand verifiable farm-to-port traceability that paper records can't deliver.
            </p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-5">
              {ORIGINTRACE_FEATURES.map((f, i) => (
                <li key={i} className="flex gap-3 text-sm text-[#F5F2EB]/85 leading-relaxed">
                  <span className="font-mono2 text-[#D95232] shrink-0">0{i + 1}</span>
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.div
              data-testid="origintrace-gitex-badge"
              className="border border-[#F5F2EB]/15 p-8 flex-1"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <Globe2 size={20} className="text-[#E29933]" />
              <h3 className="font-display mt-4 text-2xl">GITEX AI Nigeria</h3>
              <p className="mt-2 text-sm text-[#F5F2EB]/60 leading-relaxed">
                Exhibiting at Hall 5, Booth S074 in Lagos — putting African agri-compliance infrastructure on the global AI stage.
              </p>
            </motion.div>
            <motion.div
              data-testid="origintrace-government-engagement-card"
              className="border border-[#F5F2EB]/15 p-8 flex-1"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Landmark size={20} className="text-[#E29933]" />
              <h3 className="font-display mt-4 text-2xl">Government Engagement</h3>
              <p className="mt-2 text-sm text-[#F5F2EB]/60 leading-relaxed">
                Strategic sessions with the Ministry of Digital Economy &amp; E-Government and Imo Digital City Limited on digital-trade infrastructure.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
