import React from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { siteConfig } from "@/lib/site-config";
import { Mail, ShieldAlert, ArrowUpRight } from "lucide-react";

const serviceLinks = [
  { label: "Web Application Pentesting", href: "/services/web-application-penetration-testing" },
  { label: "API Security Assessment", href: "/services/api-security-assessment" },
  { label: "Network Penetration Testing", href: "/services/network-penetration-testing" },
  { label: "Mobile Application Security", href: "/services/mobile-application-security" },
  { label: "Cloud Security Assessment", href: "/services/cloud-security-assessment" },
  { label: "Red Team Assessment", href: "/services/red-team-assessment" },
  { label: "Security Code Review", href: "/services/security-code-review" },
  { label: "Vulnerability Assessment", href: "/services/vulnerability-assessment" },
];

const companyLinks = [
  { label: "About 0RootSec", href: "/about" },
  { label: "Methodology", href: "/methodology" },
  { label: "Industries", href: "/industries" },
  { label: "Research & Advisories", href: "/research" },
  { label: "Careers", href: "/careers" },
  { label: "FAQ", href: "/faq" },
];

const legalLinks = [
  { label: "Responsible Disclosure", href: "/disclosure" },
  { label: "Rules of Engagement", href: "/rules-of-engagement" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const hasSocials =
    Boolean(siteConfig.socials.github) ||
    Boolean(siteConfig.socials.linkedin) ||
    Boolean(siteConfig.socials.x);

  return (
    <footer className="border-t border-[#29332C] bg-[#080B0A] text-[#929C95]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <Logo size="md" variant="dark" />
            </Link>
            <p className="text-sm leading-relaxed text-[#929C95] max-w-sm">
              Offensive Security. Measurable Resilience. Independent vulnerability assessment and
              penetration testing built for engineering-led organizations.
            </p>
            <div className="space-y-2 text-xs font-mono">
              <div className="flex items-center gap-2 text-[#F1F5F2]">
                <Mail className="w-3.5 h-3.5 text-[#76C94B]" aria-hidden="true" />
                <span>General: {siteConfig.emails.info}</span>
              </div>
              <div className="flex items-center gap-2 text-[#929C95]">
                <ShieldAlert className="w-3.5 h-3.5 text-[#B5FF45]" aria-hidden="true" />
                <span>Disclosure: {siteConfig.emails.disclosure}</span>
              </div>
            </div>

            {hasSocials ? (
              <div className="flex items-center gap-3 pt-1">
                {siteConfig.socials.github && (
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono px-2.5 py-1 border border-[#29332C] rounded-sm hover:border-[#B5FF45] hover:text-[#F1F5F2]"
                  >
                    GitHub
                  </a>
                )}
                {siteConfig.socials.linkedin && (
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono px-2.5 py-1 border border-[#29332C] rounded-sm hover:border-[#B5FF45] hover:text-[#F1F5F2]"
                  >
                    LinkedIn
                  </a>
                )}
                {siteConfig.socials.x && (
                  <a
                    href={siteConfig.socials.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono px-2.5 py-1 border border-[#29332C] rounded-sm hover:border-[#B5FF45] hover:text-[#F1F5F2]"
                  >
                    X / Twitter
                  </a>
                )}
              </div>
            ) : (
              <p className="text-[11px] font-mono text-[#5F6B63]">
                Social channels: Configure NEXT_PUBLIC_SOCIAL_* before launch.
              </p>
            )}
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#F1F5F2] mb-4">
              Offensive Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#B5FF45] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Research */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#F1F5F2] mb-4">
              Practice
            </h3>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#B5FF45] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Engagement */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#F1F5F2] mb-4">
                Governance & Legal
              </h3>
              <ul className="space-y-2.5 text-sm">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-[#B5FF45] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 border border-[#29332C] bg-[#101613] rounded-sm">
              <p className="text-xs text-[#F1F5F2] font-medium mb-1">
                Ready to scope an engagement?
              </p>
              <p className="text-xs text-[#929C95] mb-3">
                All testing requires documented authorization and agreed Rules of Engagement.
              </p>
              <Link
                href="/request-assessment"
                className="inline-flex items-center gap-1 text-xs font-mono text-[#B5FF45] hover:underline"
              >
                Request Assessment
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#29332C] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5F6B63]">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono">
            Authorized security testing only. No unverified claims or fabricated metrics.
          </p>
        </div>
      </div>
    </footer>
  );
}
