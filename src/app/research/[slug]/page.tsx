import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Info } from "lucide-react";
import { researchArticles, getArticleBySlug } from "@/data/research";
import { ShareButton } from "@/components/research/ShareButton";

export async function generateStaticParams() {
  return researchArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/research/${article.slug}` },
  };
}

export default async function ResearchArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = researchArticles.filter((a) =>
    article.relatedSlugs.includes(a.slug)
  );

  return (
    <article className="bg-[#080B0A] py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#929C95] hover:text-[#B5FF45]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Research
          </Link>
          <ShareButton title={article.title} />
        </div>

        {/* Header */}
        <header className="max-w-3xl space-y-5 pb-10 border-b border-[#29332C]">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="px-2.5 py-1 border border-[#29332C] bg-[#141C17] text-[#B5FF45] rounded-sm">
              {article.category}
            </span>
            <span className="text-[#929C95]">{article.difficulty}</span>
            <span className="text-[#5F6B63]">•</span>
            <span className="text-[#929C95]">{article.readingTime}</span>
            <span className="text-[#5F6B63]">•</span>
            <span className="text-[#76C94B]">{article.publishedAt}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F1F5F2] leading-tight">
            {article.title}
          </h1>

          <p className="text-base text-[#929C95] leading-relaxed">
            {article.summary}
          </p>

          <p className="text-xs font-mono text-[#5F6B63]">
            Author: <span className="text-[#F1F5F2]">{article.author}</span>
          </p>

          {article.isDemoContent && (
            <div className="p-4 border border-[#29332C] bg-[#101613] rounded-sm flex items-start gap-2.5 text-xs text-[#929C95]">
              <Info className="w-4 h-4 text-[#B5FF45] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Demonstration Content: This sample article illustrates 0RootSec&apos;s
                technical publication structure.
              </span>
            </div>
          )}
        </header>

        {/* Body + TOC */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Table of Contents */}
          <aside className="lg:col-span-4 lg:order-2">
            <div className="lg:sticky lg:top-24 border border-[#29332C] bg-[#101613] p-6 rounded-sm space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#B5FF45]">
                Table of Contents
              </p>
              <nav aria-label="Article sections">
                <ul className="space-y-2.5 text-sm">
                  {article.tableOfContents.map((item, index) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="text-[#929C95] hover:text-[#B5FF45] transition-colors flex items-start gap-2"
                      >
                        <span className="font-mono text-xs text-[#5F6B63] mt-0.5">
                          0{index + 1}
                        </span>
                        <span>{item.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-8 lg:order-1 space-y-10">
            {article.sections.map((section) => (
              <section key={section.id} id={section.id} className="space-y-4 scroll-mt-24">
                <h2 className="font-display text-2xl font-semibold text-[#F1F5F2]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base text-[#929C95] leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.codeBlock && (
                  <div className="border border-[#29332C] bg-[#0B0F0D] rounded-sm overflow-hidden">
                    <div className="px-4 py-2 border-b border-[#29332C] bg-[#101613] flex items-center justify-between text-xs font-mono text-[#929C95]">
                      <span>{section.codeBlock.filename || section.codeBlock.language}</span>
                      <span className="text-[#76C94B]">{section.codeBlock.language}</span>
                    </div>
                    <pre className="p-4 overflow-x-auto text-xs sm:text-sm font-mono text-[#F1F5F2] leading-relaxed">
                      <code>{section.codeBlock.code}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}

            {/* Related Articles */}
            {related.length > 0 && (
              <div className="pt-10 border-t border-[#29332C] space-y-4">
                <h3 className="font-display text-lg font-semibold text-[#F1F5F2]">
                  Related Publications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {related.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/research/${rel.slug}`}
                      className="border border-[#29332C] bg-[#101613] p-5 rounded-sm hover:border-[#B5FF45] transition-colors"
                    >
                      <p className="font-mono text-[11px] text-[#B5FF45] uppercase">
                        {rel.category}
                      </p>
                      <p className="text-sm font-semibold text-[#F1F5F2] mt-1">
                        {rel.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
