import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, LogOut, Mail, PenLine, Plus, Trash2, Pencil } from "lucide-react";
import { API, useAuth, formatApiErrorDetail } from "@/context/AuthContext";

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

  const loadMessages = () =>
    axios.get(`${API}/contact`, { withCredentials: true }).then((r) => setMessages(r.data)).catch(() => setMessages([]));
  const loadPosts = () =>
    axios.get(`${API}/admin/journal`, { withCredentials: true }).then((r) => setPosts(r.data)).catch(() => setPosts([]));

  useEffect(() => {
    loadMessages();
    loadPosts();
  }, []);

  const logout = async () => {
    await axios.post(`${API}/auth/logout`, {}, { withCredentials: true }).catch(() => {});
    setUser(false);
    navigate("/admin/login");
  };

  const deleteMessage = async (id) => {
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
      loadPosts();
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail));
    } finally {
      setSaving(false);
    }
  };

  const deletePost = async (id) => {
    try {
      await axios.delete(`${API}/admin/journal/${id}`, { withCredentials: true });
      setPosts((p) => p.filter((x) => x.id !== id));
      toast.success("Post deleted");
    } catch {
      toast.error("Could not delete post");
    }
  };

  const inputCls =
    "w-full bg-[#0E1017] border border-[#1F2433] rounded-xl px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60 transition-colors";
  const tabCls = (t) =>
    `px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
      tab === t ? "bg-emerald-500 text-[#090A0F]" : "text-slate-400 hover:text-emerald-400 border border-[#1F2433]"
    }`;

  return (
    <div className="min-h-screen bg-[#090A0F]">
      <header data-testid="admin-dashboard-header" className="border-b border-white/10 backdrop-blur-xl bg-[#090A0F]/80 sticky top-0 z-40">
        <div className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto h-20 flex items-center justify-between">
          <Link to="/" className="font-display font-bold text-lg text-white">
            ANTHONY NWEKE<span className="text-emerald-400">.</span>
            <span className="ml-3 font-mono2 text-[11px] uppercase tracking-widest text-emerald-500/70 border border-emerald-900/60 bg-emerald-950/40 px-2.5 py-1 rounded-full">Admin</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden sm:block font-mono2 text-xs text-slate-500">{user?.email}</span>
            <button data-testid="admin-logout-button" onClick={logout} className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-red-400 transition-colors">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto py-10">
        <div className="flex items-center gap-3">
          <button data-testid="admin-tab-messages" onClick={() => setTab("messages")} className={tabCls("messages")}>
            <span className="inline-flex items-center gap-2"><Mail size={15} /> Messages</span>
          </button>
          <button data-testid="admin-tab-journal" onClick={() => setTab("journal")} className={tabCls("journal")}>
            <span className="inline-flex items-center gap-2"><PenLine size={15} /> Journal</span>
          </button>
        </div>

        {tab === "messages" && (
          <div data-testid="admin-messages-panel" className="mt-8 flex flex-col gap-4">
            {messages === null && <p className="font-mono2 text-sm text-slate-500">Loading...</p>}
            {messages?.length === 0 && <p data-testid="admin-messages-empty" className="text-sm text-slate-500">No enquiries yet.</p>}
            {messages?.map((m) => (
              <div key={m.id} data-testid={`admin-message-${m.id}`} className="card-surface p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display font-semibold text-slate-100">{m.subject}</p>
                    <p className="mt-1 font-mono2 text-xs text-slate-500">
                      {m.name} · {m.email} · {m.interest || "No interest selected"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono2 text-[11px] text-slate-600">{new Date(m.created_at).toLocaleString()}</span>
                    <button data-testid={`admin-message-delete-${m.id}`} onClick={() => deleteMessage(m.id)} className="text-slate-600 hover:text-red-400 transition-colors" title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <p className="mt-4 text-sm text-slate-400 leading-relaxed whitespace-pre-wrap">{m.message}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "journal" && !editing && (
          <div data-testid="admin-journal-panel" className="mt-8">
            <button data-testid="admin-new-post-button" onClick={openNew} className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-500 text-[#090A0F] font-semibold text-sm hover:bg-emerald-400 transition-colors">
              <Plus size={16} /> New Post
            </button>
            <div className="mt-6 flex flex-col gap-4">
              {posts === null && <p className="font-mono2 text-sm text-slate-500">Loading...</p>}
              {posts?.length === 0 && <p className="text-sm text-slate-500">No posts yet.</p>}
              {posts?.map((p) => (
                <div key={p.id} data-testid={`admin-post-${p.id}`} className="card-surface p-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <p className="font-display font-semibold text-slate-100">{p.title}</p>
                      <span className={`font-mono2 text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border ${p.published ? "text-emerald-400 border-emerald-800/60 bg-emerald-950/40" : "text-slate-500 border-[#1F2433]"}`}>
                        {p.published ? "Published" : "Draft"}
                      </span>
                    </div>
                    <p className="mt-1 font-mono2 text-xs text-slate-500">/journal/{p.slug} · updated {new Date(p.updated_at).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button data-testid={`admin-post-edit-${p.id}`} onClick={() => openEdit(p)} className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-emerald-400 transition-colors">
                      <Pencil size={15} /> Edit
                    </button>
                    <button data-testid={`admin-post-delete-${p.id}`} onClick={() => deletePost(p.id)} className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-red-400 transition-colors">
                      <Trash2 size={15} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "journal" && editing && (
          <form data-testid="admin-post-form" onSubmit={savePost} className="mt-8 card-surface p-7 flex flex-col gap-5 max-w-3xl">
            <h2 className="font-display text-lg font-semibold text-slate-100">{editing.id ? "Edit post" : "New post"}</h2>
            <input data-testid="admin-post-title-input" required minLength={3} placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputCls} />
            <input data-testid="admin-post-excerpt-input" placeholder="Excerpt (shown on cards)" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className={inputCls} />
            <input data-testid="admin-post-tags-input" placeholder="Tags, comma separated" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className={inputCls} />
            <textarea data-testid="admin-post-content-input" required minLength={10} rows={14} placeholder="Write your essay... (blank line between paragraphs)" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className={`${inputCls} resize-y font-mono2`} />
            <label className="inline-flex items-center gap-3 text-sm text-slate-300 cursor-pointer">
              <input data-testid="admin-post-published-toggle" type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="w-4 h-4 accent-emerald-500" />
              Publish immediately
            </label>
            <div className="flex items-center gap-3">
              <button data-testid="admin-post-save-button" type="submit" disabled={saving} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 text-[#090A0F] font-semibold text-sm hover:bg-emerald-400 disabled:opacity-60 transition-colors">
                {saving && <Loader2 size={15} className="animate-spin" />}
                {saving ? "Saving..." : "Save Post"}
              </button>
              <button data-testid="admin-post-cancel-button" type="button" onClick={() => setEditing(null)} className="px-6 py-3 rounded-full border border-[#1F2433] text-sm text-slate-400 hover:text-slate-200 transition-colors">
                Cancel
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
