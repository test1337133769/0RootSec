import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { industriesData } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries & Threat Profiles",
  description:
    "Domain-specific security risks and VAPT focus areas across Fintech, Banking, SaaS, E-commerce, Healthcare, Technology Startups, and Enterprise Organizations.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sector Threat Profiles"
        title="Security Risks Across Modern Industries"
        description="Different sectors face distinct attack surfaces, regulatory pressures, and business-logic risks. Below are the threat patterns we focus on—without fabricating client rosters."
      />

      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="divide-y divide-[#29332C] border border-[#29332C] bg-[#101613] rounded-sm">
            {industriesData.map((ind) => (
              <article
                key={ind.id}
                id={ind.id}
                className="p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5 space-y-3">
                  <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
                    {ind.name}
                  </h2>
                  <p className="text-sm text-[#929C95] leading-relaxed">
                    {ind.summary}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    {ind.recommendedServices.map((svc) => (
                      <span
                        key={svc}
                        className="px-2.5 py-1 text-[11px] font-mono border border-[#29332C] bg-[#080B0A] text-[#76C94B] rounded-sm"
                      >
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 border border-[#29332C] bg-[#080B0A] p-6 rounded-sm space-y-3">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#B5FF45]">
                    Primary Attack Vectors
                  </p>
                  <ul className="space-y-2.5">
                    {ind.keyRisks.map((risk) => (
                      <li
                        key={risk}
                        className="flex items-start gap-2.5 text-sm text-[#F1F5F2]"
                      >
                        <AlertTriangle
                          className="w-4 h-4 text-[#76C94B] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="border border-[#29332C] bg-[#141C17] p-8 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">
                Need an assessment tailored to your architecture?
              </h2>
              <p className="text-sm text-[#929C95] mt-1">
                Tell us about your stack and compliance context to receive a custom scope.
              </p>
            </div>
            <Link
              href="/request-assessment"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#B5FF45] text-[#080B0A] hover:bg-[#c5ff6b] rounded-sm shrink-0"
            >
              Request Assessment
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
