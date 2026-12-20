"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  FileText,
  ListChecks,
  Lock,
  LogOut,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import type { MediaItem, MediaListSection } from "@/content/lists";
import type { Essay, EssayStatus } from "@/lib/essays";

interface AuthStatus {
  configured: boolean;
  githubConfigured: boolean;
  authenticated: boolean;
}

const EMPTY_ESSAY: Essay = {
  slug: "",
  title: "",
  date: new Date().toISOString().slice(0, 10),
  readTime: "3 min read",
  excerpt: "",
  tags: [],
  status: "draft",
  content: "",
};

export function AdminDashboard() {
  const [auth, setAuth] = useState<AuthStatus | null>(null);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<"lists" | "essays" | "resume">("lists");

  // Lists state
  const [sections, setSections] = useState<MediaListSection[]>([]);
  const [activeCategory, setActiveCategory] = useState<MediaListSection["id"]>("poems");
  const [savingLists, setSavingLists] = useState(false);

  // Essays state
  const [essays, setEssays] = useState<Essay[]>([]);
  const [editing, setEditing] = useState<Essay>(EMPTY_ESSAY);
  const [tagsInput, setTagsInput] = useState("");
  const [savingEssay, setSavingEssay] = useState(false);

  // Resume upload state
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const resumeFileInput = useRef<HTMLInputElement>(null);
  const [uploadingResume, setUploadingResume] = useState(false);

  // Toast feedback
  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const flash = (kind: "ok" | "err", text: string) => {
    setToast({ kind, text });
    setTimeout(() => setToast(null), 4200);
  };

  const loadContent = useCallback(async () => {
    const [listsRes, essaysRes] = await Promise.all([
      fetch("/api/admin/lists", { cache: "no-store" }),
      fetch("/api/admin/essays", { cache: "no-store" }),
    ]);
    if (listsRes.ok) {
      const data = (await listsRes.json()) as { sections: MediaListSection[] };
      setSections(data.sections);
    }
    if (essaysRes.ok) {
      const data = (await essaysRes.json()) as { essays: Essay[] };
      setEssays(data.essays);
    }
  }, []);

  const checkAuth = useCallback(async () => {
    const res = await fetch("/api/admin/auth", { cache: "no-store" });
    const data = (await res.json()) as AuthStatus;
    setAuth(data);
    if (data.authenticated) {
      await loadContent();
    }
  }, [loadContent]);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setAuthError(data.error || "Sign in failed.");
      return;
    }
    setPassword("");
    await checkAuth();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuth((prev) => (prev ? { ...prev, authenticated: false } : null));
  };

  // Lists helpers
  const activeSection = sections.find((s) => s.id === activeCategory);

  const updateSectionItems = (
    id: MediaListSection["id"],
    updater: (items: MediaItem[]) => MediaItem[]
  ) => {
    setSections((prev) =>
      prev.map((sec) => (sec.id === id ? { ...sec, items: updater(sec.items) } : sec))
    );
  };

  const addMediaItem = () => {
    updateSectionItems(activeCategory, (items) => [
      ...items,
      { title: "", creator: "", year: "", url: "", excerpt: [] },
    ]);
  };

  const saveLists = async () => {
    setSavingLists(true);
    try {
      const cleaned = sections.map((sec) => ({
        ...sec,
        items: sec.items
          .filter((item) => item.title.trim())
          .map((item) => ({
            title: item.title.trim(),
            creator: item.creator.trim(),
            ...(item.year?.trim() ? { year: item.year.trim() } : {}),
            ...(item.url?.trim() ? { url: item.url.trim() } : {}),
            ...(item.excerpt && item.excerpt.length > 0
              ? { excerpt: item.excerpt.filter((l) => l.trim().length > 0) }
              : {}),
          })),
      }));

      const res = await fetch("/api/admin/lists", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sections: cleaned }),
      });
      const data = (await res.json()) as { ok?: boolean; mode?: string; error?: string };
      if (!res.ok) throw new Error(data.error || "Save failed");
      setSections(cleaned);
      flash(
        "ok",
        data.mode === "github"
          ? "Saved & committed to GitHub — Vercel is redeploying omsuchak.com."
          : "Saved locally to src/content/lists.json."
      );
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Failed to save lists");
    } finally {
      setSavingLists(false);
    }
  };

  // Essays helpers
  const selectEssay = (essay: Essay) => {
    setEditing(essay);
    setTagsInput(essay.tags.join(", "));
  };

  const startNewEssay = () => {
    setEditing({ ...EMPTY_ESSAY, date: new Date().toISOString().slice(0, 10) });
    setTagsInput("");
  };

  const saveEssay = async (overrideStatus?: EssayStatus) => {
    if (!editing.title.trim()) {
      flash("err", "Add a title before saving.");
      return;
    }
    setSavingEssay(true);
    try {
      const payload: Essay = {
        ...editing,
        status: overrideStatus ?? editing.status,
        tags: tagsInput
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };
      const res = await fetch("/api/admin/essays", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        slug?: string;
        mode?: string;
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || "Save failed");
      await loadContent();
      setEditing((prev) => ({
        ...prev,
        slug: data.slug || prev.slug,
        status: payload.status,
        tags: payload.tags,
      }));
      flash(
        "ok",
        `${payload.status === "draft" ? "Draft saved" : "Essay published"}${
          data.mode === "github" ? " — Vercel is redeploying omsuchak.com." : " locally."
        }`
      );
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Failed to save essay");
    } finally {
      setSavingEssay(false);
    }
  };

  const deleteEssay = async (slug: string) => {
    if (!slug) return;
    const res = await fetch(`/api/admin/essays?slug=${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadContent();
      if (editing.slug === slug) startNewEssay();
      flash("ok", `Deleted "${slug}".`);
    } else {
      flash("err", "Failed to delete essay.");
    }
  };

  const uploadResume = async () => {
    if (!resumeFile) {
      flash("err", "Choose a PDF to upload.");
      return;
    }
    setUploadingResume(true);
    try {
      const formData = new FormData();
      formData.append("file", resumeFile);
      const res = await fetch("/api/admin/resume", {
        method: "PUT",
        body: formData,
      });
      const data = (await res.json()) as { ok?: boolean; mode?: string; error?: string };
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setResumeFile(null);
      if (resumeFileInput.current) resumeFileInput.current.value = "";
      flash(
        "ok",
        data.mode === "github"
          ? "Resume committed to GitHub — the live site updates after the Vercel redeploy (~1 min)."
          : "Resume saved locally — the live site updates after the Vercel redeploy (~1 min)."
      );
    } catch (err) {
      flash("err", err instanceof Error ? err.message : "Failed to upload resume");
    } finally {
      setUploadingResume(false);
    }
  };

  if (!auth) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#16110e] text-amber-100/70">
        Loading…
      </main>
    );
  }

  if (!auth.authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#16110e] px-6 text-amber-50">
        <div className="w-full max-w-md rounded-3xl border border-amber-200/15 bg-[#1f1713] p-8 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Lock className="h-4 w-4 text-amber-400" />
              <h1 className="font-serif text-2xl font-medium">Admin</h1>
            </div>
            <Link href="/" className="text-xs text-amber-200/60 hover:text-amber-100">
              Back to desk
            </Link>
          </div>

          {!auth.configured ? (
            <div className="mt-6 space-y-3 rounded-2xl border border-amber-400/30 bg-amber-950/40 p-4 text-xs leading-relaxed text-amber-100/85">
              <p className="font-medium text-amber-200">One-time Vercel setup:</p>
              <p>
                Add two environment variables in <strong>Vercel → om-site → Settings → Environment Variables</strong>, then redeploy:
              </p>
              <ul className="list-disc space-y-1 pl-4 font-mono text-[11px] text-amber-200/90">
                <li>ADMIN_PASSWORD = (your chosen password)</li>
                <li>GITHUB_TOKEN = (GitHub fine-grained token with Contents: Read &amp; Write on omsuchak/om-site)</li>
              </ul>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Admin password"
                autoFocus
                required
                className="w-full rounded-xl border border-amber-200/15 bg-[#140e0b] px-4 py-3 text-sm text-amber-50 outline-none focus:border-amber-400/60"
              />
              {authError && <p className="text-xs text-rose-400">{authError}</p>}
              <button
                type="submit"
                className="w-full rounded-xl bg-amber-500/90 py-2.5 text-sm font-medium text-[#16110e] transition hover:bg-amber-400"
              >
                Sign in
              </button>
            </form>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#16110e] px-5 py-8 text-amber-50 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-5xl">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-amber-200/12 pb-5">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/15 bg-amber-950/35 px-3.5 py-1.5 text-xs text-amber-100/80 hover:border-amber-300/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Desk
            </Link>
            <h1 className="font-serif text-2xl font-medium">Admin</h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setTab("lists")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                tab === "lists"
                  ? "bg-amber-500 text-[#16110e]"
                  : "border border-amber-200/15 text-amber-100/75 hover:border-amber-300/40"
              }`}
            >
              <ListChecks className="h-3.5 w-3.5" />
              Favorite Media
            </button>
            <button
              onClick={() => setTab("essays")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                tab === "essays"
                  ? "bg-amber-500 text-[#16110e]"
                  : "border border-amber-200/15 text-amber-100/75 hover:border-amber-300/40"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Notebook
            </button>
            <button
              onClick={() => setTab("resume")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                tab === "resume"
                  ? "bg-amber-500 text-[#16110e]"
                  : "border border-amber-200/15 text-amber-100/75 hover:border-amber-300/40"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </button>
            <button
              onClick={handleLogout}
              className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-amber-200/15 px-3.5 py-1.5 text-xs text-amber-200/65 hover:text-amber-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>

        {!auth.githubConfigured && (
          <div className="mt-4 rounded-xl border border-amber-400/30 bg-amber-950/35 px-4 py-3 text-xs text-amber-200/90">
            <code>GITHUB_TOKEN</code> is not set yet — saves write to local disk only. Add <code>GITHUB_TOKEN</code> in Vercel Environment Variables so saves commit to GitHub and auto-deploy.
          </div>
        )}

        {toast && (
          <div
            className={`mt-4 flex items-center gap-2 rounded-xl border px-4 py-3 text-xs ${
              toast.kind === "ok"
                ? "border-emerald-400/35 bg-emerald-950/40 text-emerald-200"
                : "border-rose-400/35 bg-rose-950/40 text-rose-200"
            }`}
          >
            <Check className="h-3.5 w-3.5 shrink-0" />
            <span>{toast.text}</span>
          </div>
        )}

        {/* ── TAB 1: FAVORITE MEDIA LISTS ── */}
        {tab === "lists" && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {sections.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => setActiveCategory(sec.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                      activeCategory === sec.id
                        ? "border border-amber-300/60 bg-amber-500/20 text-amber-50"
                        : "border border-amber-200/12 text-amber-200/65 hover:text-amber-100"
                    }`}
                  >
                    {sec.label} ({sec.items.length})
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={addMediaItem}
                  className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/20 px-4 py-1.5 text-xs font-medium text-amber-100 hover:border-amber-300/50"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add item
                </button>
                <button
                  onClick={saveLists}
                  disabled={savingLists}
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-5 py-1.5 text-xs font-medium text-[#16110e] hover:bg-amber-400 disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  {savingLists ? "Saving…" : "Save & Publish"}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {activeSection?.items.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-amber-200/12 bg-[#1f1713] p-5 space-y-3"
                >
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      value={item.title}
                      onChange={(e) =>
                        updateSectionItems(activeCategory, (items) =>
                          items.map((it, i) => (i === idx ? { ...it, title: e.target.value } : it))
                        )
                      }
                      placeholder="Title"
                      className="rounded-xl border border-amber-200/15 bg-[#140e0b] px-3.5 py-2 text-sm text-amber-50 outline-none focus:border-amber-400/50"
                    />
                    <input
                      value={item.creator}
                      onChange={(e) =>
                        updateSectionItems(activeCategory, (items) =>
                          items.map((it, i) =>
                            i === idx ? { ...it, creator: e.target.value } : it
                          )
                        )
                      }
                      placeholder="Author / Director"
                      className="rounded-xl border border-amber-200/15 bg-[#140e0b] px-3.5 py-2 text-sm text-amber-50 outline-none focus:border-amber-400/50"
                    />
                    <div className="flex gap-2">
                      <input
                        value={item.year ?? ""}
                        onChange={(e) =>
                          updateSectionItems(activeCategory, (items) =>
                            items.map((it, i) => (i === idx ? { ...it, year: e.target.value } : it))
                          )
                        }
                        placeholder="Year"
                        className="w-24 rounded-xl border border-amber-200/15 bg-[#140e0b] px-3 py-2 text-sm text-amber-50 outline-none focus:border-amber-400/50"
                      />
                      <input
                        value={item.url ?? ""}
                        onChange={(e) =>
                          updateSectionItems(activeCategory, (items) =>
                            items.map((it, i) => (i === idx ? { ...it, url: e.target.value } : it))
                          )
                        }
                        placeholder="Link (optional)"
                        className="flex-1 rounded-xl border border-amber-200/15 bg-[#140e0b] px-3 py-2 text-sm text-amber-50 outline-none focus:border-amber-400/50"
                      />
                      <button
                        onClick={() =>
                          updateSectionItems(activeCategory, (items) =>
                            items.filter((_, i) => i !== idx)
                          )
                        }
                        aria-label="Remove item"
                        className="rounded-xl border border-rose-400/20 px-2.5 text-rose-300/75 hover:bg-rose-950/50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {activeCategory === "poems" && (
                    <textarea
                      rows={3}
                      value={(item.excerpt ?? []).join("\n")}
                      onChange={(e) =>
                        updateSectionItems(activeCategory, (items) =>
                          items.map((it, i) =>
                            i === idx ? { ...it, excerpt: e.target.value.split("\n") } : it
                          )
                        )
                      }
                      placeholder="Poem lines (one line per row, optional)"
                      className="w-full rounded-xl border border-amber-200/15 bg-[#140e0b] px-3.5 py-2.5 font-serif text-sm text-amber-50 outline-none focus:border-amber-400/50"
                    />
                  )}
                </div>
              ))}

              {activeSection?.items.length === 0 && (
                <p className="rounded-2xl border border-dashed border-amber-200/15 py-10 text-center text-sm text-amber-200/50">
                  No {activeSection.label.toLowerCase()} yet — click &ldquo;Add item&rdquo; above.
                </p>
              )}
            </div>
          </div>
        )}

        {/* ── TAB 2: ESSAYS (DRAFT / PUBLISH) ── */}
        {tab === "essays" && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Sidebar list */}
            <div className="space-y-3 lg:col-span-4">
              <button
                onClick={startNewEssay}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-amber-300/35 bg-amber-500/15 py-2.5 text-xs font-medium text-amber-100 hover:bg-amber-500/25"
              >
                <Plus className="h-3.5 w-3.5" />
                New essay
              </button>

              <div className="space-y-2">
                {essays.map((essay) => (
                  <button
                    key={essay.slug}
                    onClick={() => selectEssay(essay)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      editing.slug === essay.slug
                        ? "border-amber-300/55 bg-[#2a1d17]"
                        : "border-amber-200/12 bg-[#1f1713] hover:border-amber-200/30"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-serif text-base font-medium text-amber-50">
                        {essay.title}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium uppercase ${
                          essay.status === "draft"
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-emerald-500/20 text-emerald-300"
                        }`}
                      >
                        {essay.status}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-amber-200/50">{essay.date}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Editor */}
            <div className="space-y-4 rounded-3xl border border-amber-200/12 bg-[#1f1713] p-6 lg:col-span-8">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  value={editing.title}
                  onChange={(e) => setEditing((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Essay title"
                  className="rounded-xl border border-amber-200/15 bg-[#140e0b] px-4 py-2.5 font-serif text-lg text-amber-50 outline-none focus:border-amber-400/50 sm:col-span-2"
                />
                <input
                  value={editing.slug}
                  onChange={(e) => setEditing((prev) => ({ ...prev, slug: e.target.value }))}
                  placeholder="url-slug (auto from title)"
                  className="rounded-xl border border-amber-200/15 bg-[#140e0b] px-3.5 py-2 font-mono text-xs text-amber-50 outline-none focus:border-amber-400/50"
                />
                <div className="flex gap-2">
                  <input
                    type="date"
                    value={editing.date}
                    onChange={(e) => setEditing((prev) => ({ ...prev, date: e.target.value }))}
                    className="flex-1 rounded-xl border border-amber-200/15 bg-[#140e0b] px-3 py-2 text-xs text-amber-50 outline-none focus:border-amber-400/50"
                  />
                  <input
                    value={editing.readTime}
                    onChange={(e) => setEditing((prev) => ({ ...prev, readTime: e.target.value }))}
                    placeholder="3 min read"
                    className="w-28 rounded-xl border border-amber-200/15 bg-[#140e0b] px-3 py-2 text-xs text-amber-50 outline-none focus:border-amber-400/50"
                  />
                </div>
                <input
                  value={editing.excerpt}
                  onChange={(e) => setEditing((prev) => ({ ...prev, excerpt: e.target.value }))}
                  placeholder="Short excerpt (optional)"
                  className="rounded-xl border border-amber-200/15 bg-[#140e0b] px-3.5 py-2 text-xs text-amber-50 outline-none focus:border-amber-400/50 sm:col-span-2"
                />
                <input
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="Tags (comma-separated)"
                  className="rounded-xl border border-amber-200/15 bg-[#140e0b] px-3.5 py-2 text-xs text-amber-50 outline-none focus:border-amber-400/50 sm:col-span-2"
                />
              </div>

              <textarea
                rows={14}
                value={editing.content}
                onChange={(e) => setEditing((prev) => ({ ...prev, content: e.target.value }))}
                placeholder="Write in Markdown (## headings, **bold**, *italic*, > quotes)…"
                className="w-full rounded-2xl border border-amber-200/15 bg-[#140e0b] p-4 font-mono text-sm leading-relaxed text-amber-50 outline-none focus:border-amber-400/50"
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {editing.slug ? (
                  <button
                    onClick={() => deleteEssay(editing.slug)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/25 px-4 py-2 text-xs text-rose-300 hover:bg-rose-950/40"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => saveEssay("draft")}
                    disabled={savingEssay}
                    className="rounded-full border border-amber-200/25 px-5 py-2 text-xs font-medium text-amber-100 hover:border-amber-300/60 disabled:opacity-50"
                  >
                    Save as Draft
                  </button>
                  <button
                    onClick={() => saveEssay("published")}
                    disabled={savingEssay}
                    className="rounded-full bg-amber-500 px-5 py-2 text-xs font-medium text-[#16110e] hover:bg-amber-400 disabled:opacity-50"
                  >
                    {savingEssay ? "Saving…" : "Publish"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "resume" && (
          <section className="mt-8 max-w-2xl space-y-5">
            <div className="rounded-2xl border border-amber-200/12 bg-[#1f1713] p-6">
              <h2 className="font-serif text-xl font-medium text-amber-50">Resume PDF</h2>
              <p className="mt-2 text-sm leading-relaxed text-amber-100/65">
                Replace the PDF served at <code>/resume</code>.
              </p>
              <p className="mt-2 text-xs text-amber-200/55">
                The live site updates after the Vercel redeploy (~1 min).
              </p>
              <a
                href="/resume"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex rounded-full border border-amber-200/20 px-4 py-2 text-xs font-medium text-amber-100 hover:border-amber-300/50"
              >
                View /resume
              </a>
            </div>

            <div className="space-y-4 rounded-2xl border border-amber-200/12 bg-[#1f1713] p-6">
              <label
                htmlFor="resume-upload"
                className="block text-sm font-medium text-amber-100/85"
              >
                Choose a PDF file
              </label>
              <input
                ref={resumeFileInput}
                id="resume-upload"
                type="file"
                accept="application/pdf"
                onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                className="block w-full text-sm text-amber-100/70 file:mr-4 file:rounded-full file:border-0 file:bg-amber-500/15 file:px-4 file:py-2 file:text-xs file:font-medium file:text-amber-100 hover:file:bg-amber-500/25"
              />
              {resumeFile && (
                <p className="text-xs text-amber-200/55">
                  {resumeFile.name} · {(resumeFile.size / 1024).toFixed(0)} KB
                </p>
              )}
              <button
                onClick={uploadResume}
                disabled={uploadingResume || !resumeFile}
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-5 py-2 text-xs font-medium text-[#16110e] hover:bg-amber-400 disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                {uploadingResume ? "Uploading…" : "Upload resume"}
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
