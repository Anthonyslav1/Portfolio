import { useCallback, useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, LogOut, Mail, PenLine, Plus, Trash2, Pencil } from "lucide-react";
import { API, PORTFOLIO_API, useAuth, formatApiErrorDetail } from "@/context/AuthContext";
import PasswordForm from "./PasswordForm";
import { AlertStatus, EmailSettings, ImportMessages } from "./InboxTools";
import { inputCls } from "@/components/admin/AdminLogin";

const EMPTY_FORM = { title: "", excerpt: "", content: "", tags: "", published: false };

export default function AdminDashboard() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("messages");
  const [messages, setMessages] = useState(null);
  const [posts, setPosts] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const [failed, setFailed] = useState({});
  const load = useCallback(async panel => {
    const messagesPanel = panel === "messages";
    const setItems = messagesPanel ? setMessages : setPosts;
    setFailed(prev => ({ ...prev, [panel]: false }));
    try {
      const { data } = await axios.get(API + (messagesPanel ? "/contact" : "/admin/journal"), { withCredentials: true });
      if (!Array.isArray(data)) throw Error("Invalid response");
      setItems(data);
    } catch (err) {
      if (err.response?.status === 401) setUser(false);
      else setFailed(prev => ({ ...prev, [panel]: true }));
    }
  }, [setUser]);

  useEffect(() => {
    if (tab !== "password") load(tab);
  }, [tab, load]);

  const logout = async () => {
    try {
      await axios.post(API + "/auth/logout", {}, { withCredentials: true });
      setUser(false);
      navigate("/admin/login", { replace: true });
    } catch {
      toast.error("Sign out failed. Please try again.");
    }
  };

  const deleteMessage = async (id) => {
    if (!window.confirm("Permanently delete this message?")) return;
    try {
      await axios.delete(`${API}/contact/${id}`, { withCredentials: true });
      setMessages((m) => m.filter((x) => x.id !== id));
      toast.success("Message deleted");
    } catch {
      toast.error("Could not delete message");
    }
  };

  const openNew = () => {
    setForm(EMPTY_FORM);
    setEditing({});
  };

  const openEdit = (p) => {
    setForm({ title: p.title, excerpt: p.excerpt, content: p.content, tags: p.tags.join(", "), published: p.published });
    setEditing(p);
  };

  const savePost = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...(PORTFOLIO_API && editing?.id ? { updated_at: editing.updated_at ?? null } : {}),
      title: form.title,
      excerpt: form.excerpt,
      content: form.content,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      published: form.published,
    };
    try {
      if (editing?.id) {
        await axios.put(`${API}/admin/journal/${editing.id}`, payload, { withCredentials: true });
        toast.success("Post updated");
      } else {
        await axios.post(`${API}/admin/journal`, payload, { withCredentials: true });
        toast.success("Post created");
      }
      setEditing(null);
      load("journal");
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail));
    } finally {
      setSaving(false);
    }
  };

  const deletePost = async (id) => {
    if (!window.confirm("Permanently delete this post?")) return;
    try {
      await axios.delete(`${API}/admin/journal/${id}`, { withCredentials: true });
      setPosts((p) => p.filter((x) => x.id !== id));
      toast.success("Post deleted");
    } catch {
      toast.error("Could not delete post");
    }
  };

  const tabCls = (t) =>
    `px-5 py-2.5 font-mono2 text-[11px] uppercase tracking-[0.2em] transition-colors border ${
      tab === t
        ? "bg-[#D95232] text-white border-[#D95232]"
        : "text-[#52544E] border-neutral-900/20 hover:border-neutral-900/60 hover:text-[#111210]"
    }`;

  return (
    <div className="min-h-screen bg-[#F5F2EB]">
      <header data-testid="admin-dashboard-header" className="border-b border-neutral-900/10 bg-[#F5F2EB]/85 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-baseline gap-3">
            <span className="font-display text-2xl text-[#111210]">Anthony Nweke<span className="text-[#D95232]">.</span></span>
            <span className="font-mono2 text-[10px] uppercase tracking-[0.25em] text-[#D95232] border border-[#D95232]/40 px-2 py-0.5">Admin</span>
          </Link>
          <div className="flex items-center gap-5">
            <span className="hidden sm:block font-mono2 text-[11px] text-[#83867D]">{user?.email}</span>
            <button data-testid="admin-logout-button" onClick={logout} className="inline-flex items-center gap-2 font-mono2 text-[11px] uppercase tracking-[0.15em] text-[#52544E] hover:text-[#D95232] transition-colors">
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10">
        <div className="flex flex-wrap items-center gap-3">
          <button data-testid="admin-tab-messages" onClick={() => setTab("messages")} className={tabCls("messages")}>
            <span className="inline-flex items-center gap-2"><Mail size={14} /> Messages</span>
          </button>
          <button data-testid="admin-tab-journal" onClick={() => setTab("journal")} className={tabCls("journal")}>
            <span className="inline-flex items-center gap-2"><PenLine size={14} /> Journal</span>
          </button>
          {PORTFOLIO_API && <button data-testid="admin-tab-password" className={tabCls("password")} onClick={() => setTab("password")}>Password</button>}
          {tab !== "password" && !(tab === "journal" && editing) && (
            <button className="ml-auto underline text-sm" onClick={() => load(tab)}>Refresh</button>
          )}
        </div>

        {tab === "password" && <PasswordForm />}
        {failed[tab] && <p role="alert" className="mt-6 text-[#AC381F]">Could not load the latest {tab}. Please refresh.</p>}
        {tab === "messages" && (
          <div data-testid="admin-messages-panel" className="mt-8 flex flex-col gap-4">
            {PORTFOLIO_API && <EmailSettings owner={user.email} />}
            {PORTFOLIO_API && <ImportMessages refresh={() => load("messages")} />}
            {!failed.messages && messages === null && <p className="font-mono2 text-xs uppercase tracking-[0.2em] text-[#83867D]">Loading...</p>}
            {!failed.messages && messages?.length === 0 && <p data-testid="admin-messages-empty" className="text-sm text-[#83867D]">No enquiries yet.</p>}
            {messages?.map((m) => (
              <div key={m.id} data-testid={`admin-message-${m.id}`} className="card-surface p-6 [overflow-wrap:anywhere]">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl text-[#111210]">{m.subject}</p>
                    <p className="mt-1 font-mono2 text-[11px] uppercase tracking-[0.15em] text-[#83867D]">
                      {m.name} · <a className="underline normal-case" href={"mailto:" + encodeURIComponent(m.email).replace("%40", "@")}>{m.email}</a> · {m.interest || "No interest selected"}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono2 text-[11px] text-[#83867D]">{new Date(m.created_at).toLocaleString()}</span>
                    <button data-testid={`admin-message-delete-${m.id}`} onClick={() => deleteMessage(m.id)} className="text-[#83867D] hover:text-[#D95232] transition-colors" title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <p className="mt-4 text-sm text-[#52544E] leading-relaxed whitespace-pre-wrap border-t border-neutral-900/10 pt-4">{m.message}</p>
                {PORTFOLIO_API && <AlertStatus message={m} refresh={() => load("messages")} />}
              </div>
            ))}
          </div>
        )}

        {tab === "journal" && !editing && (
          <div data-testid="admin-journal-panel" className="mt-8">
            <button data-testid="admin-new-post-button" onClick={openNew} className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D95232] text-white font-mono2 text-[11px] uppercase tracking-[0.2em] hover:bg-[#C24224] transition-colors">
              <Plus size={15} /> New Post
            </button>
            <div className="mt-6 flex flex-col gap-4">
              {!failed.journal && posts === null && <p className="font-mono2 text-xs uppercase tracking-[0.2em] text-[#83867D]">Loading...</p>}
              {!failed.journal && posts?.length === 0 && <p className="text-sm text-[#83867D]">No posts yet.</p>}
              {posts?.map((p) => (
                <div key={p.id} data-testid={`admin-post-${p.id}`} className="card-surface p-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <p className="font-display text-xl text-[#111210]">{p.title}</p>
                      <span className={`font-mono2 text-[10px] uppercase tracking-[0.2em] px-2 py-0.5 border ${p.published ? "text-[#1E3B2B] border-[#1E3B2B]/40 bg-[#1E3B2B]/5" : "text-[#83867D] border-neutral-900/20"}`}>
                        {p.published ? "Published" : "Draft"}
                      </span>
                    </div>
                    <p className="mt-1 font-mono2 text-[11px] text-[#83867D]">/journal/{p.slug}{p.updated_at && (" · updated " + new Date(p.updated_at).toLocaleDateString())}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button data-testid={`admin-post-edit-${p.id}`} onClick={() => openEdit(p)} className="inline-flex items-center gap-1.5 font-mono2 text-[11px] uppercase tracking-[0.15em] text-[#52544E] hover:text-[#D95232] transition-colors">
                      <Pencil size={14} /> Edit
                    </button>
                    <button data-testid={`admin-post-delete-${p.id}`} onClick={() => deletePost(p.id)} className="inline-flex items-center gap-1.5 font-mono2 text-[11px] uppercase tracking-[0.15em] text-[#83867D] hover:text-[#D95232] transition-colors">
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "journal" && editing && (
          <form data-testid="admin-post-form" onSubmit={savePost} className="mt-8 card-surface p-8 sm:p-10 flex flex-col gap-5 max-w-3xl">
            <h2 className="font-display text-2xl text-[#111210]">{editing.id ? "Edit post" : "New post"}</h2>
            <input data-testid="admin-post-title-input" required minLength={3} placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputCls} />
            <input data-testid="admin-post-excerpt-input" placeholder="Excerpt (shown on cards)" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className={inputCls} />
            <input data-testid="admin-post-tags-input" placeholder="Tags, comma separated" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className={inputCls} />
            <textarea data-testid="admin-post-content-input" required minLength={10} data-lenis-prevent rows={14} placeholder={"Write your essay in Markdown...\n\n## Headings, **bold**, links, lists and\n\n```solidity\n// code blocks\n```\n\nall render on the article page."} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className={`${inputCls} resize-y font-mono2`} />
            <p className="font-mono2 text-[11px] text-[#83867D]">Markdown supported — headings, code blocks, links, lists, quotes.</p>
            <label className="inline-flex items-center gap-3 text-sm text-[#52544E] cursor-pointer">
              <input data-testid="admin-post-published-toggle" type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="w-4 h-4 accent-[#D95232]" />
              Publish immediately
            </label>
            <div className="flex items-center gap-3">
              <button data-testid="admin-post-save-button" type="submit" disabled={saving} className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D95232] text-white font-mono2 text-[11px] uppercase tracking-[0.2em] hover:bg-[#C24224] disabled:opacity-60 transition-colors">
                {saving && <Loader2 size={14} className="animate-spin" />}
                {saving ? "Saving..." : "Save Post"}
              </button>
              <button data-testid="admin-post-cancel-button" type="button" onClick={() => setEditing(null)} className="px-6 py-3.5 border border-neutral-900/20 font-mono2 text-[11px] uppercase tracking-[0.2em] text-[#52544E] hover:text-[#111210] hover:border-neutral-900/60 transition-colors">
                Cancel
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
