import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about 0RootSec, our offensive security mission, manual-first testing philosophy, technical standards, and responsible disclosure commitments.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About 0RootSec"
        title="Offensive Security. Measurable Resilience."
        description="0RootSec is an independent cybersecurity consultancy focused on Vulnerability Assessment and Penetration Testing (VAPT) for engineering-led organizations."
      />

      {/* Who We Are & Mission */}
      <section className="border-b border-[#29332C] bg-[#080B0A] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="relative aspect-[21/9] w-full border border-[#29332C] rounded-sm overflow-hidden bg-[#101613]">
            <Image
              src="/images/0rootsec-architecture.jpg"
              alt="0RootSec Offensive Security Architecture Visual"
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
              Who We Are
            </h2>
            <p className="text-sm sm:text-base text-[#929C95] leading-relaxed">
              0RootSec is built around a straightforward principle: security assessments should
              uncover real, exploitable risk—not produce inflated automated scanner PDFs.
              We partner with software teams, technology startups, and enterprise
              organizations to stress-test applications, APIs, cloud control planes, and
              networks before adversaries do.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
              Our Mission
            </h2>
            <p className="text-sm sm:text-base text-[#929C95] leading-relaxed">
              Our mission is to help organizations achieve measurable resilience by
              identifying high-impact weaknesses early, demonstrating their real-world
              exploitability safely, and guiding engineering teams to durable remediation.
            </p>
            <h3 className="font-display text-xl font-semibold text-[#F1F5F2] pt-4">
              Our Approach
            </h3>
            <p className="text-sm sm:text-base text-[#929C95] leading-relaxed">
              Every engagement combines structured reconnaissance, threat modeling of
              business-critical workflows, and manual exploitation. We work directly with
              your engineering and security teams—providing clear reproduction steps and
              retesting fixes until verified closed.
            </p>
          </div>
          </div>
        </div>
      </section>

      {/* Security Philosophy & Standards */}
      <section className="border-b border-[#29332C] bg-[#101613] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-[#29332C] bg-[#080B0A] p-7 rounded-sm space-y-4">
            <p className="font-mono text-xs uppercase tracking-wider text-[#B5FF45]">
              01 // Security Philosophy
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
              Adversarial Mindset, Engineering Discipline
            </h2>
            <ul className="space-y-3 text-sm text-[#929C95]">
              {[
                "Manual validation of every finding—no unverified scanner dumps.",
                "Focus on business logic, authorization boundaries, and exploit chaining.",
                "Strict adherence to documented scope and non-destructive testing rules.",
                "Honest risk communication without fear-based exaggeration or false guarantees.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#76C94B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#29332C] bg-[#080B0A] p-7 rounded-sm space-y-4">
            <p className="font-mono text-xs uppercase tracking-wider text-[#76C94B]">
              02 // Technical Standards
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
              Industry-Recognized Methodologies
            </h2>
            <p className="text-sm text-[#929C95] leading-relaxed">
              Our testing methodologies are aligned with established technical standards
              (note: 0RootSec does not claim formal accreditation or issue compliance
              certifications):
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs font-mono text-[#F1F5F2]">
              {[
                "OWASP WSTG",
                "OWASP ASVS",
                "OWASP API Top 10",
                "OWASP MASVS",
                "PTES",
                "NIST SP 800-115",
                "MITRE ATT&CK",
                "CIS Benchmarks",
              ].map((std) => (
                <div
                  key={std}
                  className="px-3 py-2 border border-[#29332C] bg-[#101613] rounded-sm"
                >
                  {std}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Responsible Disclosure & Why Choose */}
      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
              Why Organizations Choose 0RootSec
            </h2>
            <div className="divide-y divide-[#29332C] border border-[#29332C] bg-[#101613] rounded-sm">
              {[
                {
                  title: "Clear, Reproducible Evidence",
                  desc: "Engineers receive exact HTTP requests, payloads, and code-level context—never vague descriptions.",
                },
                {
                  title: "Direct Consultant Communication",
                  desc: "Work directly with the analysts conducting the assessment during scoping, debriefs, and remediation.",
                },
                {
                  title: "Transparent Scoping & Authorization",
                  desc: "Written Rules of Engagement protect your production availability and clarify every boundary up front.",
                },
              ].map((item) => (
                <div key={item.title} className="p-5">
                  <h3 className="text-base font-semibold text-[#F1F5F2]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#929C95] mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#29332C] bg-[#141C17] p-7 rounded-sm space-y-4">
            <p className="font-mono text-xs uppercase tracking-wider text-[#B5FF45]">
              Responsible Disclosure
            </p>
            <h3 className="font-display text-xl font-semibold text-[#F1F5F2]">
              Coordinated Vulnerability Handling
            </h3>
            <p className="text-sm text-[#929C95] leading-relaxed">
              We maintain a dedicated Vulnerability Disclosure Policy for assets owned by
              0RootSec and encourage responsible reporting from the security community.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/disclosure"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border border-[#29332C] bg-[#080B0A] text-[#F1F5F2] hover:border-[#B5FF45] rounded-sm"
              >
                Disclosure Policy
                <ArrowUpRight className="w-4 h-4 text-[#B5FF45]" aria-hidden="true" />
              </Link>
              <Link
                href="/request-assessment"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold bg-[#B5FF45] text-[#080B0A] hover:bg-[#c5ff6b] rounded-sm"
              >
                Request Assessment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
