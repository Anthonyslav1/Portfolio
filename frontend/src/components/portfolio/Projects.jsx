import { AgentControl } from "./AgentControl";
import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { RepositoryIndex } from "./RepositoryIndex";
import { SOCIALS } from "@/data/content";


export const Projects = ({ repositories }) => {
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
            <span className="font-mono2 text-xs uppercase tracking-[0.25em] text-[#D95232]">04 / Projects</span>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05] text-[#111210]">
              Projects
            </h2>
            <p className="mt-4 text-base text-[#52544E] max-w-2xl">
              Developer tools, blockchain systems and experiments from my GitHub.
            </p>
          </div>
          <a
            data-testid="projects-github-profile-link"
            href={SOCIALS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#111210] hover:text-[#D95232] transition-colors"
          >
            <Github size={15} /> All repositories
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        <AgentControl />

        <RepositoryIndex repositories={repositories} />
      </div>
    </section>
  );
};
