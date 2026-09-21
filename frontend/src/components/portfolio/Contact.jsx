import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Loader2, MapPin, Send } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const INTERESTS = ["Partnership / Business", "Speaking / Events", "Consulting", "Press / Media", "Other"];

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", interest: INTERESTS[0], message: "" });
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Message sent! Anthony will get back to you shortly.");
      setForm({ name: "", email: "", subject: "", interest: INTERESTS[0], message: "" });
    } catch (err) {
      toast.error("Could not send your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    "w-full bg-[#0E1017] border border-[#1F2433] rounded-xl px-4 py-3.5 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60 transition-colors";

  return (
    <section id="contact" data-testid="contact-section" className="py-20 lg:py-28 bg-[#0E1017]">
      <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow-badge">Chapter 08 · Contact</span>
          <h2 className="font-display mt-6 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            Let's build something that ships
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed max-w-md">
            Partnerships, speaking invitations, consulting on blockchain systems, or just a conversation about African
            tech — my inbox is open.
          </p>
          <div className="mt-8 flex items-center gap-3 text-sm text-slate-400">
            <MapPin size={16} className="text-emerald-400" />
            Lagos / Abuja, Nigeria · Global Remote
          </div>
          <div className="mt-3 flex items-center gap-3 text-sm text-slate-400">
            <Send size={16} className="text-emerald-400" />
            Reach me fastest on LinkedIn or X — @anthonyslav1
          </div>
        </motion.div>
        <motion.form
          data-testid="contact-form"
          onSubmit={submit}
          className="card-surface p-7 lg:p-9 flex flex-col gap-5"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <input data-testid="contact-input-name" required minLength={2} placeholder="Your name" value={form.name} onChange={set("name")} className={inputCls} />
            <input data-testid="contact-input-email" required type="email" placeholder="Your email" value={form.email} onChange={set("email")} className={inputCls} />
          </div>
          <input data-testid="contact-input-subject" required minLength={2} placeholder="Subject" value={form.subject} onChange={set("subject")} className={inputCls} />
          <select data-testid="contact-input-interest" value={form.interest} onChange={set("interest")} className={inputCls}>
            {INTERESTS.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
          <textarea
            data-testid="contact-input-message"
            required
            minLength={10}
            rows={5}
            placeholder="Your message..."
            value={form.message}
            onChange={set("message")}
            className={`${inputCls} resize-none`}
          />
          <button
            data-testid="contact-submit-button"
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 text-[#090A0F] font-semibold text-sm hover:bg-emerald-400 disabled:opacity-60 transition-colors"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
            {loading ? "Sending..." : "Send Message"}
          </button>
        </motion.form>
      </div>
    </section>
  );
};
