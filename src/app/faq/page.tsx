import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about VAPT, penetration testing timelines, deliverables, retesting, data handling, and authorization.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    q: "What is VAPT?",
    a: "VAPT stands for Vulnerability Assessment and Penetration Testing. Vulnerability Assessment focuses on systematically identifying and validating security weaknesses across an environment, while Penetration Testing simulates real-world attacker techniques to exploit and chain weaknesses safely and measure actual business impact.",
  },
  {
    q: "How does penetration testing work?",
    a: "Every engagement begins with scoping and signed Rules of Engagement. Once authorized, our analysts map the attack surface, test authentication, authorization, business logic, and infrastructure controls manually, validate exploitability with non-destructive proofs of concept, and deliver a prioritized report followed by remediation support and retesting.",
  },
  {
    q: "How long does an assessment take?",
    a: "Timeline depends on scope size and complexity. A focused web application or API assessment typically takes 1 to 2 weeks of active testing plus reporting, while larger multi-asset, cloud, or Red Team engagements can span 2 to 4+ weeks. Exact schedules are confirmed in the Statement of Work.",
  },
  {
    q: "What deliverables are provided?",
    a: "You receive an Executive Summary for leadership, a Technical Findings Report containing CVSS context, step-by-step reproduction evidence, and stack-specific remediation guidance, plus a technical debrief call and post-remediation verification report.",
  },
  {
    q: "Is retesting available?",
    a: "Yes. Retesting is built into our engagement lifecycle so your engineering team can verify that remediated vulnerabilities are properly closed without introducing regressions.",
  },
  {
    q: "How is customer data handled?",
    a: "Client scopes, credentials, findings, and reports are handled under strict confidentiality. Artifacts are stored in isolated project workspaces, transmitted only via encrypted channels, and never exposed through public URLs.",
  },
  {
    q: "Do you require written authorization?",
    a: "Yes, without exception. 0RootSec never conducts active security testing without a signed authorization agreement and documented Rules of Engagement from the legal asset owner.",
  },
  {
    q: "What information is needed for a quotation?",
    a: "To prepare an accurate quotation, we need to know the assessment type (web, API, mobile, cloud, network, or code review), the number of applications/endpoints/IPs in scope, user role count, target environment (staging vs. production), and your desired timeline.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Knowledge Base"
        title="Frequently Asked Questions"
        description="Clear answers on how 0RootSec scopes, authorizes, executes, and delivers offensive security assessments."
      />

      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="divide-y divide-[#29332C] border border-[#29332C] bg-[#101613] rounded-sm">
            {faqs.map((item, idx) => (
              <div key={item.q} className="p-6 sm:p-7 space-y-2">
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[#B5FF45] mt-1">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-lg font-semibold text-[#F1F5F2]">
                    {item.q}
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-[#929C95] leading-relaxed pl-7">
                  {item.a}
                </p>
              </div>
            ))}
          </div>

          <div className="border border-[#29332C] bg-[#141C17] p-7 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F1F5F2]">
                Have a specific scoping question?
              </h3>
              <p className="text-sm text-[#929C95] mt-0.5">
                Reach out to our team or submit an assessment inquiry.
              </p>
            </div>
            <Link
              href="/request-assessment"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#B5FF45] text-[#080B0A] hover:bg-[#c5ff6b] rounded-sm shrink-0"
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
