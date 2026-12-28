import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { PenLine, ArrowUpRight } from "lucide-react";
import { API, STATIC_SITE } from "@/context/AuthContext";

const readTime = (content) => Math.max(1, Math.round((content || "").split(/\s+/).length / 200));

export const JournalSection = () => {
  const [posts, setPosts] = useState(null);

  const [failed, setFailed] = useState(false);
  useEffect(() => {
    axios.get(STATIC_SITE ? "/journal.json" : `${API}/journal`).then(({ data }) => {
      if (!Array.isArray(data)) throw Error("Invalid journal");
      setPosts(data);
    }).catch(() => setFailed(true));
  }, []);

  return (
    <section id="journal" data-testid="journal-section" className="py-20 sm:py-28 lg:py-36 border-b border-neutral-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono2 text-xs uppercase tracking-[0.25em] text-[#D95232]">06 / Field Journal</span>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05] text-[#111210]">
            The Startup Guide Journal
          </h2>
          <p className="mt-4 text-base text-[#52544E] max-w-2xl">
            Long-form notes on Web3 architecture, startup execution and building in Nigeria.
          </p>
        </motion.div>

        <div className="mt-14">
          {failed && <p role="alert">The journal is temporarily unavailable. Please try again later.</p>}
          {!failed && posts === null && <p className="font-mono2 text-xs uppercase tracking-[0.2em] text-[#83867D]">Loading dispatches...</p>}
          {posts !== null && posts.length === 0 && (
            <div data-testid="journal-empty-state" className="border-t border-neutral-900/10 py-10 flex items-center gap-4">
              <PenLine size={18} className="text-[#D95232]" />
              <p className="text-sm text-[#52544E]">First essays are being written — check back soon.</p>
            </div>
          )}
          {posts?.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Link
                data-testid={`journal-card-${p.slug}`}
                to={`/journal/${p.slug}`}
                className="journal-card group border-t border-neutral-900/10 py-9 grid sm:grid-cols-12 gap-4 items-baseline"
              >
                <div className="sm:col-span-3">
                  <p className="font-mono2 text-xs uppercase tracking-[0.2em] text-[#83867D]">
                    {p.created_at ? new Date(p.created_at).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : p.category}
                  </p>
                  <p className="mt-1 font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#83867D]">
                    {readTime(p.content)} min read
                  </p>
                </div>
                <div className="sm:col-span-8">
                  <h3 className="font-display text-2xl sm:text-3xl text-[#111210] group-hover:text-[#D95232] transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#52544E] leading-relaxed max-w-2xl">{p.excerpt}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="font-mono2 text-[10px] uppercase tracking-[0.15em] text-[#83867D] border border-neutral-900/15 px-2 py-0.5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="sm:col-span-1 sm:justify-self-end">
                  <ArrowUpRight size={20} className="text-[#83867D] group-hover:text-[#D95232] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
