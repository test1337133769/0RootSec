import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, FileText, Shield } from "lucide-react";
import { servicesData, getServiceBySlug } from "@/data/services";
import { PageHeader } from "@/components/ui/PageHeader";

export async function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.tagline,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <PageHeader
        eyebrow={`${service.code} // Offensive Security Service`}
        title={service.title}
        description={service.description}
        note="All testing requires documented authorization and an agreed scope."
      />

      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#929C95] hover:text-[#B5FF45]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to All Services
          </Link>

          {/* Scope & Methodology */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="border border-[#29332C] bg-[#101613] p-7 rounded-sm space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-[#B5FF45]">
                <Shield className="w-4 h-4" aria-hidden="true" />
                <span>ASSESSMENT SCOPE</span>
              </div>
              <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">
                What We Test
              </h2>
              <ul className="space-y-3 text-sm text-[#929C95]">
                {service.scope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#76C94B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#29332C] bg-[#101613] p-7 rounded-sm space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-[#76C94B]">
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>TESTING METHODOLOGY</span>
              </div>
              <h2 className="font-display text-xl font-semibold text-[#F1F5F2]">
                How We Execute
              </h2>
              <ul className="space-y-3 text-sm text-[#929C95]">
                {service.methodology.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B5FF45] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Deliverables */}
          <div className="border border-[#29332C] bg-[#141C17] p-7 sm:p-9 rounded-sm space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
              Engagement Deliverables
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.deliverables.map((item) => (
                <div
                  key={item}
                  className="p-4 border border-[#29332C] bg-[#080B0A] rounded-sm flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#B5FF45] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm text-[#F1F5F2]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Engagement Process */}
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
              Engagement Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {service.process.map((step) => (
                <div
                  key={step.step}
                  className="border border-[#29332C] bg-[#101613] p-5 rounded-sm space-y-2"
                >
                  <p className="font-mono text-xs text-[#B5FF45]">{step.step}</p>
                  <p className="text-sm text-[#929C95] leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Service FAQs */}
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[#29332C] border border-[#29332C] bg-[#101613] rounded-sm">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="p-6 space-y-2">
                  <h3 className="text-base font-semibold text-[#F1F5F2]">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-[#929C95] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="border border-[#29332C] bg-[#101613] p-8 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#F1F5F2]">
                Scope a {service.title}
              </h3>
              <p className="text-sm text-[#929C95] mt-1">
                Provide your target overview to receive a formal scoping proposal.
              </p>
            </div>
            <Link
              href={`/request-assessment?service=${encodeURIComponent(service.title)}`}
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
