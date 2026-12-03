import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { researchArticles } from "@/data/research";

export const metadata: Metadata = {
  title: "Research & Security Insights",
  description:
    "Technical writeups, vulnerability analysis, security advisories, and engineering defense patterns from 0RootSec.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="0RootSec Labs"
        title="Research & Security Insights"
        description="Technical writeups, vulnerability mechanics, and engineering remediation patterns across web, API, and cloud architectures."
      />

      <section className="bg-[#080B0A] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Clear Demonstration Content Notice */}
          <div className="border border-[#29332C] bg-[#141C17] p-5 rounded-sm flex items-start gap-3">
            <Info className="w-5 h-5 text-[#B5FF45] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm text-[#929C95]">
              <span className="font-semibold text-[#F1F5F2]">Demonstration Content Notice:</span>{" "}
              The articles below are sample technical publications demonstrating the 0RootSec
              research format until original advisories and CVE analyses are published.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/research/${article.slug}`}
                className="group border border-[#29332C] bg-[#101613] p-6 rounded-sm hover:border-[#B5FF45] transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-[#B5FF45] uppercase">{article.category}</span>
                    <span className="text-[#5F6B63]">{article.readingTime}</span>
                  </div>
                  <h2 className="font-display text-lg font-semibold text-[#F1F5F2] group-hover:text-[#B5FF45] transition-colors leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#929C95] leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#29332C] flex items-center justify-between text-xs font-mono">
                  <span className="text-[#929C95]">
                    {article.difficulty} • {article.isDemoContent ? "Demo" : article.publishedAt}
                  </span>
                  <span className="text-[#B5FF45] inline-flex items-center gap-1">
                    Read
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
