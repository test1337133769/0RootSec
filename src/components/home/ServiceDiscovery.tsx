"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/data/services";

export function ServiceDiscovery() {
  const [selectedSlug, setSelectedSlug] = useState(servicesData[0].slug);
  const activeService =
    servicesData.find((s) => s.slug === selectedSlug) ?? servicesData[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#29332C] bg-[#101613] rounded-sm overflow-hidden">
      {/* Left: Service Selector Rail */}
      <div
        className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#29332C] divide-y divide-[#29332C]"
        role="tablist"
        aria-label="Offensive Security Services"
      >
        {servicesData.map((svc) => {
          const isSelected = svc.slug === activeService.slug;
          return (
            <button
              key={svc.slug}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedSlug(svc.slug)}
              className={`w-full text-left px-5 py-4 transition-colors flex items-center justify-between gap-4 ${
                isSelected
                  ? "bg-[#141C17] border-l-2 border-l-[#B5FF45]"
                  : "hover:bg-[#141C17]/50 border-l-2 border-l-transparent"
              }`}
            >
              <div>
                <span className="block font-mono text-[11px] text-[#76C94B] mb-0.5">
                  {svc.code}
                </span>
                <span
                  className={`text-sm font-medium ${
                    isSelected ? "text-[#F1F5F2]" : "text-[#929C95]"
                  }`}
                >
                  {svc.title}
                </span>
              </div>
              <span
                className={`font-mono text-xs ${
                  isSelected ? "text-[#B5FF45]" : "text-[#5F6B63]"
                }`}
              >
                →
              </span>
            </button>
          );
        })}
      </div>

      {/* Right: Technical Detail Pane */}
      <div
        role="tabpanel"
        className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#0B0F0D]"
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-[#29332C] pb-4">
            <span className="font-mono text-xs uppercase tracking-wider text-[#B5FF45]">
              {activeService.code} {"//"} Assessment Scope
            </span>
            <Link
              href={`/services/${activeService.slug}`}
              className="inline-flex items-center gap-1 font-mono text-xs text-[#929C95] hover:text-[#B5FF45] transition-colors"
            >
              Full Specification
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-2xl font-semibold text-[#F1F5F2] tracking-tight">
              {activeService.title}
            </h3>
            <p className="text-sm sm:text-base text-[#929C95] leading-relaxed">
              {activeService.description}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#5F6B63] mb-3">
              Key Technical Focus Areas
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeService.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-[#F1F5F2]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#76C94B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#29332C] flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/services/${activeService.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-[#29332C] text-[#F1F5F2] hover:border-[#B5FF45] rounded-sm transition-colors"
          >
            View {activeService.shortTitle} Details
            <ArrowUpRight className="w-4 h-4 text-[#B5FF45]" aria-hidden="true" />
          </Link>
          <Link
            href={`/request-assessment?service=${encodeURIComponent(activeService.title)}`}
            className="text-xs font-mono text-[#B5FF45] hover:underline"
          >
            Scope this assessment →
          </Link>
        </div>
      </div>
    </div>
  );
}
