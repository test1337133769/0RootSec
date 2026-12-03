"use client";

import React, { useState } from "react";
import { Share2, Check } from "lucide-react";

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[#29332C] bg-[#101613] text-[#929C95] hover:text-[#F1F5F2] hover:border-[#3A4A3F] rounded-sm transition-colors"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-[#B5FF45]" aria-hidden="true" />
          Link Copied
        </>
      ) : (
        <>
          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
          Share
        </>
      )}
    </button>
  );
}
