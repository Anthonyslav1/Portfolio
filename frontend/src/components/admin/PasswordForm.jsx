import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { API, formatApiErrorDetail, useAuth } from "@/context/AuthContext";
import { inputCls } from "./AdminLogin";

export default function PasswordForm({ recovery = false }) {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [replacement, setReplacement] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (values.newPassword !== values.confirm) return setError("The passwords do not match.");
    delete values.confirm;
    setError("");
    setBusy(true);
    try {
      const { data } = await axios.post(API + (recovery ? "/auth/recover" : "/auth/change-password"), values);
      if (!data?.ok || (recovery && !data.recoveryCode)) throw Error("Invalid response");
      setUser(false);
      if (recovery) {
        setReplacement(data.recoveryCode);
      } else {
        toast.success("Password changed. Sign in with your new password.");
        navigate("/admin/login", { replace: true });
      }
    } catch (err) {
      setError(formatApiErrorDetail(err.response?.data?.detail));
    } finally {
      setBusy(false);
    }
  };

  const field = (label, name, autocomplete, type = "password") => (
    <label className="flex flex-col gap-2 text-sm text-[#52544E]">
      {label}
      <input className={inputCls} name={name} type={type} required maxLength={256}
        autoComplete={autocomplete} minLength={autocomplete === "new-password" ? 15 : undefined} />
    </label>
  );

  return (
    <div className={recovery ? "min-h-screen bg-[#F5F2EB] flex items-center justify-center p-4" : "mt-8"}>
      <section className="card-surface p-7 sm:p-10 w-full max-w-lg">
        <p className="font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#AC381F]">Anthony Nweke · Admin</p>
        <h1 className="font-display text-3xl mt-2">{replacement ? "Password reset" : recovery ? "Recover access" : "Change password"}</h1>
        {replacement ? (
          <div role="status" className="mt-6">
            <p>Save your new recovery code now. Your previous code has expired.</p>
            <code className="block break-all select-all p-4 bg-white mt-4">{replacement}</code>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 flex flex-col gap-5">
            {recovery ? (
              <>
                <p className="text-sm">Use the one-time recovery code saved with your admin sign-in.</p>
                {field("Email", "email", "username", "email")}
                {field("Recovery code", "code", "off")}
              </>
            ) : field("Current password", "currentPassword", "current-password")}
            {field("New password (at least 15 characters)", "newPassword", "new-password")}
            {field("Confirm new password", "confirm", "new-password")}
            <p className="text-sm text-[#52544E]">This signs you out on every device. Update your saved password afterwards.</p>
            {error && <p role="alert" className="text-sm text-[#AC381F]">{error}</p>}
            <button disabled={busy} className="bg-[#AC381F] text-white px-5 py-3 disabled:opacity-60" type="submit">
              {busy ? "Saving…" : recovery ? "Reset password" : "Change password"}
            </button>
          </form>
        )}
        {recovery && <Link to="/admin/login" className="inline-block underline mt-6">Back to sign in</Link>}
      </section>
    </div>
  );
}
