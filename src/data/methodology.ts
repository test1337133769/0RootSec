export interface MethodologyPhase {
  number: string;
  title: string;
  summary: string;
  activities: string[];
  output: string;
}

export const methodologyPhases: MethodologyPhase[] = [
  {
    number: "01",
    title: "Discovery",
    summary: "Align on business objectives, system architecture, and critical assets before testing begins.",
    activities: [
      "Identify target applications, APIs, networks, or cloud accounts",
      "Understand sensitive data flows and crown-jewel assets",
      "Review existing architecture diagrams or specifications",
    ],
    output: "Initial asset inventory and engagement profile",
  },
  {
    number: "02",
    title: "Scoping",
    summary: "Define exact boundaries, user roles, environments, and exclusions to ensure focused coverage.",
    activities: [
      "Confirm URLs, IP ranges, repositories, or mobile builds in scope",
      "Define permission tiers and test accounts required",
      "Estimate effort and timeline based on complexity",
    ],
    output: "Approved Statement of Work (SoW) and target list",
  },
  {
    number: "03",
    title: "Rules of Engagement",
    summary: "Establish documented authorization, testing windows, escalation paths, and safety guardrails.",
    activities: [
      "Obtain signed written authorization from asset owners",
      "Define emergency stop procedures and out-of-bounds actions",
      "Establish encrypted communication channels",
    ],
    output: "Signed Rules of Engagement (RoE) and Authorization Letter",
  },
  {
    number: "04",
    title: "Reconnaissance",
    summary: "Map the exposed attack surface, endpoints, technologies, and trust boundaries.",
    activities: [
      "Enumerate subdomains, services, API routes, and client-side logic",
      "Identify frameworks, identity providers, and third-party integrations",
      "Build a threat model of high-risk attack paths",
    ],
    output: "Attack surface map and prioritized test plan",
  },
  {
    number: "05",
    title: "Vulnerability Identification",
    summary: "Systematically probe controls using manual analysis and targeted tooling.",
    activities: [
      "Test authentication, session handling, and access control matrices",
      "Inspect input validation, injection sinks, and business logic states",
      "Audit cloud IAM, network segmentation, or binary protections",
    ],
    output: "Candidate vulnerability list for manual verification",
  },
  {
    number: "06",
    title: "Controlled Exploitation",
    summary: "Safely validate exploitability and chain weaknesses without impacting availability.",
    activities: [
      "Develop minimal, non-destructive proof-of-concept payloads",
      "Test privilege escalation and cross-tenant boundaries",
      "Document exact HTTP requests, commands, or state transitions",
    ],
    output: "Confirmed findings with reproducible PoC evidence",
  },
  {
    number: "07",
    title: "Impact Validation",
    summary: "Assess real-world business and technical impact beyond theoretical severity scores.",
    activities: [
      "Evaluate confidentiality, integrity, and availability impact",
      "Score findings using CVSS alongside business context",
      "Eliminate false positives and low-signal noise",
    ],
    output: "Contextualized risk ratings and impact narratives",
  },
  {
    number: "08",
    title: "Reporting",
    summary: "Deliver clear, actionable documentation tailored to both leadership and engineering teams.",
    activities: [
      "Prepare Executive Summary for leadership and stakeholders",
      "Write detailed technical findings with step-by-step reproduction",
      "Provide stack-specific remediation guidance",
    ],
    output: "Formal VAPT Report delivered via encrypted channel",
  },
  {
    number: "09",
    title: "Remediation Support",
    summary: "Collaborate with your engineers to clarify findings and validate proposed fixes.",
    activities: [
      "Conduct technical debrief walkthroughs",
      "Review architectural or code-level remediation approaches",
      "Answer follow-up engineering questions",
    ],
    output: "Engineering alignment on remediation plan",
  },
  {
    number: "10",
    title: "Retesting",
    summary: "Independently verify that remediated vulnerabilities are properly closed.",
    activities: [
      "Re-execute proof-of-concept tests against patched environments",
      "Check for regression or incomplete fixes",
      "Issue updated verification status in the final report",
    ],
    output: "Updated Retest / Verification Report",
  },
];

export const referencedStandards = [
  {
    name: "OWASP WSTG",
    fullName: "OWASP Web Security Testing Guide",
    scope: "Web application authentication, session, input, and logic testing baseline.",
  },
  {
    name: "OWASP ASVS",
    fullName: "OWASP Application Security Verification Standard",
    scope: "Architectural and code-level security control verification benchmark.",
  },
  {
    name: "OWASP API Top 10",
    fullName: "OWASP API Security Top 10",
    scope: "BOLA, broken authentication, excessive data exposure, and rate-limiting risks.",
  },
  {
    name: "PTES",
    fullName: "Penetration Testing Execution Standard",
    scope: "End-to-end engagement lifecycle from pre-engagement to reporting.",
  },
  {
    name: "NIST SP 800-115",
    fullName: "Technical Guide to Information Security Testing and Assessment",
    scope: "Structured network, host, and technical security assessment methodology.",
  },
  {
    name: "MITRE ATT&CK",
    fullName: "Adversarial Tactics, Techniques, and Common Knowledge",
    scope: "Adversary emulation and detection coverage mapping for Red Team engagements.",
  },
];
