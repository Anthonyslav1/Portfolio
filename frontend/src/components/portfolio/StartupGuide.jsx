import { motion } from "framer-motion";
import { BookOpen, Compass, GraduationCap, Code2 } from "lucide-react";

const PILLARS = [
  { icon: <Code2 size={20} />, title: "Tech Tutorials", desc: "Hands-on Web3 builds, from smart contracts to full-stack dApps." },
  { icon: <Compass size={20} />, title: "Operator Insights", desc: "What it actually takes to run engineering and operations at startups." },
  { icon: <GraduationCap size={20} />, title: "Web3 Masterclasses", desc: "Deep dives on architecture, tokenomics and protocol design." },
  { icon: <BookOpen size={20} />, title: "Code Walkthroughs", desc: "Reading real production code, explained line by line." },
];

export const StartupGuide = () => {
  return (
    <section id="brand" data-testid="startupguide-brand-section" className="py-20 lg:py-28 bg-[#0E1017]">
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div
          data-testid="startupguide-creator-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow-badge">Chapter 05 · Creator Brand</span>
          <h2 className="font-display mt-6 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white max-w-2xl">
            Anthony <span className="text-emerald-400">TheStartupGuide</span>
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-400 max-w-2xl leading-relaxed">
            The educator side of the operation — on a mission to equip African builders with the Web3 architecture,
            startup execution and game-theory thinking usually locked inside closed teams.
          </p>
        </motion.div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              data-testid={`startupguide-pillar-${i}`}
              className="card-surface p-6"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <span className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                {p.icon}
              </span>
              <h3 className="font-display mt-5 text-base font-semibold text-slate-100">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
