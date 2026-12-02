export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  keyRisks: string[];
  recommendedServices: string[];
}

export const industriesData: IndustryItem[] = [
  {
    id: "fintech",
    name: "Fintech",
    summary:
      "Payment processors, digital wallets, and lending platforms face high-frequency targeting of transaction logic and API integrations.",
    keyRisks: [
      "Race conditions in balance transfers, refunds, and ledger updates",
      "Broken Object Level Authorization (BOLA) across customer accounts",
      "Webhook signature bypasses and third-party payment callback tampering",
      "Mobile client reverse engineering and weak device binding",
    ],
    recommendedServices: ["Web Application Pentesting", "API Security Assessment", "Mobile Application Security"],
  },
  {
    id: "banking-financial-services",
    name: "Banking & Financial Services",
    summary:
      "Regulated financial institutions require rigorous verification of perimeter controls, internal segmentation, and high-trust digital channels.",
    keyRisks: [
      "Legacy protocol exposure and lateral movement paths inside internal networks",
      "Privilege escalation across core banking and administrative interfaces",
      "Multi-factor authentication bypasses and session fixation",
      "Cloud IAM misconfigurations affecting sensitive financial data stores",
    ],
    recommendedServices: ["Network Penetration Testing", "Red Team Assessment", "Cloud Security Assessment"],
  },
  {
    id: "saas",
    name: "SaaS Platforms",
    summary:
      "Multi-tenant SaaS applications depend on strict tenant isolation, role-based access control, and secure SSO/API integrations.",
    keyRisks: [
      "Cross-tenant data leakage via shared APIs or misconfigured object IDs",
      "Privilege escalation from standard user to workspace or organization admin",
      "SSRF in webhooks, PDF generators, and third-party integration connectors",
      "OAuth2 / SAML misconfigurations in enterprise single sign-on flows",
    ],
    recommendedServices: ["Web Application Pentesting", "API Security Assessment", "Security Code Review"],
  },
  {
    id: "ecommerce",
    name: "E-Commerce",
    summary:
      "High-volume storefronts and checkout pipelines are prime targets for price manipulation, inventory abuse, and customer data exposure.",
    keyRisks: [
      "Cart, coupon, and checkout business-logic manipulation",
      "Account takeover via credential stuffing or weak password-reset flows",
      "Third-party script and supply-chain exposure on payment pages",
      "API scraping and inventory-locking automation abuse",
    ],
    recommendedServices: ["Web Application Pentesting", "API Security Assessment", "Vulnerability Assessment"],
  },
  {
    id: "healthcare",
    name: "Healthcare & HealthTech",
    summary:
      "Platforms handling electronic health records and patient portals must protect sensitive personal health information against unauthorized access.",
    keyRisks: [
      "Unauthorized access to patient records via API authorization gaps",
      "Insecure local caching on clinician or patient mobile applications",
      "Misconfigured cloud storage buckets or backup snapshots",
      "Weak segmentation between clinical networks and administrative systems",
    ],
    recommendedServices: ["Cloud Security Assessment", "Mobile Application Security", "API Security Assessment"],
  },
  {
    id: "technology-startups",
    name: "Technology Startups",
    summary:
      "Fast-moving engineering teams ship rapidly and need practical, high-signal security testing before major launches or enterprise customer reviews.",
    keyRisks: [
      "Rapidly shipped features lacking consistent authorization middleware",
      "Over-permissive cloud IAM roles created during early prototyping",
      "Exposed staging environments, debug endpoints, or leaked secrets",
      "Unvalidated third-party AI/webhook integrations",
    ],
    recommendedServices: ["Web Application Pentesting", "Cloud Security Assessment", "Vulnerability Assessment"],
  },
  {
    id: "enterprise-organizations",
    name: "Enterprise Organizations",
    summary:
      "Complex hybrid enterprises operate sprawling attack surfaces spanning cloud, on-premise networks, custom applications, and internal tooling.",
    keyRisks: [
      "Shadow IT and forgotten internet-facing legacy applications",
      "Active Directory and hybrid identity privilege escalation paths",
      "Insufficient detection visibility across lateral movement techniques",
      "Inconsistent security baselines across acquired or federated business units",
    ],
    recommendedServices: ["Red Team Assessment", "Network Penetration Testing", "Cloud Security Assessment"],
  },
];
