import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { API, formatApiErrorDetail } from "@/context/AuthContext";
import { inputCls } from "@/components/admin/AdminLogin";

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

  return (
    <div className="min-h-screen bg-[#F5F2EB] flex items-center justify-center px-4">
      <form data-testid="forgot-password-form" onSubmit={submit} className="card-surface p-8 sm:p-10 w-full max-w-md">
        <Link to="/" className="font-display text-2xl text-[#111210]">
          Anthony Nweke<span className="text-[#D95232]">.</span>
        </Link>
        <div className="mt-8">
          <p className="font-mono2 text-[11px] uppercase tracking-[0.25em] text-[#D95232]">Recovery</p>
          <h1 className="font-display mt-2 text-3xl text-[#111210]">Reset password</h1>
        </div>
        {sent ? (
          <div className="mt-8">
            <p data-testid="forgot-password-success" className="text-sm text-[#52544E] leading-relaxed">
              If that email is registered, a reset link is on its way to your inbox. It expires in 1 hour.
            </p>
            <Link to="/admin/login" data-testid="forgot-password-back-login" className="mt-6 inline-block font-mono2 text-[11px] uppercase tracking-[0.15em] text-[#D95232] hover:text-[#C24224]">
              Back to sign in
            </Link>
          </div>
        ) : (
          <div className="mt-8 flex flex-col gap-4">
            <p className="text-sm text-[#52544E]">Enter your admin email and we'll send you a reset link.</p>
            <input data-testid="forgot-password-email-input" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
            {error && <p data-testid="forgot-password-error" className="text-sm text-[#D95232]">{error}</p>}
            <button
              data-testid="forgot-password-submit-button"
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#D95232] text-white font-mono2 text-xs uppercase tracking-[0.2em] hover:bg-[#C24224] disabled:opacity-60 transition-colors"
            >
              {loading && <Loader2 size={15} className="animate-spin" />}
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
            <Link to="/admin/login" className="font-mono2 text-[11px] uppercase tracking-[0.15em] text-[#83867D] hover:text-[#111210] text-center">
              Back to sign in
            </Link>
          </div>
        )}
      </form>
    </div>
  );
}
