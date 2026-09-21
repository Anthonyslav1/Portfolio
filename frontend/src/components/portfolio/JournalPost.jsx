import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { ArrowLeft } from "lucide-react";
import { API } from "@/context/AuthContext";

export default function JournalPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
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
          <Link to="/" data-testid="journal-post-back-link" className="inline-flex items-center gap-2 font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#52544E] hover:text-[#D95232] transition-colors">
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
              {new Date(post.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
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
              {post.content.split(/\n{2,}/).map((para, i) => (
                <p key={i} className={`leading-relaxed ${i === 0 ? "font-display text-xl sm:text-2xl text-[#111210] leading-snug" : "text-base text-[#52544E]"}`}>
                  {para}
                </p>
              ))}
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
