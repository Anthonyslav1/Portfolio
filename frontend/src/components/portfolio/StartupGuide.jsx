import { motion } from "framer-motion";

const PILLARS = [
  { num: "01", title: "Sovereign Developer Mindset", desc: "Own your stack, your keys and your judgment — tutorials that build engineers, not copy-pasters." },
  { num: "02", title: "Production Web3 Systems", desc: "Smart contracts, backend infrastructure and the unglamorous details of running them in the real world." },
  { num: "03", title: "Building for Emerging Markets", desc: "Constraints as teachers: shipping where power blinks, networks drop and users still expect miracles." },
];

export const StartupGuide = () => {
  return (
    <section id="brand" data-testid="startupguide-brand-section" className="py-20 sm:py-28 lg:py-36 border-b border-neutral-900/10 bg-[#EFECE3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <motion.div
          data-testid="startupguide-creator-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono2 text-xs uppercase tracking-[0.25em] text-[#D95232]">05 / The Educator</span>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05] text-[#111210] max-w-3xl">
            Anthony, <em className="text-[#D95232]">TheStartupGuide</em>
          </h2>
          <p className="mt-5 text-lg font-light text-[#52544E] max-w-2xl leading-relaxed">
            The educator side of the operation — equipping African builders with the Web3 architecture, startup
            execution and game-theory thinking usually locked inside closed teams.
          </p>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-3 gap-px bg-neutral-900/10 border border-neutral-900/10">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.num}
              data-testid={`startupguide-pillar-${i}`}
              className="bg-[#F5F2EB] p-8 hover:bg-[#FAF8F5] transition-colors"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span className="font-mono2 text-xs text-[#E29933]">{p.num}</span>
              <h3 className="font-display mt-4 text-2xl text-[#111210]">{p.title}</h3>
              <p className="mt-3 text-sm text-[#52544E] leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
