import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldAlert } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { MethodologyTimeline } from "@/components/methodology/MethodologyTimeline";
import { methodologyPhases, referencedStandards } from "@/data/methodology";

export const metadata: Metadata = {
  title: "Engagement Methodology",
  description:
    "Explore 0RootSec's 10-phase offensive security methodology from Discovery and Rules of Engagement to Controlled Exploitation, Reporting, and Retesting.",
  alternates: { canonical: "/methodology" },
};

export default function MethodologyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Engagement Lifecycle"
        title="Structured Offensive Methodology"
        description="Every 0RootSec assessment follows a disciplined ten-phase lifecycle—ensuring documented authorization, safe execution, reproducible findings, and verified remediation."
      />

      {/* Interactive Timeline */}
      <section className="border-b border-[#29332C] bg-[#080B0A] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
                Interactive Lifecycle Explorer
              </h2>
              <p className="text-sm text-[#929C95] mt-1">
                Select any phase below to inspect activities and deliverables.
              </p>
            </div>
            <span className="font-mono text-xs text-[#76C94B]">
              01 → 10 END-TO-END PROCESS
            </span>
          </div>

          <MethodologyTimeline />
        </div>
      </section>

      {/* Authorization Gate Notice */}
      <section className="border-b border-[#29332C] bg-[#101613] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border border-[#B5FF45]/40 bg-[#141C17] p-6 sm:p-8 rounded-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <ShieldAlert className="w-6 h-6 text-[#B5FF45] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="font-display text-lg font-semibold text-[#F1F5F2]">
                  Mandatory Written Authorization & Agreed Scope
                </h2>
                <p className="text-sm text-[#929C95] max-w-3xl">
                  No active testing ever begins without signed Rules of Engagement and
                  documented authorization from the asset owner. Out-of-scope targets and
                  denial-of-service vectors are strictly excluded.
                </p>
              </div>
            </div>
            <Link
              href="/rules-of-engagement"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-mono uppercase tracking-wider border border-[#29332C] bg-[#080B0A] text-[#F1F5F2] hover:border-[#B5FF45] rounded-sm shrink-0"
            >
              Read Rules of Engagement
              <ArrowUpRight className="w-3.5 h-3.5 text-[#B5FF45]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Complete Phase Matrix */}
      <section className="border-b border-[#29332C] bg-[#080B0A] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
            Full Phase Breakdown
          </h2>
          <div className="divide-y divide-[#29332C] border border-[#29332C] bg-[#101613] rounded-sm">
            {methodologyPhases.map((phase) => (
              <div
                key={phase.number}
                className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
              >
                <div className="lg:col-span-3 flex items-center gap-3">
                  <span className="font-mono text-sm font-semibold text-[#B5FF45]">
                    {phase.number}
                  </span>
                  <h3 className="text-base font-semibold text-[#F1F5F2]">
                    {phase.title}
                  </h3>
                </div>
                <p className="lg:col-span-5 text-sm text-[#929C95]">
                  {phase.summary}
                </p>
                <div className="lg:col-span-4 text-xs font-mono text-[#76C94B]">
                  Output: <span className="text-[#F1F5F2]">{phase.output}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Referenced Standards */}
      <section className="bg-[#101613] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
              Referenced Technical Standards
            </h2>
            <p className="text-sm text-[#929C95]">
              Our assessments align with industry-recognized testing frameworks. Alignment
              does not imply formal certification or accreditation.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {referencedStandards.map((std) => (
              <div
                key={std.name}
                className="border border-[#29332C] bg-[#080B0A] p-6 rounded-sm space-y-2"
              >
                <p className="font-mono text-xs text-[#B5FF45]">{std.name}</p>
                <h3 className="text-sm font-semibold text-[#F1F5F2]">
                  {std.fullName}
                </h3>
                <p className="text-xs text-[#929C95] leading-relaxed">{std.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
