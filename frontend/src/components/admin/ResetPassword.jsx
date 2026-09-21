import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Loader2, KeyRound } from "lucide-react";
import { API, formatApiErrorDetail } from "@/context/AuthContext";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const token = params.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/auth/reset-password`, { token, password });
      navigate("/admin/login");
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
      <form data-testid="reset-password-form" onSubmit={submit} className="admin-card p-8 w-full max-w-md">
        <Link to="/" className="font-display font-bold text-lg text-white">
          ANTHONY NWEKE<span className="text-emerald-400">.</span>
        </Link>
        <div className="mt-8 flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <KeyRound size={18} />
          </span>
          <h1 className="font-display text-xl font-semibold text-slate-100">Choose a new password</h1>
        </div>
        <div className="mt-6 flex flex-col gap-4">
          {!token && (
            <p data-testid="reset-password-no-token" className="text-sm text-red-400">
              This reset link is missing its token. Request a new one from the sign-in page.
            </p>
          )}
          <input data-testid="reset-password-new-input" type="password" required minLength={8} placeholder="New password (min 8 chars)" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
          <input data-testid="reset-password-confirm-input" type="password" required minLength={8} placeholder="Confirm new password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={inputCls} />
          {error && <p data-testid="reset-password-error" className="text-sm text-red-400">{error}</p>}
          <button
            data-testid="reset-password-submit-button"
            type="submit"
            disabled={loading || !token}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 text-[#090A0F] font-semibold text-sm hover:bg-emerald-400 disabled:opacity-60 transition-colors"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {loading ? "Updating..." : "Update Password"}
          </button>
          <Link to="/admin/login" className="text-sm text-slate-500 hover:text-slate-300 text-center">
            Back to sign in
          </Link>
        </div>
      </form>
    </div>
  );
}
