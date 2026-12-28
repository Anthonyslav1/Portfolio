import { useState } from "react";
import { ArrowUpRight, GitFork, Search } from "lucide-react";
import { PROJECTS, SOCIALS } from "@/data/content";

const descriptions = {
  agent_ctrl: "A local workspace for managing AI coding agents and reviewing their work.",
  "whatsapp-tracker": "Ravdesk tracks WhatsApp usage on an Android device.",
  Portfolio: "The React site and field journal you’re reading.",
  HireWhirl: "AI tools for organizing and automating job applications.",
  "Health-Driver": "Emergency dispatch software that briefs hospitals before an ambulance arrives.",
  "whatsapp-meme-bot": "A Node.js bot that shares images and videos from X on WhatsApp.",
  "student-voting-system-using-ethereum-blockchain": "Student elections on Ethereum.",
  "Flutter-test": "A Flutter web project for GitHub Codespaces.",
  NFT: "A Next.js experiment in gasless token minting with account abstraction.",
  "Slav-token": "The original Slavero token contract.",
  "Slavero-2.0": "A token contract that redistributes a share of transactions to holders.",
  "pool-ga": "A pool game built in JavaScript.",
};

function makeEntry(repo) {
  const url = SOCIALS.github + "/" + repo.name;
  const project = PROJECTS.find(item => item.url === url);
  const desc = Object.hasOwn(descriptions, repo.name) ? descriptions[repo.name] : project?.desc || repo.description;
  const keywords = [repo.name, repo.language, desc, ...(project?.tags || [])].join(" ").toLowerCase().replace(/[-_]+/g, " ");
  return { ...repo, url, desc, keywords, testId: project?.id };
}

const initialCount = 8;

export function RepositoryIndex({ repositories }) {
  const entries = repositories.data.map(makeEntry);
  const languages = [...new Set(entries.map(repo => repo.language).filter(Boolean))].sort();
  const [query, setQuery] = useState("");
  const [selectedLanguage, setLanguage] = useState("");
  const language = languages.includes(selectedLanguage) ? selectedLanguage : "";
  const [kind, setKind] = useState("");
  const [expanded, setExpanded] = useState(false);
  const needle = query.trim().toLowerCase().replace(/[-_]+/g, " ");
  const matches = entries.filter(repo =>
    repo.keywords.includes(needle) &&
    (!language || repo.language === language) &&
    (!kind || repo.fork === (kind === "forks"))
  );
  const filtered = Boolean(needle || language || kind);
  const visible = expanded || filtered ? matches : matches.slice(0, initialCount);
  const reset = () => { setQuery(""); setLanguage(""); setKind(""); setExpanded(false); };
  const inputStyle = "border border-neutral-900/25 text-sm bg-transparent py-3 px-4 min-w-0 w-full focus:outline-[#AC381F]";
  return (
    <div id="repositories" className="mt-16 scroll-mt-24">
      <div className="flex items-baseline justify-between gap-3 flex-wrap">
        <h3 className="font-display text-4xl">Public repositories</h3>
        <p role="status" className="text-xs font-mono2 uppercase tracking-wider text-[#52544E]">
          {visible.length} of {entries.length} shown
        </p>
      </div>
      <p className="mt-2 text-sm text-[#52544E]" data-testid="repository-sync">
        {repositories.isError ? (
          <>Showing the last available list. <a className="underline" href={SOCIALS.github + "?tab=repositories"}>Check GitHub</a></>
        ) : repositories.dataUpdatedAt ? "Synced from GitHub · Newest first" : "Checking GitHub…"}
      </p>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
        <label className="relative col-span-2">
          <Search className="absolute left-4 top-3.5 text-[#52544E]" size={17} aria-hidden />
          <input className={inputStyle + " pl-11"} type="search" value={query}
            placeholder="Search repositories" aria-label="Search repositories"
            onChange={e => setQuery(e.target.value)} />
        </label>
        <select className={inputStyle} aria-label="Language" value={language} onChange={e => setLanguage(e.target.value)}>
          <option value="">All languages</option>
          {languages.map(lang => <option key={lang}>{lang}</option>)}
        </select>
        <select className={inputStyle} aria-label="Repository type" value={kind} onChange={e => setKind(e.target.value)}>
          <option value="">All types</option>
          <option value="originals">Originals</option>
          <option value="forks">Forks</option>
        </select>
      </div>
      <ul className="mt-7 grid md:grid-cols-2 gap-x-10">
        {visible.map(repo => (
          <li key={repo.name} className="min-w-0 border-t border-neutral-900/20">
            <a href={repo.url} data-testid={repo.testId} target="_blank" rel="noopener noreferrer"
              className="flex items-start gap-4 justify-between group py-6 h-full">
              <div className="min-w-0">
                <div className="flex flex-wrap gap-3 items-center font-mono2 text-[11px] uppercase tracking-wider text-[#52544E]">
                  {repo.language && <span>{repo.language}</span>}
                  {repo.fork && <span className="flex items-center gap-1"><GitFork size={13} /> Fork</span>}
                  {repo.archived && <span>Archived</span>}
                </div>
                <p className="mt-1 text-lg font-medium [overflow-wrap:anywhere] group-hover:text-[#AC381F]">{repo.name}</p>
                {repo.desc && <p className="mt-2 text-sm text-[#52544E] leading-relaxed [overflow-wrap:anywhere]">{repo.desc}</p>}
              </div>
              <ArrowUpRight size={19} className="shrink-0 mt-1 group-hover:text-[#AC381F]" />
            </a>
          </li>
        ))}
      </ul>
      {filtered ? (
        <div className="mt-5">
          {!matches.length && <p className="mb-3">No repositories match those filters.</p>}
          <button onClick={reset} className="text-sm text-[#AC381F] underline underline-offset-4">Clear filters</button>
        </div>
      ) : entries.length > initialCount && (
        <button aria-expanded={expanded} className="border border-neutral-900/40 mt-5 w-full py-4 text-sm hover:bg-[#111210] hover:text-white transition-colors"
          onClick={() => {
            if (expanded) document.getElementById("repositories").scrollIntoView();
            setExpanded(!expanded);
          }}>
          {expanded ? "Show fewer repositories" : "Show all " + entries.length + " repositories"}
        </button>
      )}
    </div>
  );
}
