import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { servicesData } from "@/data/services";

export const metadata: Metadata = {
  title: "Offensive Security Services",
  description:
    "Explore 0RootSec VAPT services: Web Application, API, Network, Mobile, Cloud Security Assessments, Red Teaming, Security Code Review, and Vulnerability Assessment.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Service Directory"
        title="Offensive Security & VAPT Services"
        description="Targeted, manual-first security assessments across web applications, APIs, cloud infrastructure, mobile clients, and internal networks. All engagements require documented authorization."
      />

      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {servicesData.map((service) => (
              <div
                key={service.slug}
                className="border border-[#29332C] bg-[#101613] p-7 rounded-sm flex flex-col justify-between hover:border-[#76C94B] transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#B5FF45]">
                      {service.code}
                    </span>
                    <Link
                      href={`/services/${service.slug}`}
                      className="font-mono text-xs text-[#929C95] hover:text-[#B5FF45] inline-flex items-center gap-1"
                    >
                      Details
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">
                      <Link
                        href={`/services/${service.slug}`}
                        className="hover:text-[#B5FF45] transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#929C95] mt-2 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#F1F5F2]"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#76C94B] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-[#29332C] flex items-center justify-between gap-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm font-medium text-[#F1F5F2] hover:text-[#B5FF45] transition-colors"
                  >
                    View Scope & Deliverables →
                  </Link>
                  <Link
                    href={`/request-assessment?service=${encodeURIComponent(service.title)}`}
                    className="text-xs font-mono text-[#B5FF45] hover:underline"
                  >
                    Request Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 border border-[#29332C] bg-[#141C17] rounded-sm text-xs text-[#929C95] font-mono">
            Disclaimer: 0RootSec provides technical security assessments and remediation verification. No assessment constitutes a formal compliance certification or a guarantee of complete security.
          </div>
        </div>
      </section>
    </>
  );
}
