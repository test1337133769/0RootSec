import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { AssessmentForm } from "@/components/forms/AssessmentForm";

export const metadata: Metadata = {
  title: "Request a Security Assessment",
  description:
    "Submit a scoping request for Web, API, Mobile, Cloud, Network Penetration Testing, or Red Team assessments with 0RootSec.",
  alternates: { canonical: "/request-assessment" },
};

export default async function RequestAssessmentPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <>
      <PageHeader
        eyebrow="Assessment Intake"
        title="Request a Security Assessment"
        description="Provide your target architecture and timeline to receive a tailored Statement of Work and Rules of Engagement."
      />

      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <AssessmentForm defaultService={service} />
        </div>
      </section>
    </>
  );
}
