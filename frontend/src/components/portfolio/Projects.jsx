import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { PROJECTS, SOCIALS } from "@/data/content";

export const Projects = () => {
  return (
    <section id="projects" data-testid="github-projects-section" className="py-20 lg:py-28">
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <span className="eyebrow-badge">Chapter 04 · Open Source</span>
            <h2 className="font-display mt-6 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Selected GitHub work
            </h2>
            <p className="mt-4 text-base text-slate-400 max-w-2xl">
              38 public repositories across Solidity, TypeScript, Python, Java and Kotlin — verifiable, in the open.
            </p>
          </div>
          <a
            data-testid="projects-github-profile-link"
            href={SOCIALS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <Github size={16} /> All 38 repos <ArrowUpRight size={14} />
          </a>
        </motion.div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PROJECTS.map((p, i) => (
            <motion.a
              key={p.id}
              data-testid={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface p-7 flex flex-col group"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono2 text-sm text-emerald-400">{p.name}</span>
                <ArrowUpRight size={18} className="text-slate-600 group-hover:text-emerald-400 transition-colors" />
              </div>
              <p className="mt-4 text-sm text-slate-400 leading-relaxed flex-1">{p.desc}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="font-mono2 text-[11px] text-slate-500 bg-[#0E1017] border border-[#1F2433] px-2.5 py-1 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
