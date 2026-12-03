import React from "react";

interface LogoProps {
  variant?: "dark" | "light";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: { icon: 28, text: "text-base" },
  md: { icon: 34, text: "text-lg" },
  lg: { icon: 42, text: "text-2xl" },
};

export function Logo({
  variant = "dark",
  showWordmark = true,
  size = "md",
  className = "",
}: LogoProps) {
  const { icon, text } = sizeMap[size];
  const isDark = variant === "dark";

  const outerStroke = isDark ? "#29332C" : "#CBD5CE";
  const innerStroke = isDark ? "#F1F5F2" : "#080B0A";
  const accentStroke = isDark ? "#B5FF45" : "#3D7A1C";
  const secondaryFill = isDark ? "#76C94B" : "#1F4D10";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M32 6L54 18.7V45.3L32 58L10 45.3V18.7L32 6Z" stroke={outerStroke} strokeWidth="2" />
        <path
          d="M32 13L48 22.2V41.8L32 51L16 41.8V22.2L32 13Z"
          stroke={innerStroke}
          strokeWidth="2.4"
          strokeLinejoin="miter"
        />
        <path d="M23.5 40.5L40.5 23.5" stroke={accentStroke} strokeWidth="2.6" strokeLinecap="square" />
        <circle cx="32" cy="32" r="3.8" fill={accentStroke} />
        <circle cx="40.5" cy="23.5" r="2.2" fill={secondaryFill} />
        <circle cx="23.5" cy="40.5" r="2.2" fill={secondaryFill} />
      </svg>
      {showWordmark && (
        <span
          className={`font-display font-semibold tracking-tight ${text} ${
            isDark ? "text-[#F1F5F2]" : "text-[#080B0A]"
          }`}
        >
          <span className="font-mono">0</span>Root
          <span className={isDark ? "text-[#B5FF45]" : "text-[#3D7A1C]"}>Sec</span>
        </span>
      )}
    </span>
  );
}
