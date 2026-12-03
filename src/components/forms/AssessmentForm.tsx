"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, AlertTriangle, Loader2, ShieldCheck } from "lucide-react";
import { servicesData } from "@/data/services";
import { siteConfig } from "@/lib/site-config";

export function AssessmentForm() {
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; viaMailto?: boolean; error?: string } | null>(null);

  const [form, setForm] = useState(() => {
    const svc =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("service")
        : null;
    return {
      organizationName: "",
      contactName: "",
      contactEmail: "",
      contactPhone: "",
      assessmentType: svc || servicesData[0].title,
      numberOfAssets: "1–3 applications / endpoints",
      applicationType: "Web Application & REST/GraphQL API",
      desiredTimeline: "Within 30 days",
      scopeDescription: "",
      additionalRequirements: "",
      authorizationConfirmed: false,
      hpField: "",
    };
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
            subject: `[0RootSec Assessment Request] ${form.organizationName} — ${form.assessmentType}`,
            organization: form.organizationName,
            from_name: form.contactName,
            email: form.contactEmail,
            phone: form.contactPhone || "N/A",
            assessment_type: form.assessmentType,
            assets: form.numberOfAssets,
            stack: form.applicationType,
            timeline: form.desiredTimeline,
            scope: form.scopeDescription,
            additional_requirements: form.additionalRequirements || "None",
          }),
        });
        const data = await res.json();
        if (data.success) {
          setResult({ ok: true });
          setForm({
            organizationName: "",
            contactName: "",
            contactEmail: "",
            contactPhone: "",
            assessmentType: servicesData[0].title,
            numberOfAssets: "1–3 applications / endpoints",
            applicationType: "Web Application & REST/GraphQL API",
            desiredTimeline: "Within 30 days",
            scopeDescription: "",
            additionalRequirements: "",
            authorizationConfirmed: false,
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
    const subject = encodeURIComponent(`[0RootSec Assessment Request] ${form.organizationName} — ${form.assessmentType}`);
    const body = encodeURIComponent(
      `Organization: ${form.organizationName}\nContact: ${form.contactName} (${form.contactEmail})\nPhone: ${form.contactPhone || "N/A"}\nAssessment Type: ${form.assessmentType}\nAssets: ${form.numberOfAssets}\nStack: ${form.applicationType}\nTimeline: ${form.desiredTimeline}\n\nScope:\n${form.scopeDescription}\n\nAdditional:\n${form.additionalRequirements || "None"}`
    );
    window.location.href = `mailto:${siteConfig.emails.info}?subject=${subject}&body=${body}`;
    setResult({ ok: true, viaMailto: true });
    setSubmitting(false);
  };

  if (result?.ok) {
    return (
      <div className="border border-[#76C94B] bg-[#101613] p-8 rounded-sm space-y-4">
        <div className="flex items-center gap-2.5 text-[#B5FF45]">
          <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
          <h3 className="font-display text-2xl font-semibold text-[#F1F5F2]">
            {result.viaMailto ? "Assessment Email Draft Prepared" : "Scoping Request Received"}
          </h3>
        </div>
        <p className="text-sm text-[#929C95] leading-relaxed">
          {result.viaMailto
            ? `Your email client has been opened with your scoping request addressed to ${siteConfig.emails.info}. Please click Send in your email app.`
            : "Your assessment request has been sent to 0RootSec. No automated scanning is performed on submitted targets. We will follow up with Rules of Engagement."}
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="text-xs font-mono text-[#B5FF45] hover:underline"
        >
          Submit another assessment request →
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#29332C] bg-[#101613] p-6 sm:p-8 rounded-sm space-y-6"
    >
      <div className="border border-[#B5FF45]/45 bg-[#141C17] p-4 rounded-sm flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-[#B5FF45] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-[#F1F5F2] leading-relaxed">
          Only submit assets that you own or have explicit authorization to have assessed.
          Submission of this form does not authorize security testing.
        </p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="asm-hp">Leave blank</label>
        <input
          id="asm-hp"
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
          <label htmlFor="organizationName" className="block text-xs font-mono uppercase text-[#929C95]">
            Organization Name *
          </label>
          <input
            id="organizationName"
            type="text"
            required
            minLength={2}
            value={form.organizationName}
            onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
            placeholder="Acme Financial Corp"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contactName" className="block text-xs font-mono uppercase text-[#929C95]">
            Primary Contact Name *
          </label>
          <input
            id="contactName"
            type="text"
            required
            minLength={2}
            value={form.contactName}
            onChange={(e) => setForm({ ...form, contactName: e.target.value })}
            placeholder="Jordan Lee"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contactEmail" className="block text-xs font-mono uppercase text-[#929C95]">
            Business Email *
          </label>
          <input
            id="contactEmail"
            type="email"
            required
            value={form.contactEmail}
            onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
            placeholder="security@company.com"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contactPhone" className="block text-xs font-mono uppercase text-[#929C95]">
            Phone / Signal (Optional)
          </label>
          <input
            id="contactPhone"
            type="text"
            value={form.contactPhone}
            onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
            placeholder="+1 (555) 010-9900"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="assessmentType" className="block text-xs font-mono uppercase text-[#929C95]">
            Assessment Type *
          </label>
          <select
            id="assessmentType"
            value={form.assessmentType}
            onChange={(e) => setForm({ ...form, assessmentType: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
          >
            {servicesData.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Multi-Domain VAPT Engagement">Multi-Domain VAPT Engagement</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="numberOfAssets" className="block text-xs font-mono uppercase text-[#929C95]">
            Estimated Number of Assets *
          </label>
          <select
            id="numberOfAssets"
            value={form.numberOfAssets}
            onChange={(e) => setForm({ ...form, numberOfAssets: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
          >
            <option value="1–3 applications / endpoints">1–3 applications / endpoints</option>
            <option value="4–10 applications / endpoints">4–10 applications / endpoints</option>
            <option value="11–25 assets / IP ranges">11–25 assets / IP ranges</option>
            <option value="25+ enterprise assets">25+ enterprise assets</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="applicationType" className="block text-xs font-mono uppercase text-[#929C95]">
            Application / Environment Type *
          </label>
          <input
            id="applicationType"
            type="text"
            required
            value={form.applicationType}
            onChange={(e) => setForm({ ...form, applicationType: e.target.value })}
            placeholder="e.g. SaaS Web App, GraphQL API, AWS"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="desiredTimeline" className="block text-xs font-mono uppercase text-[#929C95]">
            Desired Timeline *
          </label>
          <select
            id="desiredTimeline"
            value={form.desiredTimeline}
            onChange={(e) => setForm({ ...form, desiredTimeline: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] focus:border-[#B5FF45] focus:outline-none"
          >
            <option value="Immediate (1–2 weeks)">Immediate (1–2 weeks)</option>
            <option value="Within 30 days">Within 30 days</option>
            <option value="This quarter">This quarter</option>
            <option value="Planning / Exploratory">Planning / Exploratory</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="scopeDescription" className="block text-xs font-mono uppercase text-[#929C95]">
          Scope Description *
        </label>
        <textarea
          id="scopeDescription"
          required
          minLength={25}
          rows={4}
          value={form.scopeDescription}
          onChange={(e) => setForm({ ...form, scopeDescription: e.target.value })}
          placeholder="Describe target URLs/environments (staging vs. production), user roles, API count, or cloud accounts in scope..."
          className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] placeholder:text-[#5F6B63] focus:border-[#B5FF45] focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="additionalRequirements" className="block text-xs font-mono uppercase text-[#929C95]">
          Additional Requirements (Optional)
        </label>
        <textarea
          id="additionalRequirements"
          rows={3}
          value={form.additionalRequirements}
          onChange={(e) => setForm({ ...form, additionalRequirements: e.target.value })}
          placeholder="NDA requirements, VPN/allowlisting constraints, or specific compliance deadlines..."
          className="w-full px-3.5 py-2.5 text-sm bg-[#080B0A] border border-[#29332C] rounded-sm text-[#F1F5F2] placeholder:text-[#5F6B63] focus:border-[#B5FF45] focus:outline-none"
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="authorizationConfirmed"
          type="checkbox"
          required
          checked={form.authorizationConfirmed}
          onChange={(e) =>
            setForm({ ...form, authorizationConfirmed: e.target.checked })
          }
          className="mt-1 h-4 w-4 accent-[#B5FF45] bg-[#080B0A] border-[#29332C]"
        />
        <label htmlFor="authorizationConfirmed" className="text-xs text-[#929C95] leading-relaxed">
          I confirm that I own or have explicit legal authority over the assets described
          above, and I understand that submitting this form does not authorize active
          security testing.
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#B5FF45] text-[#080B0A] hover:bg-[#c5ff6b] disabled:opacity-60 rounded-sm transition-colors"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Submitting Request...
          </>
        ) : (
          <>
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            Submit Assessment Request
          </>
        )}
      </button>
    </form>
  );
}
