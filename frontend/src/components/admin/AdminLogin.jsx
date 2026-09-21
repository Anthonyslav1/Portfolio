import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Loader2, Lock } from "lucide-react";
import { API, useAuth, formatApiErrorDetail } from "@/context/AuthContext";

export default function AdminLogin() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) navigate("/admin");
  }, [user, navigate]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/auth/login`, { email, password }, { withCredentials: true });
      setUser(data);
      navigate("/admin");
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
      <form data-testid="admin-login-form" onSubmit={submit} className="admin-card p-8 w-full max-w-md">
        <Link to="/" className="font-display font-bold text-lg text-white">
          ANTHONY NWEKE<span className="text-emerald-400">.</span>
        </Link>
        <div className="mt-8 flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Lock size={18} />
          </span>
          <h1 className="font-display text-xl font-semibold text-slate-100">Admin sign in</h1>
        </div>
        <div className="mt-6 flex flex-col gap-4">
          <input data-testid="admin-login-email-input" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
          <input data-testid="admin-login-password-input" type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
          {error && (
            <p data-testid="admin-login-error" className="text-sm text-red-400">{error}</p>
          )}
          <div className="text-right">
            <Link to="/admin/forgot-password" data-testid="admin-login-forgot-link" className="text-xs text-slate-500 hover:text-emerald-400 transition-colors">
              Forgot password?
            </Link>
          </div>
          <button
            data-testid="admin-login-submit-button"
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500 text-[#090A0F] font-semibold text-sm hover:bg-emerald-400 disabled:opacity-60 transition-colors"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </div>
      </form>
    </div>
  );
}
