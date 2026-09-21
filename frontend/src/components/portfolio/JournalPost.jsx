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
    <div className="min-h-screen bg-[#090A0F]">
      <header className="border-b border-white/10 backdrop-blur-xl bg-[#090A0F]/80">
        <div className="px-4 sm:px-6 lg:px-12 max-w-3xl mx-auto h-20 flex items-center justify-between">
          <Link to="/" data-testid="journal-post-brand" className="font-display font-bold text-lg text-white">
            ANTHONY NWEKE<span className="text-emerald-400">.</span>
          </Link>
          <Link to="/" data-testid="journal-post-back-link" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-colors">
            <ArrowLeft size={16} /> Back
          </Link>
        </div>
      </header>
      <main className="px-4 sm:px-6 max-w-3xl mx-auto py-16">
        {missing && (
          <p data-testid="journal-post-not-found" className="text-slate-400">This essay doesn't exist or isn't published yet.</p>
        )}
        {!post && !missing && <p className="font-mono2 text-sm text-slate-500">Loading...</p>}
        {post && (
          <article data-testid="journal-post-article">
            <span className="font-mono2 text-xs text-emerald-400">
              {new Date(post.created_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </span>
            <h1 className="font-display mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {post.title}
            </h1>
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="font-mono2 text-[11px] text-slate-400 bg-[#12141D] border border-[#1F2433] px-2.5 py-1 rounded-full">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-10 space-y-6">
              {post.content.split(/\n{2,}/).map((para, i) => (
                <p key={i} className="text-base text-slate-300 leading-relaxed">{para}</p>
              ))}
            </div>
          </article>
        )}
      </main>
    </div>
  );
}
