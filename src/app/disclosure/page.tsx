import type { Metadata } from "next";
import { ShieldAlert, Ban, CheckCircle2, Mail } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Responsible Disclosure Policy",
  description:
    "0RootSec Vulnerability Disclosure Policy: how to report security vulnerabilities affecting 0RootSec-owned assets, scope, and prohibited activities.",
  alternates: { canonical: "/disclosure" },
};

export default function DisclosurePage() {
  return (
    <>
      <PageHeader
        eyebrow="Security & Trust"
        title="Responsible Disclosure Policy"
        description="0RootSec welcomes responsible reports of security vulnerabilities affecting 0RootSec-owned infrastructure and web properties."
      />

      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Reporting Channel */}
          <div className="border border-[#B5FF45]/40 bg-[#141C17] p-6 sm:p-8 rounded-sm space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs text-[#B5FF45]">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>DISCLOSURE CHANNEL</span>
            </div>
            <p className="text-sm text-[#F1F5F2]">
              Report suspected vulnerabilities affecting 0RootSec assets to:{" "}
              <span className="font-mono text-[#B5FF45]">{siteConfig.emails.disclosure}</span>
            </p>
            <p className="text-xs text-[#929C95]">
              Please include a clear description, affected URL/endpoint, steps to reproduce,
              and potential security impact. PGP key details should be published here once
              configured.
            </p>
          </div>

          {/* Scope */}
          <div className="border border-[#29332C] bg-[#101613] p-7 rounded-sm space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">
              Systems in Scope
            </h2>
            <ul className="space-y-2.5 text-sm text-[#929C95]">
              {[
                "Publicly accessible 0RootSec web properties operated directly on our primary domain.",
                "Public API endpoints directly operated by 0RootSec.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#76C94B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs font-mono text-[#5F6B63]">
              Out of scope: Third-party SaaS providers, client-owned domains, and physical infrastructure.
            </p>
          </div>

          {/* Prohibited Activities */}
          <div className="border border-[#29332C] bg-[#101613] p-7 rounded-sm space-y-4">
            <div className="flex items-center gap-2 text-[#F1F5F2]">
              <Ban className="w-5 h-5 text-[#EF4444]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold">
                Prohibited Activities
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-[#929C95]">
              {[
                "Accessing, exfiltrating, modifying, or deleting data belonging to other users or clients.",
                "Denial-of-service (DoS/DDoS), resource exhaustion, or automated high-volume brute-force attacks.",
                "Social engineering, phishing, or physical security testing against 0RootSec personnel.",
                "Publicly disclosing a vulnerability prior to coordinated remediation and verification.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Handling Process */}
          <div className="border border-[#29332C] bg-[#101613] p-7 rounded-sm space-y-3">
            <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">
              How Reports Are Handled
            </h2>
            <p className="text-sm text-[#929C95] leading-relaxed">
              Every valid report is triaged by our security engineering team. We acknowledge
              receipt, validate reproducibility, prioritize remediation based on real-world
              impact, and notify the reporter once a fix has been deployed and verified.
            </p>
            <p className="text-xs font-mono text-[#76C94B]">
              Note: 0RootSec does not currently operate a paid public bug bounty program unless explicitly announced.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
