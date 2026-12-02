"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { methodologyPhases } from "@/data/methodology";
import { CheckCircle2, FileOutput } from "lucide-react";

export function MethodologyTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = methodologyPhases[activeIndex];

  return (
    <div className="space-y-8">
      {/* Phase Stepper Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
        {methodologyPhases.map((phase, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={phase.number}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`text-left p-3 border rounded-sm transition-colors ${
                isActive
                  ? "border-[#B5FF45] bg-[#141C17] text-[#F1F5F2]"
                  : "border-[#29332C] bg-[#101613] text-[#929C95] hover:border-[#3A4A3F] hover:text-[#F1F5F2]"
              }`}
            >
              <span
                className={`block font-mono text-xs ${
                  isActive ? "text-[#B5FF45]" : "text-[#76C94B]"
                }`}
              >
                {phase.number}
              </span>
              <span className="block text-xs font-medium mt-1 truncate">
                {phase.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Phase Detail Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.number}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="border border-[#29332C] bg-[#101613] p-6 sm:p-8 rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-block font-mono text-xs uppercase tracking-wider px-2.5 py-1 border border-[#29332C] bg-[#080B0A] text-[#B5FF45] rounded-sm">
              Phase {current.number} of 10
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F1F5F2]">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base text-[#929C95] leading-relaxed">
              {current.summary}
            </p>
            <div className="pt-3 border-t border-[#29332C] flex items-start gap-2.5">
              <FileOutput className="w-4 h-4 text-[#B5FF45] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] uppercase text-[#5F6B63]">
                  Phase Output
                </p>
                <p className="text-sm text-[#F1F5F2] mt-0.5">{current.output}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#29332C] bg-[#080B0A] p-6 rounded-sm space-y-4">
            <p className="font-mono text-xs uppercase tracking-wider text-[#76C94B]">
              Core Activities
            </p>
            <ul className="space-y-3">
              {current.activities.map((act) => (
                <li
                  key={act}
                  className="flex items-start gap-3 text-sm text-[#F1F5F2]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#76C94B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
