import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { API, formatApiErrorDetail } from "@/context/AuthContext";
import { inputCls } from "@/components/admin/AdminLogin";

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

  return (
    <div className="min-h-screen bg-[#F5F2EB] flex items-center justify-center px-4">
      <form data-testid="reset-password-form" onSubmit={submit} className="card-surface p-8 sm:p-10 w-full max-w-md">
        <Link to="/" className="font-display text-2xl text-[#111210]">
          Anthony Nweke<span className="text-[#D95232]">.</span>
        </Link>
        <div className="mt-8">
          <p className="font-mono2 text-[11px] uppercase tracking-[0.25em] text-[#D95232]">Recovery</p>
          <h1 className="font-display mt-2 text-3xl text-[#111210]">Choose a new password</h1>
        </div>
        <div className="mt-8 flex flex-col gap-4">
          {!token && (
            <p data-testid="reset-password-no-token" className="text-sm text-[#D95232]">
              This reset link is missing its token. Request a new one from the sign-in page.
            </p>
          )}
          <input data-testid="reset-password-new-input" type="password" required minLength={8} placeholder="New password (min 8 chars)" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
          <input data-testid="reset-password-confirm-input" type="password" required minLength={8} placeholder="Confirm new password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={inputCls} />
          {error && <p data-testid="reset-password-error" className="text-sm text-[#D95232]">{error}</p>}
          <button
            data-testid="reset-password-submit-button"
            type="submit"
            disabled={loading || !token}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#D95232] text-white font-mono2 text-xs uppercase tracking-[0.2em] hover:bg-[#C24224] disabled:opacity-60 transition-colors"
          >
            {loading && <Loader2 size={15} className="animate-spin" />}
            {loading ? "Updating..." : "Update Password"}
          </button>
          <Link to="/admin/login" className="font-mono2 text-[11px] uppercase tracking-[0.15em] text-[#83867D] hover:text-[#111210] text-center">
            Back to sign in
          </Link>
        </div>
      </form>
    </div>
  );
}
