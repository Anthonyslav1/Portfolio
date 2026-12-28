import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { SOCIALS } from "@/data/content";
import { API, STATIC_SITE, PORTFOLIO_API } from "@/context/AuthContext";

const INTERESTS = ["Partnership / Business", "Speaking / Events", "Consulting", "Press / Media", "Other"];

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", interest: INTERESTS[0], message: "" });
  const [loading, setLoading] = useState(false);

  const [notice, setNotice] = useState("");
  const set = (k) => (e) => { setNotice(""); setForm({ ...form, [k]: e.target.value }); };

  const submit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setNotice("");
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/contact`, form);
      if (PORTFOLIO_API && !data?.id) throw Error("No receipt");
      setNotice("Thanks! Your message is in Anthony’s inbox.");
      setForm({ name: "", email: "", subject: "", interest: INTERESTS[0], message: "" });
    } catch (err) {
      const detail = err.response?.data?.detail;
      toast.error(typeof detail === "string" ? detail : "Could not send your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    "w-full bg-[#FAF8F5] border border-neutral-900/15 px-4 py-3.5 text-sm text-[#111210] placeholder:text-[#83867D] focus:outline-none focus:border-[#D95232] transition-colors";

  return (
    <section id="contact" data-testid="contact-section" className="py-20 sm:py-28 lg:py-36 border-b border-neutral-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono2 text-xs uppercase tracking-[0.25em] text-[#D95232]">08 / Contact</span>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.05] text-[#111210]">
            Let's build something that ships
          </h2>
          <p className="mt-5 text-base text-[#52544E] leading-relaxed max-w-md">
            For partnerships, speaking invitations or feedback on Agent Control, {STATIC_SITE ? "reach me on LinkedIn or X." : "send me a message here."}
          </p>
          <div className="mt-10 space-y-3">
            <p className="font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#83867D]">Base — Lagos / Abuja, Nigeria · Global Remote</p>
            <p className="font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#83867D]"><a href={SOCIALS.linkedin} className="underline">LinkedIn</a> · <a href={SOCIALS.x} className="underline">X @anthonyslav1</a></p>
          </div>
        </motion.div>

        {STATIC_SITE ? (
          <div className="lg:col-span-7 self-center border-t border-neutral-900/20">
            {[["LinkedIn", SOCIALS.linkedin], ["X", SOCIALS.x]].map(([name, href]) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer"
                className="flex justify-between gap-3 items-center py-6 border-b border-neutral-900/20 text-[#111210] hover:text-[#AC381F]">
                <span className="font-display text-3xl">{name}</span>
                <span className="font-mono2 text-sm">@anthonyslav1 ↗</span>
              </a>
            ))}
          </div>
        ) : (
        <motion.form
          data-testid="contact-form"
          onSubmit={submit}
          className="lg:col-span-7 border border-neutral-900/15 bg-[#FAF8F5] p-8 sm:p-10 flex flex-col gap-5"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="font-mono2 text-[11px] uppercase tracking-[0.25em] text-[#83867D]">New message</p>
          {PORTFOLIO_API && <input hidden tabIndex={-1} autoComplete="off" name="website" value={form.website || ""} onChange={set("website")} />}
          <div className="grid sm:grid-cols-2 gap-5">
            <input aria-label="Your name" autoComplete="name" maxLength={100} data-testid="contact-input-name" required minLength={2} placeholder="Your name" value={form.name} onChange={set("name")} className={inputCls} />
            <input aria-label="Your email" autoComplete="email" maxLength={254} data-testid="contact-input-email" required type="email" placeholder="Your email" value={form.email} onChange={set("email")} className={inputCls} />
          </div>
          <input aria-label="Subject" maxLength={180} data-testid="contact-input-subject" required minLength={2} placeholder="Subject" value={form.subject} onChange={set("subject")} className={inputCls} />
          <select aria-label="Interest" data-testid="contact-input-interest" value={form.interest} onChange={set("interest")} className={inputCls}>
            {INTERESTS.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
          <textarea
            aria-label="Your message" maxLength={5000} data-testid="contact-input-message"
            required
            minLength={10}
            rows={5}
            placeholder="Your message..."
            value={form.message}
            onChange={set("message")}
            className={`${inputCls} resize-none`}
          />
          <button
            data-testid="contact-submit-btn"
            type="submit"
            disabled={loading}
            className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#D95232] text-white font-mono2 text-xs uppercase tracking-[0.2em] hover:bg-[#C24224] disabled:opacity-60 transition-colors"
          >
            {loading ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
            {loading ? "Sending..." : "Send message"}
          </button>
          {notice && <p role="status" className="text-sm text-[#1E3B2B]">{notice}</p>}
        </motion.form>
        )}
      </div>
    </section>
  );
};
