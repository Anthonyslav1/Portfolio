import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Loader2, MailQuestion } from "lucide-react";
import { API, formatApiErrorDetail } from "@/context/AuthContext";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await axios.post(`${API}/auth/forgot-password`, { email });
      setSent(true);
    } catch (err) {
      setError(formatApiErrorDetail(err.response?.data?.detail));
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    "w-full bg-[#0E1017] border border-[#1F2433] rounded-xl px-4 py-3.5 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60 transition-colors";

  return (
    <div className="min-h-screen bg-[#090A0F] grid-texture flex items-center justify-center px-4">
      <form data-testid="forgot-password-form" onSubmit={submit} className="admin-card p-8 w-full max-w-md">
        <Link to="/" className="font-display font-bold text-lg text-white">
          ANTHONY NWEKE<span className="text-emerald-400">.</span>
        </Link>
        <div className="mt-8 flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <MailQuestion size={18} />
          </span>
          <h1 className="font-display text-xl font-semibold text-slate-100">Reset password</h1>
        </div>
        {sent ? (
          <div className="mt-6">
            <p data-testid="forgot-password-success" className="text-sm text-slate-300 leading-relaxed">
              If that email is registered, a reset link is on its way to your inbox. It expires in 1 hour.
            </p>
            <Link to="/admin/login" data-testid="forgot-password-back-login" className="mt-6 inline-block text-sm text-emerald-400 hover:text-emerald-300">
              Back to sign in
            </Link>
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-4">
            <p className="text-sm text-slate-400">Enter your admin email and we'll send you a reset link.</p>
            <input data-testid="forgot-password-email-input" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
            {error && <p data-testid="forgot-password-error" className="text-sm text-red-400">{error}</p>}
            <button
              data-testid="forgot-password-submit-button"
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 text-[#090A0F] font-semibold text-sm hover:bg-emerald-400 disabled:opacity-60 transition-colors"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
            <Link to="/admin/login" className="text-sm text-slate-500 hover:text-slate-300 text-center">
              Back to sign in
            </Link>
          </div>
        )}
      </form>
    </div>
  );
}
