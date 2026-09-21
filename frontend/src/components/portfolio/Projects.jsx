import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { PROJECTS, SOCIALS } from "@/data/content";

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-7", "lg:col-span-5"];

export const Projects = () => {
  return (
    <section id="projects" data-testid="github-projects-section" className="py-20 sm:py-28 lg:py-36 border-b border-neutral-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono2 text-xs uppercase tracking-[0.25em] text-[#D95232]">04 / Open Source</span>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05] text-[#111210]">
              Selected GitHub Work
            </h2>
            <p className="mt-4 text-base text-[#52544E] max-w-2xl">
              38 public repositories across Solidity, TypeScript, Python, Java and Kotlin — verifiable, in the open.
            </p>
          </div>
          <a
            data-testid="projects-github-profile-link"
            href={SOCIALS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#111210] hover:text-[#D95232] transition-colors"
          >
            <Github size={15} /> All 38 repos
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        <div className="mt-14 grid lg:grid-cols-12 gap-5">
          {PROJECTS.map((p, i) => (
            <motion.a
              key={p.id}
              data-testid={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`card-surface project-card p-8 flex flex-col group ${SPANS[i % SPANS.length]}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono2 text-sm text-[#111210]">{p.name}</span>
                <ArrowUpRight size={18} className="text-[#83867D] group-hover:text-[#D95232] transition-colors" />
              </div>
              <p className="mt-4 text-sm text-[#52544E] leading-relaxed flex-1">{p.desc}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="font-mono2 text-[10px] uppercase tracking-[0.15em] text-[#83867D] border border-neutral-900/15 px-2.5 py-1">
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
