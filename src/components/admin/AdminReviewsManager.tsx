"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Lock,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  LogOut,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import type { ClientReview } from "@/lib/reviews-store";
import { servicesData } from "@/data/services";

export function AdminReviewsManager() {
  const [statusLoading, setStatusLoading] = useState(true);
  const [configured, setConfigured] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [formMsg, setFormMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    clientName: "",
    role: "",
    company: "",
    serviceTaken: servicesData[0].title,
    rating: 5,
    reviewText: "",
    published: true,
  });

  const loadReviews = useCallback(async () => {
    const res = await fetch("/api/reviews?all=1");
    if (res.ok) {
      const data = await res.json();
      setReviews(data.reviews || []);
    }
  }, []);

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((d) => {
        setConfigured(Boolean(d.configured));
        setAuthenticated(Boolean(d.authenticated));
        if (d.authenticated) {
          loadReviews();
        }
      })
      .finally(() => setStatusLoading(false));
  }, [loadReviews]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthSubmitting(true);
    setAuthError(null);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Authentication failed.");
      } else {
        setAuthenticated(true);
        setPassword("");
        await loadReviews();
      }
    } catch {
      setAuthError("Network error while signing in.");
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setReviews([]);
  };

  const handleCreateReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFormMsg(null);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormMsg({ ok: false, text: data.error || "Failed to save review." });
      } else {
        setFormMsg({ ok: true, text: "Review saved successfully." });
        setForm({
          clientName: "",
          role: "",
          company: "",
          serviceTaken: servicesData[0].title,
          rating: 5,
          reviewText: "",
          published: true,
        });
        await loadReviews();
      }
    } catch {
      setFormMsg({ ok: false, text: "Network error while saving review." });
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (id: string, nextState: boolean) => {
    const res = await fetch(`/api/reviews/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: nextState }),
    });
    if (res.ok) {
      await loadReviews();
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/reviews/${id}`, { method: "DELETE" });
    if (res.ok) {
      await loadReviews();
    }
  };

  if (statusLoading) {
    return (
      <div className="flex items-center justify-center py-16 text-xs font-mono text-[#929C95]">
        <Loader2 className="w-4 h-4 animate-spin mr-2" aria-hidden="true" />
        Checking admin session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md border border-[#29332C] bg-[#101613] p-7 sm:p-8 rounded-sm space-y-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#B5FF45]">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>ADMIN REVIEW MANAGER</span>
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
            Administrator Sign In
          </h2>
          <p className="text-xs text-[#929C95]">
            Sign in with your `ADMIN_PASSWORD` environment secret to upload, publish, or
            remove client reviews.
          </p>
        </div>

        {!configured && (
          <div className="p-3.5 border border-[#B5FF45]/40 bg-[#141C17] rounded-sm text-xs text-[#929C95]">
            <strong className="text-[#F1F5F2]">Setup Required:</strong> Add{" "}
            <code className="text-[#B5FF45]">ADMIN_PASSWORD=your-strong-password</code> to{" "}
            <code className="text-[#F1F5F2]">.env.local</code> (and your hosting
            dashboard), then restart the server.
          </div>
        )}

        {authError && (
          <div className="p-3 border border-[#EF4444]/60 bg-[#EF4444]/10 rounded-sm text-xs text-[#F1F5F2] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#EF4444] shrink-0" aria-hidden="true" />
            <span>{authError}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="block text-xs font-mono uppercase text-[#929C95]">
              Admin Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter ADMIN_PASSWORD"
              className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={authSubmitting || !configured}
            className="w-full py-2.5 text-sm font-semibold bg-[#B5FF45] text-[#080B0A] hover:bg-[#c5ff6b] disabled:opacity-50 rounded-sm"
          >
            {authSubmitting ? "Verifying..." : "Sign In"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between gap-4 border-b border-[#29332C] pb-4">
        <div>
          <p className="font-mono text-xs text-[#B5FF45]">AUTHENTICATED SESSION</p>
          <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
            Upload & Manage Client Reviews
          </h2>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono border border-[#29332C] bg-[#101613] text-[#929C95] hover:text-[#F1F5F2] rounded-sm"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          Sign Out
        </button>
      </div>

      {/* Upload Form */}
      <form
        onSubmit={handleCreateReview}
        className="border border-[#29332C] bg-[#101613] p-6 sm:p-8 rounded-sm space-y-5"
      >
        <h3 className="font-display text-lg font-semibold text-[#F1F5F2] flex items-center gap-2">
          <Plus className="w-4 h-4 text-[#B5FF45]" aria-hidden="true" />
          Add Verified Client Review
        </h3>

        {formMsg && (
          <div
            className={`p-3.5 border rounded-sm text-xs flex items-center gap-2 ${
              formMsg.ok
                ? "border-[#76C94B] bg-[#141C17] text-[#F1F5F2]"
                : "border-[#EF4444]/60 bg-[#EF4444]/10 text-[#F1F5F2]"
            }`}
          >
            {formMsg.ok ? (
              <CheckCircle2 className="w-4 h-4 text-[#B5FF45]" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
            )}
            <span>{formMsg.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="rev-name" className="block text-xs font-mono uppercase text-[#929C95]">
              Client Name *
            </label>
            <input
              id="rev-name"
              type="text"
              required
              value={form.clientName}
              onChange={(e) => setForm({ ...form, clientName: e.target.value })}
              placeholder="e.g. Sarah Jenkins"
              className="w-full px-3 py-2 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="rev-role" className="block text-xs font-mono uppercase text-[#929C95]">
              Role / Title *
            </label>
            <input
              id="rev-role"
              type="text"
              required
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              placeholder="e.g. CTO"
              className="w-full px-3 py-2 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="rev-company" className="block text-xs font-mono uppercase text-[#929C95]">
              Company *
            </label>
            <input
              id="rev-company"
              type="text"
              required
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              placeholder="e.g. Acme Payments"
              className="w-full px-3 py-2 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="rev-service" className="block text-xs font-mono uppercase text-[#929C95]">
              Service Taken *
            </label>
            <select
              id="rev-service"
              value={form.serviceTaken}
              onChange={(e) => setForm({ ...form, serviceTaken: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
            >
              {servicesData.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="rev-rating" className="block text-xs font-mono uppercase text-[#929C95]">
              Rating (1–5) *
            </label>
            <select
              id="rev-rating"
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
              className="w-full px-3 py-2 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} / 5 Stars
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="rev-text" className="block text-xs font-mono uppercase text-[#929C95]">
            Review Text *
          </label>
          <textarea
            id="rev-text"
            required
            minLength={15}
            rows={3}
            value={form.reviewText}
            onChange={(e) => setForm({ ...form, reviewText: e.target.value })}
            placeholder="Paste the verified client quote here..."
            className="w-full px-3 py-2 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <input
            id="rev-published"
            type="checkbox"
            checked={form.published}
            onChange={(e) => setForm({ ...form, published: e.target.checked })}
            className="h-4 w-4 accent-[#B5FF45]"
          />
          <label htmlFor="rev-published" className="text-xs text-[#929C95]">
            Publish immediately on the homepage
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#B5FF45] text-[#080B0A] hover:bg-[#c5ff6b] disabled:opacity-50 rounded-sm"
        >
          {saving ? "Saving..." : "Save Review"}
        </button>
      </form>

      {/* Existing Reviews */}
      <div className="space-y-4">
        <h3 className="font-display text-lg font-semibold text-[#F1F5F2]">
          Stored Reviews ({reviews.length})
        </h3>
        {reviews.length === 0 ? (
          <p className="text-sm text-[#929C95]">No reviews uploaded yet.</p>
        ) : (
          <div className="divide-y divide-[#29332C] border border-[#29332C] bg-[#101613] rounded-sm">
            {reviews.map((r) => (
              <div
                key={r.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-3xl">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-[#B5FF45]">{r.company}</span>
                    <span className="text-[#5F6B63]">•</span>
                    <span className="text-[#929C95]">{r.serviceTaken}</span>
                    <span className="text-[#5F6B63]">•</span>
                    <span className={r.published ? "text-[#76C94B]" : "text-[#F59E0B]"}>
                      {r.published ? "Published" : "Hidden"}
                    </span>
                  </div>
                  <p className="text-sm text-[#F1F5F2]">&ldquo;{r.reviewText}&rdquo;</p>
                  <p className="text-xs text-[#929C95]">
                    — {r.clientName}, {r.role} ({r.rating}/5)
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggle(r.id, !r.published)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono border border-[#29332C] bg-[#080B0A] text-[#F1F5F2] hover:border-[#B5FF45] rounded-sm"
                  >
                    {r.published ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        Hide
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        Publish
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(r.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono border border-[#EF4444]/40 bg-[#080B0A] text-[#EF4444] hover:bg-[#EF4444]/10 rounded-sm"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
