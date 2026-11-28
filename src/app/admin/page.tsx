"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  Bell,
  ImagePlus,
  LogOut,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Lock,
  ExternalLink,
  Upload,
  CheckCircle2,
  AlertCircle,
  X,
  Pencil,
} from "lucide-react";
import { getSupabaseBrowser } from "@/lib/supabase";

interface AdminNotice {
  id: string;
  title: string;
  date_label: string;
  category: "Admission" | "Academic" | "Holiday" | "Event";
  summary: string;
  is_active: boolean;
}

interface AdminPhoto {
  id: string;
  caption: string;
  category: string;
  image_url: string;
}

const PHOTO_CATEGORIES = [
  "Campus",
  "School Trips",
  "Annual Function",
  "Sports",
  "Cultural Events",
  "Classroom",
];

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string>("");
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [signingIn, setSigningIn] = useState(false);

  const [tab, setTab] = useState<"notices" | "gallery">("notices");
  const [notices, setNotices] = useState<AdminNotice[]>([]);
  const [photos, setPhotos] = useState<AdminPhoto[]>([]);
  const [statusMsg, setStatusMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);
  const [modalPopup, setModalPopup] = useState<{
    type: "ok" | "err";
    title: string;
    message: string;
  } | null>(null);

  // Notice form state
  const [editingNoticeId, setEditingNoticeId] = useState<string | null>(null);
  const [nTitle, setNTitle] = useState("");
  const [nDate, setNDate] = useState("");
  const [nCategory, setNCategory] =
    useState<AdminNotice["category"]>("Academic");
  const [nSummary, setNSummary] = useState("");
  const [savingNotice, setSavingNotice] = useState(false);

  // Gallery upload state
  const [gCategory, setGCategory] = useState("School Trips");
  const [gCaption, setGCaption] = useState("");
  const [gFiles, setGFiles] = useState<FileList | null>(null);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);

  const loadDashboardData = useCallback(async (accessToken: string) => {
    try {
      const [nRes, gRes] = await Promise.all([
        fetch("/api/admin/notices", {
          headers: { Authorization: `Bearer ${accessToken}` },
        }),
        fetch("/api/admin/gallery", {
          headers: { Authorization: `Bearer ${accessToken}` },
        }),
      ]);
      const nJson = await nRes.json();
      const gJson = await gRes.json();

      if (!nRes.ok || !gRes.ok) {
        setStatusMsg({
          type: "err",
          text:
            nJson.error ||
            gJson.error ||
            "Database tables not ready yet. Please run supabase/schema.sql in Supabase SQL Editor.",
        });
        return;
      }
      setNotices(nJson.notices || []);
      setPhotos(gJson.photos || []);
    } catch {
      setStatusMsg({
        type: "err",
        text: "Could not load admin data. Check your internet connection.",
      });
    }
  }, []);

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    supabase.auth.getSession().then(({ data }) => {
      const session = data.session;
      if (session) {
        setToken(session.access_token);
        setUserEmail(session.user.email || "");
        loadDashboardData(session.access_token);
      }
      setCheckingAuth(false);
    });
  }, [loadDashboardData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setSigningIn(true);
    const supabase = getSupabaseBrowser();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setSigningIn(false);

    if (error || !data.session) {
      setAuthError(error?.message || "Invalid email or password.");
      return;
    }

    setToken(data.session.access_token);
    setUserEmail(data.session.user.email || "");
    loadDashboardData(data.session.access_token);
  }

  async function handleLogout() {
    const supabase = getSupabaseBrowser();
    await supabase.auth.signOut();
    setToken(null);
    setUserEmail("");
    setNotices([]);
    setPhotos([]);
  }

  function startEditNotice(notice: AdminNotice) {
    setEditingNoticeId(notice.id);
    setNTitle(notice.title);
    setNDate(notice.date_label);
    setNCategory(notice.category);
    setNSummary(notice.summary);
    setStatusMsg(null);
  }

  function cancelEditNotice() {
    setEditingNoticeId(null);
    setNTitle("");
    setNDate("");
    setNCategory("Academic");
    setNSummary("");
  }

  async function handleSaveNotice(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setSavingNotice(true);
    setStatusMsg(null);

    try {
      const isEditing = Boolean(editingNoticeId);
      const res = await fetch("/api/admin/notices", {
        method: isEditing ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...(isEditing ? { id: editingNoticeId } : {}),
          title: nTitle,
          date_label: nDate,
          category: nCategory,
          summary: nSummary,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data.error || "Failed to save notice.";
        setStatusMsg({ type: "err", text: msg });
        setModalPopup({ type: "err", title: "Could Not Save Notice", message: msg });
      } else {
        if (isEditing) {
          setNotices((prev) =>
            prev.map((n) => (n.id === editingNoticeId ? data.notice : n))
          );
          cancelEditNotice();
          setStatusMsg({ type: "ok", text: "Notice updated!" });
          setModalPopup({
            type: "ok",
            title: "Notice Updated!",
            message: "Your changes are now live on the website Notice Board.",
          });
        } else {
          setNotices((prev) => [data.notice, ...prev]);
          setNTitle("");
          setNDate("");
          setNSummary("");
          setStatusMsg({ type: "ok", text: "Notice published to website!" });
          setModalPopup({
            type: "ok",
            title: "Notice Published!",
            message: "Your notice is now live on the website Notice Board.",
          });
        }
      }
    } finally {
      setSavingNotice(false);
    }
  }

  async function handleToggleNotice(notice: AdminNotice) {
    if (!token) return;
    const res = await fetch("/api/admin/notices", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id: notice.id, is_active: !notice.is_active }),
    });
    const data = await res.json();
    if (res.ok && data.notice) {
      setNotices((prev) =>
        prev.map((n) => (n.id === notice.id ? data.notice : n))
      );
    }
  }

  async function handleDeleteNotice(id: string) {
    if (!token) return;
    const res = await fetch(`/api/admin/notices?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setNotices((prev) => prev.filter((n) => n.id !== id));
      setStatusMsg({ type: "ok", text: "Notice deleted." });
    }
  }

  async function handleUploadPhotos(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !gFiles || gFiles.length === 0) return;
    setUploadingPhotos(true);
    setStatusMsg(null);

    const supabase = getSupabaseBrowser();
    let uploadedCount = 0;
    let lastError = "";

    try {
      for (const file of Array.from(gFiles)) {
        if (!file.type.startsWith("image/")) {
          lastError = `${file.name} is not an image file.`;
          continue;
        }

        const safeExt = (file.name.split(".").pop() || "jpg").replace(
          /[^a-zA-Z0-9]/g,
          ""
        );
        const storagePath = `${gCategory
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")}/${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 8)}.${safeExt}`;

        // Upload directly from browser to Supabase Storage (bypasses Vercel 4.5MB limit)
        const { error: uploadError } = await supabase.storage
          .from("gallery")
          .upload(storagePath, file, {
            contentType: file.type,
            upsert: false,
          });

        if (uploadError) {
          lastError = uploadError.message;
          continue;
        }

        const { data: publicData } = supabase.storage
          .from("gallery")
          .getPublicUrl(storagePath);

        const res = await fetch("/api/admin/gallery", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            caption: gCaption || `${gCategory} — Gyan Deep Public School`,
            category: gCategory,
            image_url: publicData.publicUrl,
            storage_path: storagePath,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (res.ok && data.photo) {
          setPhotos((prev) => [data.photo, ...prev]);
          uploadedCount += 1;
        } else {
          lastError = data.error || `Failed to save ${file.name}`;
        }
      }

      if (uploadedCount > 0) {
        setGCaption("");
        setGFiles(null);
        const input = document.getElementById(
          "gallery-file-input"
        ) as HTMLInputElement | null;
        if (input) input.value = "";
        const okText = `${uploadedCount} photo${
          uploadedCount > 1 ? "s" : ""
        } uploaded to "${gCategory}"!`;
        setStatusMsg({ type: "ok", text: okText });
        setModalPopup({
          type: "ok",
          title: "Photos Uploaded!",
          message: okText,
        });
      } else {
        const errText = lastError || "Photo upload failed. Please try again.";
        setStatusMsg({ type: "err", text: errText });
        setModalPopup({
          type: "err",
          title: "Upload Failed",
          message: errText,
        });
      }
    } catch (err) {
      const errText =
        err instanceof Error ? err.message : "Upload failed unexpectedly.";
      setStatusMsg({ type: "err", text: errText });
      setModalPopup({
        type: "err",
        title: "Upload Error",
        message: errText,
      });
    } finally {
      setUploadingPhotos(false);
    }
  }

  async function handleDeletePhoto(id: string) {
    if (!token) return;
    const res = await fetch(`/api/admin/gallery?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      setPhotos((prev) => prev.filter((p) => p.id !== id));
      setStatusMsg({ type: "ok", text: "Photo deleted from gallery." });
    }
  }

  if (checkingAuth) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-slate-600 text-sm">
        Loading admin portal...
      </div>
    );
  }

  if (!token) {
    return (
      <section className="py-16 px-4">
        <div className="max-w-md mx-auto bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[var(--primary)] flex items-center justify-center mb-4">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-slate-900 mb-1">
            School Admin Login
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Sign in to add or update Notice Board announcements and Gallery
            photos.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[var(--primary)] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-[var(--primary)] focus:outline-none"
              />
            </div>

            {authError && (
              <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-700">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="w-full py-3 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white font-semibold text-sm btn-interactive cursor-pointer"
            >
              {signingIn ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            School Admin Dashboard
          </h1>
          <p className="text-sm text-slate-600">Signed in as {userEmail}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          className={`mb-6 rounded-xl p-4 text-sm border ${
            statusMsg.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-3 mb-8">
        <button
          type="button"
          onClick={() => setTab("notices")}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
            tab === "notices"
              ? "bg-[var(--primary)] text-white"
              : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Notice Board ({notices.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setTab("gallery")}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
            tab === "gallery"
              ? "bg-[var(--primary)] text-white"
              : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
          }`}
        >
          <ImagePlus className="w-4 h-4" />
          <span>Photo Gallery ({photos.length})</span>
        </button>
      </div>

      {/* Notices Tab */}
      {tab === "notices" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm h-fit">
            <h2 className="font-serif text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              {editingNoticeId ? (
                <Pencil className="w-5 h-5 text-[var(--accent)]" />
              ) : (
                <Plus className="w-5 h-5 text-[var(--accent)]" />
              )}
              {editingNoticeId ? "Edit Notice" : "Add New Notice"}
            </h2>
            <form onSubmit={handleSaveNotice} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={nTitle}
                  onChange={(e) => setNTitle(e.target.value)}
                  placeholder="e.g., Summer Vacation Notice"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={nCategory}
                    onChange={(e) =>
                      setNCategory(e.target.value as AdminNotice["category"])
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white"
                  >
                    <option value="Academic">Academic</option>
                    <option value="Admission">Admission</option>
                    <option value="Holiday">Holiday</option>
                    <option value="Event">Event</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Date / Label *
                  </label>
                  <input
                    type="text"
                    required
                    value={nDate}
                    onChange={(e) => setNDate(e.target.value)}
                    placeholder="e.g., 1 June 2026"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Details *
                </label>
                <textarea
                  rows={3}
                  required
                  value={nSummary}
                  onChange={(e) => setNSummary(e.target.value)}
                  placeholder="Write the notice details..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={savingNotice}
                  className="flex-1 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white font-semibold text-sm btn-interactive cursor-pointer"
                >
                  {savingNotice
                    ? "Saving..."
                    : editingNoticeId
                    ? "Save Changes"
                    : "Publish Notice"}
                </button>
                {editingNoticeId && (
                  <button
                    type="button"
                    onClick={cancelEditNotice}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {notices.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center text-sm text-slate-500">
                No notices in database yet. Add your first notice on the left!
              </div>
            ) : (
              notices.map((notice) => (
                <div
                  key={notice.id}
                  className={`bg-white rounded-2xl p-5 border shadow-sm flex items-start justify-between gap-4 ${
                    notice.is_active
                      ? "border-slate-200"
                      : "border-slate-200 opacity-60"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-[var(--primary)]">
                        {notice.category}
                      </span>
                      <span className="text-xs text-slate-500">
                        {notice.date_label}
                      </span>
                      {!notice.is_active && (
                        <span className="text-[11px] text-amber-700 font-medium">
                          (Hidden)
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-slate-900">
                      {notice.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      {notice.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditNotice(notice)}
                      title="Edit notice"
                      className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleNotice(notice)}
                      title={notice.is_active ? "Hide notice" : "Show notice"}
                      className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      {notice.is_active ? (
                        <Eye className="w-4 h-4" />
                      ) : (
                        <EyeOff className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteNotice(notice.id)}
                      title="Delete notice"
                      className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Gallery Tab */}
      {tab === "gallery" && (
        <div className="space-y-8">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Upload className="w-5 h-5 text-[var(--accent)]" />
              Upload Photos to Gallery
            </h2>
            <form
              onSubmit={handleUploadPhotos}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
            >
              <div className="md:col-span-3">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Album / Category
                </label>
                <select
                  value={gCategory}
                  onChange={(e) => setGCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white"
                >
                  {PHOTO_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Caption (Optional)
                </label>
                <input
                  type="text"
                  value={gCaption}
                  onChange={(e) => setGCaption(e.target.value)}
                  placeholder="e.g., Annual Day Celebration 2026"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="md:col-span-3">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Select Photo(s) *
                </label>
                <input
                  id="gallery-file-input"
                  type="file"
                  accept="image/*"
                  multiple
                  required
                  onChange={(e) => setGFiles(e.target.files)}
                  className="w-full text-sm text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:text-[var(--primary)] file:font-semibold"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={uploadingPhotos}
                  className="w-full py-2.5 px-4 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white font-semibold text-sm btn-interactive cursor-pointer"
                >
                  {uploadingPhotos ? "Uploading..." : "Upload"}
                </button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex flex-col"
              >
                <div className="relative h-44 bg-slate-100">
                  <Image
                    src={photo.image_url}
                    alt={photo.caption}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold text-[var(--primary)]">
                      {photo.category}
                    </span>
                    <p className="text-xs text-slate-700 truncate">
                      {photo.caption}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeletePhoto(photo.id)}
                    title="Delete photo"
                    className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Confirmation Modal Popover */}
      {modalPopup && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setModalPopup(null)}
          className="fixed inset-0 z-[80] bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in max-w-sm w-full bg-white rounded-2xl p-6 border border-slate-200 shadow-2xl text-center"
          >
            <button
              type="button"
              onClick={() => setModalPopup(null)}
              aria-label="Close"
              className="float-right p-1 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div
              className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-3 ${
                modalPopup.type === "ok"
                  ? "bg-emerald-100 text-emerald-600"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {modalPopup.type === "ok" ? (
                <CheckCircle2 className="w-7 h-7" />
              ) : (
                <AlertCircle className="w-7 h-7" />
              )}
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900 mb-1">
              {modalPopup.title}
            </h3>
            <p className="text-sm text-slate-600 mb-5">{modalPopup.message}</p>
            <button
              type="button"
              onClick={() => setModalPopup(null)}
              className="w-full py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white font-semibold text-sm btn-interactive cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
