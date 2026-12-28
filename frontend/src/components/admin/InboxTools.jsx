import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { API, formatApiErrorDetail } from "@/context/AuthContext";

export function EmailSettings({ owner }) {
  const [connected, setConnected] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    axios.get(API + "/admin/alerts").then(({ data }) => setConnected(data.configured))
      .catch(() => toast.error("Could not check email settings."));
  }, []);
  const save = async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const endpoint = form.elements.endpoint.value.trim();
    setBusy(true);
    try {
      await axios.put(API + "/admin/alerts", { endpoint });
      form.reset();
      setConnected(true);
      toast.success("Email settings saved. Submit a test message to verify delivery.");
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail));
    } finally {
      setBusy(false);
    }
  };
  return <details className="text-sm text-[#52544E]">
    <summary className="cursor-pointer font-medium text-[#111210]">Email alerts
      {connected === false ? " · Setup needed" : connected ? " · Configured" : ""}
    </summary>
    <p className="mt-3">Alerts go to {owner}. Visitor details stay in the dashboard.</p>
    <ol className="list-decimal ml-5 my-3 space-y-2">
      <li>Sign in to <a className="underline" href="https://script.google.com/home" target="_blank" rel="noreferrer">Google Apps Script</a> as {owner} and create a project.</li>
      <li>Replace the starter code with <a className="underline" href="/portfolio-alerts.gs" download>the portfolio script</a> and save.</li>
      <li>Choose Deploy → New deployment → Web app. Execute as yourself and allow Anyone to call the app. Only a valid, single-use portfolio receipt can trigger an alert.</li>
      <li>Authorize Google, copy the web app URL and paste it below.</li>
    </ol>
    <form onSubmit={save} className="flex flex-wrap gap-3">
      <input name="endpoint" type="url" placeholder="https://script.google.com/macros/s/…/exec"
        required aria-label="Google web app URL" autoComplete="off" className="p-3 flex-1 min-w-0 border bg-white" />
      <button disabled={busy} className="bg-[#AC381F] text-white px-4 py-2">Save email settings</button>
    </form>
  </details>;
}

export function ImportMessages({ refresh }) {
  const [review, setReview] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (messages, apply) => {
    setBusy(true);
    setError("");
    try {
      const { data } = await axios.post(API + "/admin/contact/import", { source: "emergent", messages, apply });
      if (apply) {
        setReview(null);
        toast.success("Imported " + data.added + " messages. Skipped " + data.skipped + " duplicates.");
        refresh();
      } else setReview({ ...data, messages });
    } catch (err) {
      setError(formatApiErrorDetail(err.response?.data?.detail));
    } finally {
      setBusy(false);
    }
  };

  const choose = async event => {
    const file = event.target.files[0];
    event.target.value = "";
    setReview(null);
    setError("");
    if (!file) return;
    if (file.size > 3000000) return setError("Choose an export smaller than 3 MB.");
    try {
      const json = JSON.parse((await file.text()).replace(/^\uFEFF/, ""));
      const rows = Array.isArray(json) ? json : json.contact_messages || json.documents || json.messages;
      if (!Array.isArray(rows)) throw Error("Invalid file");
      const messages = rows.map(({ _id, id, created_at, name, email, subject, interest, message }) =>
        ({ _id, id, created_at, name, email, subject, interest, message }));
      await submit(messages, false);
    } catch {
      setError("Choose the contact_messages collection exported as JSON.");
    }
  };

  return (
    <details className="border-y border-neutral-900/15 py-4 text-sm text-[#52544E]">
      <summary className="cursor-pointer font-medium text-[#111210]">Import old messages</summary>
      <p className="mt-3">Choose your contact_messages JSON export. Review the count before importing. No emails will be sent.</p>
      <input type="file" aria-label="Contact messages JSON" accept=".json,application/json"
        className="mt-4 max-w-full" onChange={choose} disabled={busy} />
      {busy && <p role="status">Checking the inbox…</p>}
      {error && <p role="alert" className="text-[#AC381F] mt-3">{error}</p>}
      {review && <div className="mt-3 flex flex-wrap gap-4 items-center">
        <span>{review.added} new · {review.skipped} duplicates</span>
        {!!review.added && <button className="bg-[#AC381F] text-white px-4 py-2" disabled={busy}
          onClick={() => submit(review.messages, true)}>Import messages</button>}
        <button disabled={busy} className="underline" onClick={() => setReview(null)}>Cancel</button>
      </div>}
    </details>
  );
}

export function AlertStatus({ message, refresh }) {
  const [busy, setBusy] = useState(false);
  if (message.imported_from) return <p className="mt-3 text-xs text-[#52544E]">
    {message.imported_from === "email" ? "Recovered from an email notification" : "Imported from the original portfolio"}
  </p>;
  if (!message.alert) return null;
  const { status, at } = message.alert;
  const pending = ["sending", "pending"].includes(status) && Date.now() - at < 90000;
  const accepted = status === "accepted";
  const retry = async () => {
    setBusy(true);
    try {
      await axios.post(API + "/admin/contact/" + message.id + "/retry", {});
      toast.success("Alert queued. Refresh to check its status.");
      refresh();
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail));
    } finally {
      setBusy(false);
    }
  };
  return <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
    <span className={accepted || pending ? "text-[#52544E]" : "text-[#AC381F]"}>
      {accepted ? "Email alert accepted by provider" : pending ? "Sending email alert" :
        status === "unconfigured" ? "Set up email alerts to send this notification." : "Email delivery unconfirmed."}
    </span>
    {!accepted && !pending && <button disabled={busy} className="underline" onClick={retry}>Retry alert</button>}
  </div>;
}
