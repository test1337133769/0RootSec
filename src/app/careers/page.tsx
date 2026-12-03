import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Info, Mail } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore offensive security careers at 0RootSec: Security Researcher, Penetration Tester, and Internship tracks.",
  alternates: { canonical: "/careers" },
};

const roleTracks = [
  {
    title: "Penetration Tester (Web / API / Cloud)",
    status: "No Current Openings",
    focus:
      "Conduct manual-first VAPT engagements, author reproducible findings, and collaborate with client engineering teams on remediation.",
  },
  {
    title: "Security Researcher",
    status: "No Current Openings",
    focus:
      "Investigate emerging vulnerability classes, develop internal testing methodologies, and publish technical advisories.",
  },
  {
    title: "Offensive Security Intern",
    status: "No Current Openings",
    focus:
      "Structured mentorship alongside senior consultants covering reconnaissance, reporting discipline, and OWASP verification.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Join 0RootSec"
        title="Careers in Offensive Security"
        description="We value deep technical curiosity, ethical rigor, and clear written communication."
      />

      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Honest Openings Banner */}
          <div className="border border-[#29332C] bg-[#141C17] p-6 rounded-sm flex items-start gap-3">
            <Info className="w-5 h-5 text-[#B5FF45] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#F1F5F2]">
                Current Recruitment Status: No Advertised Openings
              </p>
              <p className="text-sm text-[#929C95]">
                There are currently no open positions at 0RootSec. However, we welcome
                general inquiries and technical portfolios from experienced practitioners.
              </p>
            </div>
          </div>

          {/* Role Tracks */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
              Practice Tracks
            </h2>
            <div className="divide-y divide-[#29332C] border border-[#29332C] bg-[#101613] rounded-sm">
              {roleTracks.map((role) => (
                <div
                  key={role.title}
                  className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1 max-w-2xl">
                    <h3 className="text-base font-semibold text-[#F1F5F2]">
                      {role.title}
                    </h3>
                    <p className="text-sm text-[#929C95]">{role.focus}</p>
                  </div>
                  <span className="font-mono text-xs px-3 py-1 border border-[#29332C] bg-[#080B0A] text-[#929C95] rounded-sm shrink-0 self-start sm:self-center">
                    {role.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Application Process & General Inquiry */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-[#29332C] bg-[#101613] p-6 rounded-sm space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#F1F5F2]">
                Typical Application Process
              </h3>
              <ol className="space-y-2 text-sm text-[#929C95] list-decimal list-inside">
                <li>Technical profile & writeup review</li>
                <li>Practical offensive security assessment exercise</li>
                <li>Technical architecture & reporting walkthrough</li>
                <li>Final team alignment conversation</li>
              </ol>
            </div>

            <div className="border border-[#29332C] bg-[#101613] p-6 rounded-sm space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#F1F5F2]">
                Submit a General Inquiry
              </h3>
              <p className="text-sm text-[#929C95]">
                Send your CV, public research writeups, or GitHub profile to our
                recruitment inbox:
              </p>
              <p className="font-mono text-xs text-[#B5FF45] flex items-center gap-2">
                <Mail className="w-4 h-4" aria-hidden="true" />
                {siteConfig.emails.careers}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F1F5F2] hover:text-[#B5FF45]"
              >
                Or use our Contact Form
                <ArrowUpRight className="w-4 h-4 text-[#B5FF45]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
