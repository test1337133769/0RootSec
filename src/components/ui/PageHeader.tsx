import React from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  note?: string;
}

export function PageHeader({ eyebrow, title, description, note }: PageHeaderProps) {
  return (
    <section className="relative border-b border-[#29332C] bg-[#080B0A] overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid opacity-45 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-forest pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-wider text-[#B5FF45]">
            {eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F1F5F2]">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-[#929C95] leading-relaxed">
            {description}
          </p>
          {note && (
            <p className="font-mono text-xs text-[#76C94B] pt-1">{note}</p>
          )}
        </div>
      </div>
    </section>
  );
}
