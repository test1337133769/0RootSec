"use client";

import dynamic from "next/dynamic";

export const AttackSurfaceCanvas = dynamic(
  () =>
    import("@/components/three/AttackSurfaceScene").then(
      (mod) => mod.AttackSurfaceScene
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-[380px] sm:h-[420px] lg:h-[470px] w-full border border-[#29332C] bg-[#0B0F0D] rounded-sm flex items-center justify-center">
        <div className="flex items-center gap-2 font-mono text-xs text-[#929C95]">
          <span className="h-2 w-2 rounded-full bg-[#76C94B] animate-pulse" />
          Initializing topology model...
        </div>
      </div>
    ),
  }
);
