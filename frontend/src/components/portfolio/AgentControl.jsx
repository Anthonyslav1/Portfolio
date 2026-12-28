import { ArrowUpRight, Github } from "lucide-react";
import { AGENT_CONTROL } from "@/data/content";

export const AgentControl = () => (
  <article id="agent-control" aria-labelledby="agent-control-title" data-testid="project-card-agent-control"
    className="mt-12 scroll-mt-24 border border-[#111210] bg-[#111210] text-[#FAF8F5] grid lg:grid-cols-12 items-center">
    <div className="lg:col-span-5 p-6 sm:p-10 lg:pr-2">
      <div className="flex items-center gap-3 font-mono2 text-[11px] tracking-[0.17em] uppercase text-[#F59776]">
        <span className="w-6 h-px bg-current" /> Windows alpha · v0.1.0
      </div>
      <h3 id="agent-control-title" className="mt-6">
        <img src="/agent-control.svg" alt="Agent Control" width="320" height="80" className="w-72 max-w-full" />
      </h3>
      <p className="mt-5 text-[#DADAD4] leading-relaxed text-base max-w-lg">
        I built Agent Control to keep track of my AI coding agents. Pick a lead, review its plan and decide which edits go ahead.
      </p>
      <p className="mt-5 font-mono2 text-xs text-[#C2C3B9]">Windows desktop · CLI · VS Code viewer</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5">
        <a href={AGENT_CONTROL.release} data-testid="agent-control-download" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-4 bg-[#F59776] hover:bg-[#FEBDA4] text-[#111210] text-sm font-semibold">
          Download the alpha <ArrowUpRight size={16} />
        </a>
        <a href={AGENT_CONTROL.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:underline underline-offset-4">
          <Github size={16} /> Source code
        </a>
      </div>
    </div>
    <figure className="lg:col-span-7 px-5 pb-6 sm:px-10 sm:pb-10 lg:pt-10">
      <a href="/agent-control-demo.jpg" aria-label="Open full-size Agent Control demo screenshot" target="_blank" rel="noopener noreferrer">
        <img src="/agent-control-demo.jpg" alt="Agent Control asks for permission before Codex edits the welcome heading."
          loading="lazy" width="1268" height="666" className="w-full border border-white/20 shadow-xl" />
      </a>
      <figcaption className="mt-3 font-mono2 text-xs text-[#C2C3B9] flex justify-between gap-4">
        <span>Safe demo · Simulated edit request</span><span aria-hidden="true" className="whitespace-nowrap">Fig. 01</span>
      </figcaption>
    </figure>
  </article>
);
