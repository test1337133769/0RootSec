import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Rules of Engagement",
  description:
    "Standard 0RootSec Rules of Engagement framework governing authorized offensive security assessments.",
  alternates: { canonical: "/rules-of-engagement" },
};

export default function RulesOfEngagementPage() {
  return (
    <>
      <PageHeader
        eyebrow="Governance & Authorization"
        title="Rules of Engagement (RoE)"
        description="Standard operational guardrails that govern every authorized 0RootSec penetration test and Red Team engagement."
        note="[TEMPLATE — FINALIZED PER CLIENT ENGAGEMENT]"
      />
      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-[#929C95] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">1. Written Authorization Requirement</h2>
            <p>
              Prior to any active reconnaissance or exploitation, the client must execute a formal Authorization Letter confirming legal ownership (or explicit third-party consent) for all in-scope hostnames, IP ranges, applications, and cloud accounts.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">2. Scope & Exclusions</h2>
            <p>
              Testing is strictly confined to assets listed in the Statement of Work. Unless explicitly authorized in writing, denial-of-service (DoS) testing, destructive payloads, social engineering, and physical intrusion are prohibited.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">3. Safe Exploitation & Data Handling</h2>
            <p>
              When validating vulnerabilities such as SQL injection or unauthorized data access, analysts extract only the minimum proof-of-concept metadata (such as database version or user ID) required to prove impact—never bulk customer records.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">4. Emergency Escalation & Stop Procedure</h2>
            <p>
              Both parties designate primary and secondary technical contacts before testing begins. If unexpected service degradation occurs, testing is paused immediately and the client contact is notified.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
