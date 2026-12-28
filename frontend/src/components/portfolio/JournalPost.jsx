import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";
import { API, STATIC_SITE } from "@/context/AuthContext";

const MD = {
  p: ({ children }) => <p className="text-base text-[#52544E] leading-relaxed">{children}</p>,
  h2: ({ children }) => <h2 className="font-display text-3xl text-[#111210] mt-12 tracking-tight">{children}</h2>,
  h3: ({ children }) => <h3 className="font-display text-2xl text-[#111210] mt-10 tracking-tight">{children}</h3>,
  a: ({ children, href }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#D95232] underline underline-offset-4 decoration-[#D95232]/40 hover:decoration-[#D95232]">
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="space-y-2 list-none">{children}</ul>,
  ol: ({ children }) => <ol className="space-y-2 list-decimal list-inside text-[#52544E]">{children}</ol>,
  li: ({ children }) => (
    <li className="text-base text-[#52544E] leading-relaxed flex gap-3">
      <span className="font-mono2 text-[#D95232] shrink-0">—</span>
      <span>{children}</span>
    </li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-[#D95232] pl-5 font-display text-xl text-[#111210] italic">{children}</blockquote>
  ),
  pre: ({ children }) => (
    <pre className="bg-[#141513] text-[#F5F2EB] p-6 overflow-x-auto font-mono2 text-sm leading-relaxed border border-neutral-900/20">{children}</pre>
  ),
  code: ({ inline, children }) =>
    inline ? (
      <code className="font-mono2 text-sm text-[#D95232] bg-neutral-900/5 border border-neutral-900/10 px-1.5 py-0.5">{children}</code>
    ) : (
      <code className="font-mono2">{children}</code>
    ),
  hr: () => <hr className="border-neutral-900/10" />,
};

export default function JournalPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMissing(false);
    setPost(null);
    if (STATIC_SITE) {
      axios.get("/journal.json").then(({ data }) => {
        const entry = data.find((item) => item.slug === slug);
        if (entry) setPost(entry);
        else setMissing(true);
      }).catch(() => setMissing(true));
      return;
    }
    axios
      .get(`${API}/journal/${slug}`)
      .then((r) => setPost(r.data))
      .catch(() => setMissing(true));
  }, [slug]);

  return (
    <div className="min-h-screen bg-[#F5F2EB]">
      <header className="border-b border-neutral-900/10 bg-[#F5F2EB]/85 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link to="/" data-testid="journal-post-brand" className="font-display text-2xl text-[#111210]">
            Anthony Nweke<span className="text-[#D95232]">.</span>
          </Link>
          <Link to="/#journal" data-testid="journal-post-back-link" className="inline-flex items-center gap-2 font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#52544E] hover:text-[#D95232] transition-colors">
            <ArrowLeft size={14} /> All Dispatches
          </Link>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        {missing && (
          <p data-testid="journal-post-not-found" className="text-[#52544E]">This dispatch doesn't exist or isn't published yet.</p>
        )}
        {!post && !missing && <p className="font-mono2 text-xs uppercase tracking-[0.2em] text-[#83867D]">Loading...</p>}
        {post && (
          <article data-testid="journal-post-article">
            <span className="font-mono2 text-xs uppercase tracking-[0.25em] text-[#D95232]">
              {post.created_at ? new Date(post.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : post.category}
            </span>
            <h1 className="font-display mt-4 text-4xl sm:text-5xl tracking-tight text-[#111210] leading-[1.05]">
              {post.title}
            </h1>
            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="font-mono2 text-[10px] uppercase tracking-[0.15em] text-[#83867D] border border-neutral-900/15 px-2.5 py-1">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-12 space-y-7 border-t border-neutral-900/10 pt-12">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={MD}>
                {post.content}
              </ReactMarkdown>
            </div>
            <p className="mt-14 font-mono2 text-[11px] uppercase tracking-[0.25em] text-[#83867D] border-t border-neutral-900/10 pt-6">
              Filed by Anthony Nweke — The Startup Guide
            </p>
          </article>
        )}
      </main>
    </div>
  );
}
