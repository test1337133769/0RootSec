import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "0RootSec Cookie Policy template detailing essential and session cookies.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal Template"
        title="Cookie Policy"
        description="How 0RootSec uses essential cookies for security, authentication, and site functionality."
        note="[LEGAL REVIEW REQUIRED BEFORE COMMERCIAL LAUNCH]"
      />
      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-[#929C95] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">1. Minimal Cookie Footprint</h2>
            <p>
              0RootSec prioritizes privacy and avoids third-party advertising trackers. This website does not require user accounts or tracking cookies for browsing or submitting assessment inquiries.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">2. Categories of Cookies</h2>
            <ul className="list-disc list-inside space-y-1.5">
              <li><strong className="text-[#F1F5F2]">Strictly Necessary:</strong> Technical security tokens if enabled by your hosting provider (e.g., Cloudflare bot/WAF protection).</li>
              <li><strong className="text-[#F1F5F2]">Analytics (If Enabled Later):</strong> Privacy-preserving, aggregate traffic metrics only if configured by the site operator.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">3. Contact</h2>
            <p>
              Questions regarding this Cookie Policy may be directed to {siteConfig.emails.info}.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
