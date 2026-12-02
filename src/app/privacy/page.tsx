import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "0RootSec Privacy Policy template — review with legal counsel before commercial launch.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal Template"
        title="Privacy Policy"
        description="This policy template outlines how 0RootSec collects, processes, and protects inquiry and engagement data."
        note="[LEGAL REVIEW REQUIRED BEFORE COMMERCIAL LAUNCH]"
      />
      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-[#929C95] leading-relaxed">
          <div className="p-4 border border-[#29332C] bg-[#141C17] rounded-sm font-mono text-xs text-[#F1F5F2]">
            Template Notice: Replace bracketed placeholders with your registered legal entity, jurisdiction, and Data Protection contact before publishing in production.
          </div>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">1. Data Controller</h2>
            <p>
              {siteConfig.legalName}, located at {siteConfig.locationPlaceholder}, acts as the data controller for personal information submitted through this website. Contact: {siteConfig.emails.info}.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">2. Information We Collect</h2>
            <p>
              When you submit a contact inquiry or security assessment request, we collect your name, business email, organization name, job title, target scope description, and communication preferences. We also log minimal technical metadata required for rate limiting and abuse prevention.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">3. Purpose & Legal Basis</h2>
            <p>
              Submitted information is used solely to evaluate scoping requests, respond to business inquiries, establish contractual Rules of Engagement, and deliver authorized security assessments. We do not sell personal data to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">4. Retention & Security</h2>
            <p>
              Inquiry records and engagement artifacts are retained only as long as necessary for business, contractual, or legal obligations. Access is restricted to authorized personnel using encrypted storage and transport.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">5. Your Rights</h2>
            <p>
              Depending on your jurisdiction, you may request access, correction, or deletion of your personal data by contacting {siteConfig.emails.info}.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
