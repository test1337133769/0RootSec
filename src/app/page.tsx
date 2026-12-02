import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Terminal,
  ShieldCheck,
  FileCode2,
  GitBranch,
  Layers,
  Lock,
} from "lucide-react";
import { AttackSurfaceCanvas } from "@/components/three/AttackSurfaceCanvas";
import { ServiceDiscovery } from "@/components/home/ServiceDiscovery";
import { methodologyPhases } from "@/data/methodology";
import { researchArticles } from "@/data/research";
import { siteConfig } from "@/lib/site-config";
import { listReviews } from "@/lib/reviews-store";
import { ClientReviewsSection } from "@/components/reviews/ClientReviewsSection";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const publishedReviews = await listReviews(false);
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    slogan: siteConfig.slogan,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#29332C] bg-[#080B0A]">
        <div className="absolute inset-0 bg-tech-grid opacity-55 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-forest pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-7">
              <div className="inline-flex items-center gap-2.5 border border-[#29332C] bg-[#101613] px-3 py-1.5 rounded-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B5FF45]" />
                <span className="font-mono text-xs uppercase tracking-wider text-[#929C95]">
                  Offensive Security • VAPT Consultancy
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight text-[#F1F5F2] leading-[1.08]">
                Find the Weakness Before Someone Else Does.
              </h1>

              <p className="text-base sm:text-lg text-[#929C95] leading-relaxed max-w-xl">
                0RootSec helps organizations identify, validate, and remediate security
                vulnerabilities through rigorous offensive security assessments.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  href="/request-assessment"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#B5FF45] text-[#080B0A] hover:bg-[#c5ff6b] transition-colors rounded-sm"
                >
                  Request a Security Assessment
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium border border-[#29332C] bg-[#101613] text-[#F1F5F2] hover:border-[#3A4A3F] hover:bg-[#141C17] transition-colors rounded-sm"
                >
                  Explore Our Services
                </Link>
              </div>

              {/* Grounded Positioning Strip (Zero fabricated metrics) */}
              <div className="pt-4 border-t border-[#29332C] grid grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="font-mono text-[#B5FF45]">MANUAL-FIRST</p>
                  <p className="text-[#929C95] mt-0.5">Beyond automated scanners</p>
                </div>
                <div>
                  <p className="font-mono text-[#76C94B]">EVIDENCE-DRIVEN</p>
                  <p className="text-[#929C95] mt-0.5">Reproducible PoC reporting</p>
                </div>
                <div>
                  <p className="font-mono text-[#F1F5F2]">RETEST INCLUDED</p>
                  <p className="text-[#929C95] mt-0.5">Verified patch closure</p>
                </div>
              </div>
            </div>

            {/* Right 3D Interactive Attack-Surface Visualization */}
            <div className="lg:col-span-6">
              <AttackSurfaceCanvas />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE OVERVIEW — INTERACTIVE DISCOVERY */}
      <section className="border-b border-[#29332C] bg-[#080B0A] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#76C94B]">
                Core Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F1F5F2]">
                Offensive Testing Across Your Entire Stack
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-[#B5FF45] hover:underline shrink-0"
            >
              View all 8 services
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <ServiceDiscovery />
        </div>
      </section>

      {/* TECHNICAL CAPABILITIES & POSITIONING */}
      <section className="border-b border-[#29332C] bg-[#101613] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#76C94B]">
                Why 0RootSec
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F1F5F2]">
                Built for Engineering Teams That Demand Signal Over Noise
              </h2>
              <p className="text-sm sm:text-base text-[#929C95] leading-relaxed">
                Automated vulnerability scanners miss business logic flaws, chained
                authorization bypasses, and architectural assumptions. Our assessments
                pair structured methodology with manual adversarial analysis.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B5FF45] hover:underline"
                >
                  Read our security philosophy
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#29332C] border border-[#29332C] bg-[#080B0A] rounded-sm">
              {[
                {
                  icon: Terminal,
                  title: "Exploit Chaining & Business Logic Analysis",
                  desc: "We test multi-step workflows, race conditions, and cross-tenant boundaries that automated tools cannot reason about.",
                },
                {
                  icon: FileCode2,
                  title: "Developer-Ready Reproduction & Fixes",
                  desc: "Every finding includes exact HTTP requests, minimal proof-of-concept steps, and stack-specific remediation guidance.",
                },
                {
                  icon: ShieldCheck,
                  title: "Strict Authorization & Safe Execution",
                  desc: "All engagements operate under signed Rules of Engagement, documented scope boundaries, and non-destructive validation.",
                },
                {
                  icon: Lock,
                  title: "Confidentiality & Data Isolation",
                  desc: "Reports and engagement artifacts are handled through isolated client workspaces with strict access controls.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="p-6 flex items-start gap-4">
                    <div className="p-2 border border-[#29332C] bg-[#141C17] rounded-sm shrink-0">
                      <Icon className="w-5 h-5 text-[#B5FF45]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#F1F5F2]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#929C95] mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT METHODOLOGY PREVIEW */}
      <section className="border-b border-[#29332C] bg-[#080B0A] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#76C94B]">
                Engagement Lifecycle
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F1F5F2]">
                Ten Structured Phases From Scoping to Verified Retest
              </h2>
            </div>
            <Link
              href="/methodology"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-[#B5FF45] hover:underline shrink-0"
            >
              Explore full methodology
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[#29332C] border border-[#29332C] rounded-sm overflow-hidden">
            {methodologyPhases.map((phase) => (
              <div
                key={phase.number}
                className="bg-[#0B0F0D] p-5 flex flex-col justify-between hover:bg-[#141C17]/70 transition-colors"
              >
                <div>
                  <span className="font-mono text-xs text-[#B5FF45]">
                    {phase.number}
                  </span>
                  <h3 className="text-sm font-semibold text-[#F1F5F2] mt-1.5">
                    {phase.title}
                  </h3>
                  <p className="text-xs text-[#929C95] mt-2 leading-relaxed">
                    {phase.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#929C95]">
            <span className="text-[#5F6B63]">REFERENCED STANDARDS:</span>
            {["OWASP WSTG", "OWASP ASVS", "OWASP API Top 10", "PTES", "NIST SP 800-115", "MITRE ATT&CK"].map(
              (std) => (
                <span
                  key={std}
                  className="px-2.5 py-1 border border-[#29332C] bg-[#101613] rounded-sm"
                >
                  {std}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* RESEARCH & INSIGHTS */}
      <section className="border-b border-[#29332C] bg-[#101613] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#76C94B]">
                Security Research
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F1F5F2]">
                Technical Writeups & Vulnerability Analysis
              </h2>
              <p className="text-xs font-mono text-[#929C95]">
                Note: Sample publications below are marked as demonstration content until original advisories are published.
              </p>
            </div>
            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-[#B5FF45] hover:underline shrink-0"
            >
              All publications
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {researchArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/research/${article.slug}`}
                className="group border border-[#29332C] bg-[#080B0A] p-6 rounded-sm hover:border-[#76C94B] transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-[#B5FF45] uppercase">
                      {article.category}
                    </span>
                    <span className="text-[#5F6B63]">{article.readingTime}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#F1F5F2] group-hover:text-[#B5FF45] transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#929C95] leading-relaxed">
                    {article.summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#29332C] flex items-center justify-between text-xs font-mono text-[#929C95]">
                  <span>{article.difficulty}</span>
                  <span className="text-[#76C94B]">Demo Content</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT REVIEWS */}
      <ClientReviewsSection reviews={publishedReviews} />

      {/* FINAL CTA */}
      <section className="bg-[#080B0A] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border border-[#29332C] bg-[#141C17] p-8 sm:p-12 rounded-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#B5FF45]">
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>OFFENSIVE SECURITY. MEASURABLE RESILIENCE.</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F1F5F2] tracking-tight">
                Ready to validate your security posture?
              </h2>
              <p className="text-sm sm:text-base text-[#929C95]">
                Share your target scope to receive a tailored Statement of Work and
                engagement timeline. All testing requires explicit written authorization.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/request-assessment"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#B5FF45] text-[#080B0A] hover:bg-[#c5ff6b] transition-colors rounded-sm"
              >
                Request a Security Assessment
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium border border-[#29332C] bg-[#080B0A] text-[#F1F5F2] hover:border-[#3A4A3F] transition-colors rounded-sm"
              >
                <GitBranch className="w-4 h-4 text-[#76C94B]" aria-hidden="true" />
                General Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
