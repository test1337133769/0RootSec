import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { AdminReviewsManager } from "@/components/admin/AdminReviewsManager";

export const metadata: Metadata = {
  title: "Admin — Manage Client Reviews",
  robots: { index: false, follow: false },
};

export default function AdminReviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Internal Admin"
        title="Client Review Manager"
        description="Upload and manage verified client testimonials after completed engagements."
      />
      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <AdminReviewsManager />
        </div>
      </section>
    </>
  );
}
