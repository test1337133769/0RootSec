import type { Metadata } from "next";
import Link from "next/link";
import { Mail, ShieldAlert, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact 0RootSec for offensive security inquiries, VAPT scoping discussions, or general business questions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact 0RootSec"
        description="Speak directly with our security consulting team regarding upcoming assessments, scoping questions, or general inquiries."
      />

      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-6">
            <div className="border border-[#29332C] bg-[#101613] p-6 rounded-sm space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#B5FF45]">
                Direct Channels
              </p>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#76C94B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-mono text-[#929C95]">General & Sales</p>
                    <p className="text-[#F1F5F2] font-mono text-xs">{siteConfig.emails.info}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-[#B5FF45] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-mono text-[#929C95]">Security & Disclosure</p>
                    <p className="text-[#F1F5F2] font-mono text-xs">{siteConfig.emails.disclosure}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-[#29332C] bg-[#141C17] p-6 rounded-sm space-y-3">
              <h2 className="font-display text-lg font-semibold text-[#F1F5F2]">
                Need a Formal Scoping Quote?
              </h2>
              <p className="text-sm text-[#929C95]">
                If you already know your target assets, timeline, and assessment type,
                use our dedicated assessment intake workflow.
              </p>
              <Link
                href="/request-assessment"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#B5FF45] hover:underline"
              >
                Go to Request Assessment
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
