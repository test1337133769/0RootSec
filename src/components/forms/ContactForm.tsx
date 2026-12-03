"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { servicesData } from "@/data/services";
import { siteConfig } from "@/lib/site-config";

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; viaMailto?: boolean; error?: string } | null>(null);

  const [form, setForm] = useState({
    fullName: "",
    businessEmail: "",
    company: "",
    jobTitle: "",
    websiteUrl: "",
    serviceInterested: servicesData[0].title,
    projectDescription: "",
    preferredContactMethod: "Email" as "Email" | "Video Call" | "Phone",
    consentAccepted: false,
    hpField: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.hpField) return;
    setSubmitting(true);
    setResult(null);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (accessKey) {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `[0RootSec Contact] ${form.company} — ${form.serviceInterested}`,
            from_name: form.fullName,
            email: form.businessEmail,
            company: form.company,
            job_title: form.jobTitle,
            website_url: form.websiteUrl || "N/A",
            service: form.serviceInterested,
            preferred_contact: form.preferredContactMethod,
            message: form.projectDescription,
          }),
        });
        const data = await res.json();
        if (data.success) {
          setResult({ ok: true });
          setForm({
            fullName: "",
            businessEmail: "",
            company: "",
            jobTitle: "",
            websiteUrl: "",
            serviceInterested: servicesData[0].title,
            projectDescription: "",
            preferredContactMethod: "Email",
            consentAccepted: false,
            hpField: "",
          });
        } else {
          setResult({ ok: false, error: data.message || "Submission failed." });
        }
      } catch {
        setResult({ ok: false, error: "Network error. Please email 0rootsec@gmail.com directly." });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Fallback for static GitHub Pages without Web3Forms key: open pre-filled email draft
    const subject = encodeURIComponent(`[0RootSec Inquiry] ${form.company} — ${form.serviceInterested}`);
    const body = encodeURIComponent(
      `Name: ${form.fullName} (${form.jobTitle})\nCompany: ${form.company}\nEmail: ${form.businessEmail}\nURL: ${form.websiteUrl || "N/A"}\nService: ${form.serviceInterested}\nPreferred Contact: ${form.preferredContactMethod}\n\nProject Description:\n${form.projectDescription}`
    );
    window.location.href = `mailto:${siteConfig.emails.info}?subject=${subject}&body=${body}`;
    setResult({ ok: true, viaMailto: true });
    setSubmitting(false);
  };

  if (result?.ok) {
    return (
      <div className="border border-[#76C94B] bg-[#101613] p-7 rounded-sm space-y-4">
        <div className="flex items-center gap-2.5 text-[#B5FF45]">
          <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
          <h3 className="font-display text-xl font-semibold text-[#F1F5F2]">
            {result.viaMailto ? "Email Draft Prepared" : "Inquiry Sent Successfully"}
          </h3>
        </div>
        <p className="text-sm text-[#929C95] leading-relaxed">
          {result.viaMailto
            ? `Your email client has been opened with your inquiry addressed to ${siteConfig.emails.info}. Please click Send in your email app.`
            : "Thank you for contacting 0RootSec. We will respond via your preferred contact method."}
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="text-xs font-mono text-[#B5FF45] hover:underline"
        >
          Submit another inquiry →
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#29332C] bg-[#101613] p-6 sm:p-8 rounded-sm space-y-5"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-hp">Leave this field blank</label>
        <input
          id="contact-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.hpField}
          onChange={(e) => setForm({ ...form, hpField: e.target.value })}
        />
      </div>

      {result && !result.ok && (
        <div
          role="alert"
          className="p-4 border border-[#EF4444]/60 bg-[#EF4444]/10 rounded-sm flex items-start gap-2.5 text-sm text-[#F1F5F2]"
        >
          <AlertCircle className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{result.error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="fullName" className="block text-xs font-mono uppercase text-[#929C95]">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            minLength={2}
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Alex Morgan"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] placeholder:text-[#5F6B63] focus:border-[#B5FF45] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="businessEmail" className="block text-xs font-mono uppercase text-[#929C95]">
            Business Email *
          </label>
          <input
            id="businessEmail"
            type="email"
            required
            value={form.businessEmail}
            onChange={(e) => setForm({ ...form, businessEmail: e.target.value })}
            placeholder="alex@company.com"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] placeholder:text-[#5F6B63] focus:border-[#B5FF45] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="company" className="block text-xs font-mono uppercase text-[#929C95]">
            Company *
          </label>
          <input
            id="company"
            type="text"
            required
            minLength={2}
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Organization Name"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] placeholder:text-[#5F6B63] focus:border-[#B5FF45] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="jobTitle" className="block text-xs font-mono uppercase text-[#929C95]">
            Job Title *
          </label>
          <input
            id="jobTitle"
            type="text"
            required
            minLength={2}
            value={form.jobTitle}
            onChange={(e) => setForm({ ...form, jobTitle: e.target.value })}
            placeholder="VP of Engineering / CISO"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] placeholder:text-[#5F6B63] focus:border-[#B5FF45] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="websiteUrl" className="block text-xs font-mono uppercase text-[#929C95]">
            Website or Application URL (Optional)
          </label>
          <input
            id="websiteUrl"
            type="url"
            value={form.websiteUrl}
            onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
            placeholder="https://app.company.com"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] placeholder:text-[#5F6B63] focus:border-[#B5FF45] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="serviceInterested" className="block text-xs font-mono uppercase text-[#929C95]">
            Service Interested In *
          </label>
          <select
            id="serviceInterested"
            value={form.serviceInterested}
            onChange={(e) => setForm({ ...form, serviceInterested: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
          >
            {servicesData.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="General Security Advisory">General Security Advisory</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <span className="block text-xs font-mono uppercase text-[#929C95]">
          Preferred Contact Method *
        </span>
        <div className="grid grid-cols-3 gap-3">
          {(["Email", "Video Call", "Phone"] as const).map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => setForm({ ...form, preferredContactMethod: method })}
              className={`py-2 px-3 text-xs font-mono border rounded-sm transition-colors ${
                form.preferredContactMethod === method
                  ? "border-[#B5FF45] bg-[#141C17] text-[#B5FF45]"
                  : "border-[#29332C] bg-[#080B0A] text-[#929C95] hover:text-[#F1F5F2]"
              }`}
            >
              {method}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="projectDescription" className="block text-xs font-mono uppercase text-[#929C95]">
          Project Description *
        </label>
        <textarea
          id="projectDescription"
          required
          minLength={20}
          rows={4}
          value={form.projectDescription}
          onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
          placeholder="Outline your target systems, objectives, and any relevant timeline constraints..."
          className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] placeholder:text-[#5F6B63] focus:border-[#B5FF45] focus:outline-none"
        />
      </div>

      <div className="flex items-start gap-3 pt-1">
        <input
          id="consentAccepted"
          type="checkbox"
          required
          checked={form.consentAccepted}
          onChange={(e) => setForm({ ...form, consentAccepted: e.target.checked })}
          className="mt-1 h-4 w-4 accent-[#B5FF45] bg-[#080B0A] border-[#29332C]"
        />
        <label htmlFor="consentAccepted" className="text-xs text-[#929C95] leading-relaxed">
          I agree to the{" "}
          <Link href="/privacy" className="text-[#B5FF45] hover:underline">
            Privacy Policy
          </Link>{" "}
          and consent to 0RootSec processing this inquiry. I understand that submitting this
          form does not authorize security testing.
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#B5FF45] text-[#080B0A] hover:bg-[#c5ff6b] disabled:opacity-60 rounded-sm transition-colors"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            Send Inquiry
          </>
        )}
      </button>
    </form>
  );
}
