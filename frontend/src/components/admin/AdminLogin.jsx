import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { API, PORTFOLIO_API, useAuth, formatApiErrorDetail } from "@/context/AuthContext";

export const inputCls =
  "w-full bg-[#FAF8F5] border border-neutral-900/15 px-4 py-3.5 text-sm text-[#111210] placeholder:text-[#83867D] focus:outline-none focus:border-[#D95232] transition-colors";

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
      if (!data?.email || (PORTFOLIO_API && data.role !== "admin")) throw Error("Unexpected response");
      setUser(data);
      navigate("/admin");
    } catch (err) {
      setError(formatApiErrorDetail(err.response?.data?.detail));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] flex items-center justify-center px-4">
      <form data-testid="admin-login-form" onSubmit={submit} className="card-surface p-8 sm:p-10 w-full max-w-md">
        <Link to="/" className="font-display text-2xl text-[#111210]">
          Anthony Nweke<span className="text-[#D95232]">.</span>
        </Link>
        <div className="mt-8">
          <p className="font-mono2 text-[11px] uppercase tracking-[0.25em] text-[#D95232]">Restricted</p>
          <h1 className="font-display mt-2 text-3xl text-[#111210]">Admin sign in</h1>
        </div>
        <div className="mt-8 flex flex-col gap-4">
          <input data-testid="admin-login-email-input" aria-label="Email" autoComplete="username" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
          <input data-testid="admin-login-password-input" aria-label="Password" autoComplete="current-password" type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
          {error && (
            <p data-testid="admin-login-error" className="text-sm text-[#D95232]">{error}</p>
          )}
          <div className="text-right">
            <Link to="/admin/forgot-password" data-testid="admin-login-forgot-link" className="font-mono2 text-[11px] uppercase tracking-[0.15em] text-[#83867D] hover:text-[#D95232] transition-colors">
              Forgot password?
            </Link>
          </div>
          <button
            data-testid="admin-login-submit-button"
            type="submit"
            disabled={loading || user === null}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#D95232] text-white font-mono2 text-xs uppercase tracking-[0.2em] hover:bg-[#C24224] disabled:opacity-60 transition-colors"
          >
            {loading && <Loader2 size={15} className="animate-spin" />}
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </div>
      </form>
    </div>
  );
}
