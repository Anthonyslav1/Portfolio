import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { PenLine, ArrowUpRight } from "lucide-react";
import { API } from "@/context/AuthContext";

export const JournalSection = () => {
  const [posts, setPosts] = useState(null);

  useEffect(() => {
    axios.get(`${API}/journal`).then((r) => setPosts(r.data)).catch(() => setPosts([]));
  }, []);

  return (
    <section id="journal" data-testid="journal-section" className="py-20 lg:py-28">
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow-badge">Chapter 06 · Journal</span>
          <h2 className="font-display mt-6 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            The Startup Guide Journal
          </h2>
          <p className="mt-4 text-base text-slate-400 max-w-2xl">
            Long-form notes on Web3 architecture, startup execution and building in Nigeria.
          </p>
        </motion.div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {posts === null && <p className="text-sm text-slate-500 font-mono2">Loading essays...</p>}
          {posts !== null && posts.length === 0 && (
            <div data-testid="journal-empty-state" className="card-surface p-7 md:col-span-2 lg:col-span-3">
              <PenLine size={20} className="text-emerald-400" />
              <p className="mt-4 text-sm text-slate-400">First essays are being written — check back soon.</p>
            </div>
          )}
          {posts?.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <Link data-testid={`journal-card-${p.slug}`} to={`/journal/${p.slug}`} className="card-surface p-7 flex flex-col h-full group">
                <span className="font-mono2 text-[11px] text-slate-500">
                  {new Date(p.created_at).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                </span>
                <h3 className="font-display mt-3 text-lg font-semibold text-slate-100 group-hover:text-emerald-400 transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed flex-1">{p.excerpt}</p>
                <div className="mt-5 flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="font-mono2 text-[11px] text-slate-500 bg-[#0E1017] border border-[#1F2433] px-2.5 py-1 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight size={16} className="text-slate-600 group-hover:text-emerald-400 transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
