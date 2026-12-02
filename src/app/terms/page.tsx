import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "0RootSec Terms of Service template — review with legal counsel before commercial launch.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal Template"
        title="Terms of Service"
        description="Governing terms for use of the 0RootSec website."
        note="[LEGAL REVIEW REQUIRED BEFORE COMMERCIAL LAUNCH]"
      />
      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-[#929C95] leading-relaxed">
          <div className="p-4 border border-[#29332C] bg-[#141C17] rounded-sm font-mono text-xs text-[#F1F5F2]">
            Template Notice: Have qualified legal counsel adapt governing law, liability caps, and indemnification clauses for your operating jurisdiction.
          </div>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">1. Acceptance of Terms</h2>
            <p>
              By accessing this website operated by {siteConfig.legalName}, you agree to these Terms of Service. Professional security testing services are governed separately by a mutually executed Master Services Agreement (MSA), Statement of Work (SoW), and Rules of Engagement (RoE).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">2. No Automatic Authorization</h2>
            <p>
              Submitting an assessment request or contact form does not establish a client relationship or authorize security testing. Active testing begins only after written authorization is executed.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">3. No Guarantee of Complete Security</h2>
            <p>
              Security assessments evaluate systems at a specific point in time within an agreed scope. 0RootSec does not warrant that any system is completely free of vulnerabilities or compliant with any specific regulatory standard.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">4. Acceptable Use</h2>
            <p>
              You agree not to misuse this website, attempt unauthorized access to backend endpoints, or submit assets you do not own or lack legal authority to have assessed.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
