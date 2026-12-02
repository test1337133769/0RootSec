import React from "react";
import Link from "next/link";
import { Star, ShieldCheck, ArrowUpRight } from "lucide-react";
import type { ClientReview } from "@/lib/reviews-store";

export function ClientReviewsSection({ reviews }: { reviews: ClientReview[] }) {
  return (
    <section className="border-b border-[#29332C] bg-[#080B0A] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#76C94B]">
              Client Feedback
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F1F5F2]">
              Verified Engagement Reviews
            </h2>
          </div>
          <Link
            href="/request-assessment"
            className="inline-flex items-center gap-1.5 text-sm font-mono text-[#B5FF45] hover:underline shrink-0"
          >
            Request a Security Assessment
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {reviews.length === 0 ? (
          <div className="border border-[#29332C] bg-[#101613] p-8 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-[#F1F5F2]">
                No published client reviews yet.
              </p>
              <p className="text-xs text-[#929C95]">
                0RootSec publishes only genuine, verified client feedback—never fabricated
                testimonials.
              </p>
            </div>
            <Link
              href="/admin/reviews"
              className="text-xs font-mono text-[#76C94B] hover:text-[#B5FF45] shrink-0"
            >
              Admin: Upload Review →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="border border-[#29332C] bg-[#101613] p-6 rounded-sm flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < review.rating
                              ? "text-[#B5FF45] fill-[#B5FF45]"
                              : "text-[#29332C]"
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#76C94B]">
                      <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      Verified
                    </span>
                  </div>
                  <p className="text-sm text-[#F1F5F2] leading-relaxed">
                    &ldquo;{review.reviewText}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#29332C] space-y-1">
                  <p className="text-sm font-semibold text-[#F1F5F2]">
                    {review.clientName}
                  </p>
                  <p className="text-xs text-[#929C95]">
                    {review.role}, {review.company}
                  </p>
                  <p className="font-mono text-[11px] text-[#B5FF45]">
                    {review.serviceTaken}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
