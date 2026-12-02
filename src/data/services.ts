export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  highlights: string[];
  scope: string[];
  methodology: string[];
  deliverables: string[];
  process: { step: string; detail: string }[];
  faqs: ServiceFAQ[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: "web-application-penetration-testing",
    code: "SVC-01",
    title: "Web Application Penetration Testing",
    shortTitle: "Web App Pentesting",
    tagline: "Manual exploitation and business-logic analysis beyond automated scanners.",
    description:
      "Comprehensive manual and tool-assisted offensive assessment of modern web applications, single-page architectures, and server-side workflows to uncover high-impact vulnerabilities before adversaries do.",
    highlights: [
      "Authentication testing",
      "Authorization and access control",
      "Business logic vulnerabilities",
      "Injection vulnerabilities",
      "Session management",
      "OWASP Top 10",
      "API integration testing",
    ],
    scope: [
      "Public and authenticated web application portals (SPA, SSR, multi-tenant SaaS)",
      "Multi-role permission matrices (admin, operator, standard user, unauthenticated)",
      "Session lifecycle, JWT/cookie handling, CSRF protections, and SSO/OAuth2 flows",
      "File upload pipelines, rich-text parsers, webhooks, and third-party integrations",
      "Server-side request forgery (SSRF), SQL/NoSQL/template injection, and deserialization",
    ],
    methodology: [
      "Aligned with OWASP Web Security Testing Guide (WSTG) and OWASP ASVS",
      "Threat modeling of critical business workflows (payments, onboarding, privilege boundaries)",
      "Manual proxy-based interception and parameter tampering across every state transition",
      "Controlled proof-of-concept validation to confirm exploitability without disrupting availability",
    ],
    deliverables: [
      "Executive Summary detailing business risk and remediation priorities",
      "Technical Findings Report with CVSS v3.1/v4.0 context, reproduction steps, and HTTP evidence",
      "Actionable remediation guidance tailored to your application stack",
      "Post-remediation verification retest within the agreed engagement window",
    ],
    process: [
      { step: "01. Scoping & RoE", detail: "Define target URLs, test accounts, environments, and testing windows." },
      { step: "02. Mapping & Threat Model", detail: "Enumerate endpoints, roles, and high-value business logic flows." },
      { step: "03. Manual Exploitation", detail: "Validate authentication, access control, injection, and logic flaws." },
      { step: "04. Reporting & Retest", detail: "Deliver prioritized findings, walk through fixes, and verify patches." },
    ],
    faqs: [
      {
        question: "Should we test against staging or production?",
        answer:
          "We recommend a production-parity staging environment with seeded test accounts for each role. Production testing is possible when staging does not exist, subject to strict rate-limiting and non-destructive Rules of Engagement.",
      },
      {
        question: "Does this assessment provide a security certification?",
        answer:
          "No. 0RootSec provides independent technical assessment reports and remediation verification. No penetration test can guarantee complete security or serve as a formal accreditation.",
      },
    ],
  },
  {
    slug: "api-security-assessment",
    code: "SVC-02",
    title: "API Security Assessment",
    shortTitle: "API Security",
    tagline: "Deep inspection of REST, GraphQL, and microservice interfaces for broken object authorization and logic flaws.",
    description:
      "Targeted offensive testing of backend APIs, mobile backends, and B2B integration endpoints aligned with the OWASP API Security Top 10.",
    highlights: [
      "REST API testing",
      "GraphQL security",
      "Authentication and authorization",
      "BOLA/IDOR",
      "Rate limiting",
      "Input validation",
      "Business logic testing",
    ],
    scope: [
      "RESTful APIs, GraphQL schemas/mutations, and internal-to-external API gateways",
      "Object-level authorization (BOLA/IDOR) and function-level authorization (BFLA)",
      "API key management, OAuth2/OIDC scopes, and JWT signature/claim validation",
      "Rate limiting, resource exhaustion, pagination abuse, and batching attacks",
      "Schema introspection, mass assignment, and excessive data exposure",
    ],
    methodology: [
      "Aligned with OWASP API Security Top 10 and OpenAPI/GraphQL schema analysis",
      "Cross-tenant and cross-role token swapping across every endpoint",
      "Automated fuzzing paired with manual business-logic chaining",
      "Verification of gateway enforcement vs. downstream microservice trust boundaries",
    ],
    deliverables: [
      "Endpoint coverage matrix and authorization test summary",
      "Technical findings with reproducible cURL/HTTP request-response pairs",
      "Remediation patterns for middleware, schema validation, and rate controls",
      "Validation retesting of resolved API findings",
    ],
    process: [
      { step: "01. Specification Intake", detail: "Ingest OpenAPI/Swagger, Postman collections, or GraphQL schemas." },
      { step: "02. AuthZ Matrix Build", detail: "Map every role and tenant boundary against API operations." },
      { step: "03. Exploit Chaining", detail: "Test BOLA, mass assignment, race conditions, and rate bypasses." },
      { step: "04. Technical Debrief", detail: "Walk engineering teams through exact payloads and fixes." },
    ],
    faqs: [
      {
        question: "What documentation do you need to start an API assessment?",
        answer:
          "An OpenAPI/Swagger specification, Postman collection, or GraphQL introspection access alongside dedicated test credentials for each permission tier accelerates coverage significantly.",
      },
      {
        question: "Do you test GraphQL-specific risks?",
        answer:
          "Yes, including introspection exposure, query depth/complexity abuse, batching bypasses, field-level authorization gaps, and resolver injection.",
      },
    ],
  },
  {
    slug: "network-penetration-testing",
    code: "SVC-03",
    title: "Network Penetration Testing",
    shortTitle: "Network Pentesting",
    tagline: "External perimeter and internal infrastructure testing to expose reachable services, misconfigurations, and lateral paths.",
    description:
      "Rigorous assessment of external IP ranges, VPNs, firewalls, and internal corporate or production network segments to identify exploitable paths and segmentation weaknesses.",
    highlights: [
      "External attack surface assessment",
      "Internal network assessment",
      "Network service enumeration",
      "Configuration weaknesses",
      "Privilege escalation",
      "Segmentation testing",
    ],
    scope: [
      "External internet-facing IP blocks, edge appliances, VPNs, and exposed services",
      "Internal corporate networks, Active Directory / identity infrastructure, and management VLANs",
      "Network segmentation controls between production, staging, and corporate zones",
      "Service misconfigurations, weak protocols, default credentials, and patch gaps",
    ],
    methodology: [
      "Aligned with PTES (Penetration Testing Execution Standard) and NIST SP 800-115",
      "Thorough port, service, and banner enumeration followed by manual verification",
      "Controlled lateral movement and privilege escalation path mapping",
      "Strict avoidance of denial-of-service payloads unless explicitly authorized",
    ],
    deliverables: [
      "Attack path narrative showing how initial footholds chain to sensitive assets",
      "Host-by-host vulnerability and misconfiguration breakdown",
      "Network segmentation and hardening recommendations",
      "Retesting of critical and high-severity network exposures",
    ],
    process: [
      { step: "01. IP & Range Verification", detail: "Confirm ownership and authorization for all target CIDRs and hosts." },
      { step: "02. Service Discovery", detail: "Enumerate exposed ports, protocols, and management interfaces." },
      { step: "03. Controlled Exploitation", detail: "Validate credential weaknesses, lateral paths, and escalation." },
      { step: "04. Hardening Review", detail: "Deliver prioritized remediation and verify closed attack paths." },
    ],
    faqs: [
      {
        question: "How is internal network testing conducted for remote teams?",
        answer:
          "Internal testing is typically conducted via an authorized VPN connection or a dedicated hardened jump-host/appliance placed inside the target segment.",
      },
      {
        question: "Will network testing cause service downtime?",
        answer:
          "Our methodology prioritizes stability. Potentially disruptive checks (such as stress testing or unstable exploits) are excluded by default under our Rules of Engagement.",
      },
    ],
  },
  {
    slug: "mobile-application-security",
    code: "SVC-04",
    title: "Mobile Application Security",
    shortTitle: "Mobile Security",
    tagline: "Static, dynamic, and runtime analysis of Android and iOS applications and their supporting APIs.",
    description:
      "End-to-end security assessment of native and cross-platform mobile applications covering binary protections, local storage, inter-process communication, and backend APIs.",
    highlights: [
      "Android application assessment",
      "iOS application assessment",
      "Static analysis",
      "Dynamic analysis",
      "API communication",
      "Local data storage",
      "Reverse engineering",
    ],
    scope: [
      "Android (APK/AAB) and iOS (IPA) client binaries",
      "Local data storage (Keychain, Keystore, SQLite, SharedPreferences, logs)",
      "Transport security, certificate pinning implementation, and deep-link handling",
      "Binary reverse engineering, hardcoded secrets, and client-side bypasses",
      "Supporting mobile backend API endpoints",
    ],
    methodology: [
      "Aligned with OWASP Mobile Application Security Verification Standard (MASVS) & MASTG",
      "Static decompilation and manifest/plist inspection",
      "Dynamic instrumentation (Frida/objection) on physical or emulated test devices",
      "Interception of client-to-server traffic to test API authorization and integrity",
    ],
    deliverables: [
      "MASVS-aligned technical findings report for Android and/or iOS",
      "Proof-of-concept scripts and traffic captures demonstrating bypasses",
      "Platform-specific secure storage and hardening recommendations",
      "Verification retest on updated build artifacts",
    ],
    process: [
      { step: "01. Build Intake", detail: "Receive debug/release IPA or APK builds and test credentials." },
      { step: "02. Static & Binary Review", detail: "Inspect manifests, entitlements, secrets, and obfuscation." },
      { step: "03. Dynamic Instrumentation", detail: "Test runtime controls, local storage, and pinning." },
      { step: "04. API & Retest", detail: "Assess backend endpoints and validate patched mobile builds." },
    ],
    faqs: [
      {
        question: "Do you require source code for mobile testing?",
        answer:
          "Source code is helpful for gray-box assessments, but we can perform thorough black-box assessments using compiled IPA/APK builds.",
      },
      {
        question: "Do you test cross-platform frameworks like React Native or Flutter?",
        answer:
          "Yes. We assess native Android/iOS as well as React Native, Flutter, and hybrid WebView architectures.",
      },
    ],
  },
  {
    slug: "cloud-security-assessment",
    code: "SVC-05",
    title: "Cloud Security Assessment",
    shortTitle: "Cloud Security",
    tagline: "IAM, storage, network perimeter, and control-plane review across modern cloud environments.",
    description:
      "Focused configuration and attack-surface review of AWS, Azure, or GCP environments to identify over-privileged identities, exposed data stores, and lateral escalation paths.",
    highlights: [
      "Cloud configuration review",
      "IAM security",
      "Storage permissions",
      "Exposure analysis",
      "Cloud attack surface",
      "Misconfiguration assessment",
    ],
    scope: [
      "IAM policies, role assumption chains, service accounts, and cross-account trust",
      "Object storage buckets, snapshots, databases, and secrets management",
      "VPC/subnet architecture, security groups, load balancers, and ingress exposure",
      "Container orchestration (Kubernetes/ECS) and serverless function permissions",
    ],
    methodology: [
      "Read-only control-plane auditing paired with external attack-surface validation",
      "Analysis of effective permissions and privilege escalation paths in IAM graphs",
      "CIS Benchmarks and cloud provider security best-practice alignment",
      "Verification of logging, alerting, and guardrails without modifying production state",
    ],
    deliverables: [
      "Prioritized cloud risk register with exact resource ARNs/IDs",
      "IAM privilege-path analysis and least-privilege remediation policies",
      "Infrastructure-as-Code (Terraform/CloudFormation) hardening guidance",
      "Follow-up verification review after configuration changes",
    ],
    process: [
      { step: "01. Read-Only Access", detail: "Configure least-privilege auditor roles for target accounts." },
      { step: "02. Control-Plane Audit", detail: "Analyze IAM, storage, network, and compute configurations." },
      { step: "03. Exposure Validation", detail: "Confirm reachable public services and escalation paths." },
      { step: "04. Architecture Review", detail: "Deliver actionable IaC and policy remediation steps." },
    ],
    faqs: [
      {
        question: "What level of cloud access do you need?",
        answer:
          "We operate with read-only security auditor permissions (such as AWS SecurityAudit / ViewOnlyAccess) combined with external unauthenticated surface testing.",
      },
      {
        question: "Do you review Terraform or Infrastructure-as-Code?",
        answer:
          "Yes, IaC repositories can be included in scope to catch misconfigurations before deployment.",
      },
    ],
  },
  {
    slug: "red-team-assessment",
    code: "SVC-06",
    title: "Red Team Assessment",
    shortTitle: "Red Teaming",
    tagline: "Objective-driven adversary simulation to test detection, response, and operational resilience.",
    description:
      "Authorized, goal-oriented adversary simulation modeled on realistic threat actor tactics to evaluate how well your people, processes, and technical controls detect and contain an intrusion.",
    highlights: [
      "Authorized adversary simulation",
      "Attack path analysis",
      "Detection validation",
      "Security control assessment",
      "Detailed reporting",
    ],
    scope: [
      "Agreed crown-jewel objectives (e.g., reaching specific data stores or administrative planes)",
      "External reconnaissance, initial access vectors, and controlled lateral movement",
      "Evaluation of SOC/SIEM telemetry, EDR alerting, and incident response timelines",
      "Strict Rules of Engagement defining off-limits systems and emergency stop procedures",
    ],
    methodology: [
      "Mapped to MITRE ATT&CK tactics, techniques, and procedures (TTPs)",
      "Phased execution with white-cell coordination and deconfliction checkpoints",
      "Measurement of both preventive control effectiveness and detection latency",
      "Collaborative purple-team debrief to tune alerts and response playbooks",
    ],
    deliverables: [
      "Chronological attack-path timeline mapped to MITRE ATT&CK",
      "Detection & control gap matrix (what was blocked, alerted, or missed)",
      "Purple-team remediation and detection engineering recommendations",
      "Executive briefing for leadership and security operations",
    ],
    process: [
      { step: "01. Objective & White Cell", detail: "Establish crown-jewel goals, escalation contacts, and abort criteria." },
      { step: "02. Threat Emulation", detail: "Execute stealthy reconnaissance and initial access paths." },
      { step: "03. Path Progression", detail: "Validate lateral movement and control resilience toward objectives." },
      { step: "04. Purple Debrief", detail: "Correlate attacker actions with defender logs to improve detection." },
    ],
    faqs: [
      {
        question: "How does a Red Team assessment differ from a penetration test?",
        answer:
          "Penetration testing aims to find as many vulnerabilities as possible within a defined scope. Red Teaming simulates a targeted adversary attempting to achieve specific objectives while testing your detection and response capabilities.",
      },
      {
        question: "Is the internal security team notified in advance?",
        answer:
          "A small 'white cell' (typically leadership or a designated security lead) always authorizes and monitors the engagement for safety and deconfliction, while broader SOC teams may be tested blind if agreed.",
      },
    ],
  },
  {
    slug: "security-code-review",
    code: "SVC-07",
    title: "Security Code Review",
    shortTitle: "Code Review",
    tagline: "Source-level inspection of critical application logic, authentication, and data handling.",
    description:
      "Manual, human-led security review of your source code repositories to uncover subtle architectural flaws, race conditions, and logic bugs that black-box testing or SAST tools miss.",
    highlights: [
      "Secure coding review",
      "Authentication logic",
      "Authorization checks",
      "Injection risks",
      "Sensitive information handling",
    ],
    scope: [
      "Authentication, session, cryptography, and token-validation modules",
      "Authorization middleware, tenant isolation, and role-enforcement logic",
      "Database queries, ORM usage, command execution, and parser implementations",
      "Secrets handling, logging hygiene, and third-party dependency risk",
    ],
    methodology: [
      "Targeted threat-driven manual review rather than raw automated SAST noise",
      "Data-flow tracing from untrusted sources to sensitive sinks",
      "Review of concurrency, state machines, and cryptographic primitives",
      "Combined with dynamic verification where a test environment is available",
    ],
    deliverables: [
      "File-and-line-referenced findings with root-cause explanation",
      "Concrete code-level remediation patches and secure design patterns",
      "Architectural observations for systemic hardening",
      "Pull-request or patch verification review",
    ],
    process: [
      { step: "01. Repo & Architecture Sync", detail: "Walk through system architecture and prioritize high-risk modules." },
      { step: "02. Threat-Driven Audit", detail: "Trace trust boundaries, auth flows, and sensitive sinks." },
      { step: "03. Finding Validation", detail: "Confirm exploitability and eliminate false positives." },
      { step: "04. Patch Review", detail: "Review remediated commits with your engineering team." },
    ],
    faqs: [
      {
        question: "Which languages and frameworks do you review?",
        answer:
          "We review TypeScript/Node.js, Python, Go, Java, C#, Rust, PHP, and mobile Swift/Kotlin codebases, focusing on trust boundaries and framework-specific pitfalls.",
      },
      {
        question: "How is our source code handled and protected?",
        answer:
          "Source code is accessed under strict NDA, stored only in encrypted project workspaces for the duration of the engagement, and purged upon completion according to our data-handling policy.",
      },
    ],
  },
  {
    slug: "vulnerability-assessment",
    code: "SVC-08",
    title: "Vulnerability Assessment",
    shortTitle: "Vulnerability Assessment",
    tagline: "Structured asset discovery, vulnerability identification, validation, and prioritized remediation.",
    description:
      "Systematic discovery and triage of security weaknesses across your external or internal footprint, eliminating scanner noise through manual validation.",
    highlights: [
      "Asset discovery",
      "Vulnerability identification",
      "Risk classification",
      "Validation",
      "Remediation recommendations",
    ],
    scope: [
      "Internet-facing domains, subdomains, web properties, and network services",
      "Internal server fleets, workstations, and infrastructure components",
      "Outdated software versions, weak TLS/cipher configurations, and exposed panels",
      "Triage and false-positive elimination of existing scanner outputs",
    ],
    methodology: [
      "Comprehensive asset inventory and service fingerprinting",
      "Controlled vulnerability scanning paired with manual analyst verification",
      "Contextual risk scoring based on reachability, exploitability, and asset criticality",
      "Clear separation of confirmed exposures from informational hardening items",
    ],
    deliverables: [
      "Verified asset inventory and exposure summary",
      "Deduplicated, validated vulnerability register (no raw scanner dumps)",
      "Prioritized remediation roadmap (Immediate, Short-Term, Strategic)",
      "Optional verification scan after patching",
    ],
    process: [
      { step: "01. Asset Confirmation", detail: "Verify authorized domains, IP ranges, and internal segments." },
      { step: "02. Discovery & Profiling", detail: "Identify active hosts, services, and software versions." },
      { step: "03. Analyst Validation", detail: "Manually confirm findings and filter out false positives." },
      { step: "04. Prioritized Roadmap", detail: "Deliver an actionable remediation plan sorted by real risk." },
    ],
    faqs: [
      {
        question: "What is the difference between a Vulnerability Assessment and a Penetration Test?",
        answer:
          "A Vulnerability Assessment focuses on broad discovery, validation, and prioritization of weaknesses across an environment. A Penetration Test goes further by actively exploiting and chaining vulnerabilities to demonstrate real-world business impact.",
      },
      {
        question: "Do you just send an automated scanner PDF?",
        answer:
          "Never. Every finding in a 0RootSec report is reviewed and validated by a security analyst to remove false positives and provide context-aware remediation.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
