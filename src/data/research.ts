export interface ResearchArticle {
  slug: string;
  title: string;
  category: "Technical Writeup" | "Vulnerability Analysis" | "Security Advisory" | "Security Best Practices";
  difficulty: "Intermediate" | "Advanced";
  readingTime: string;
  publishedAt: string;
  author: string;
  isDemoContent: boolean;
  summary: string;
  tableOfContents: { id: string; title: string }[];
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    codeBlock?: {
      language: string;
      filename?: string;
      code: string;
    };
  }[];
  relatedSlugs: string[];
}

export const researchArticles: ResearchArticle[] = [
  {
    slug: "identifying-bola-patterns-in-multi-tenant-apis",
    title: "Identifying Subtle BOLA & Tenant-Isolation Flaws in Multi-Tenant APIs",
    category: "Technical Writeup",
    difficulty: "Intermediate",
    readingTime: "7 min read",
    publishedAt: "Demonstration Article",
    author: "0RootSec Research Team [Placeholder]",
    isDemoContent: true,
    summary:
      "A practical analysis of how Broken Object Level Authorization (BOLA) persists in modern multi-tenant REST and GraphQL APIs despite JWT authentication.",
    tableOfContents: [
      { id: "overview", title: "Why Authentication Does Not Equal Authorization" },
      { id: "vulnerable-pattern", title: "Common Vulnerable Handler Pattern" },
      { id: "testing-approach", title: "Systematic Testing Approach" },
      { id: "remediation", title: "Defense-in-Depth Remediation" },
    ],
    sections: [
      {
        id: "overview",
        heading: "Why Authentication Does Not Equal Authorization",
        paragraphs: [
          "In multi-tenant SaaS architectures, endpoints frequently validate that a caller possesses a valid JWT or session token, but fail to verify that the requested resource ID belongs to the caller's tenant or organization.",
          "Because automated scanners lack context about which resource identifiers belong to which user, BOLA remains one of the highest-impact findings in manual API assessments.",
        ],
      },
      {
        id: "vulnerable-pattern",
        heading: "Common Vulnerable Handler Pattern",
        paragraphs: [
          "Consider an invoice retrieval endpoint where the database query filters solely by the primary key supplied in the URL path, without scoping the query to the authenticated tenant ID.",
        ],
        codeBlock: {
          language: "typescript",
          filename: "vulnerable-invoice-handler.ts",
          code: `// Vulnerable: authenticates user, but queries by raw ID without tenant scope
export async function getInvoice(req: Request, invoiceId: string) {
  const session = await verifySession(req);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const invoice = await db.invoices.findUnique({
    where: { id: invoiceId }, // Missing tenantId check
  });

  return Response.json(invoice);
}`,
        },
      },
      {
        id: "testing-approach",
        heading: "Systematic Testing Approach",
        paragraphs: [
          "During an API security assessment, analysts maintain at least two independent tenant accounts (Tenant A and Tenant B) and replay every read, update, and delete request across tenant boundaries.",
          "Pay special attention to nested resources, batch export endpoints, background job status IDs, and GraphQL node resolvers where authorization checks are often omitted.",
        ],
      },
      {
        id: "remediation",
        heading: "Defense-in-Depth Remediation",
        paragraphs: [
          "Enforce tenant scoping directly inside data-access queries or database Row-Level Security (RLS) policies, rather than relying on controller-level checks alone.",
        ],
        codeBlock: {
          language: "typescript",
          filename: "secure-invoice-handler.ts",
          code: `// Secure: query is strictly scoped to the authenticated tenant
export async function getInvoice(req: Request, invoiceId: string) {
  const session = await verifySession(req);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const invoice = await db.invoices.findFirst({
    where: {
      id: invoiceId,
      tenantId: session.tenantId,
    },
  });

  if (!invoice) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(invoice);
}`,
        },
      },
    ],
    relatedSlugs: [
      "ssrf-mitigation-beyond-ip-blocklists",
      "cloud-iam-privilege-escalation-paths",
    ],
  },
  {
    slug: "ssrf-mitigation-beyond-ip-blocklists",
    title: "SSRF Mitigation: Moving Beyond Fragile IP Blocklists",
    category: "Vulnerability Analysis",
    difficulty: "Advanced",
    readingTime: "8 min read",
    publishedAt: "Demonstration Article",
    author: "0RootSec Research Team [Placeholder]",
    isDemoContent: true,
    summary:
      "Why naive URL regex filters and static IP blocklists fail against DNS rebinding, HTTP redirects, and cloud metadata services—and how to architect safe outbound fetchers.",
    tableOfContents: [
      { id: "problem", title: "The Limits of URL Validation" },
      { id: "bypass-vectors", title: "Common Bypass Vectors" },
      { id: "hardening", title: "Hardening Outbound HTTP Clients" },
    ],
    sections: [
      {
        id: "problem",
        heading: "The Limits of URL Validation",
        paragraphs: [
          "Features such as webhook deliveries, link previews, and document importers often accept user-supplied URLs. Naive defenses inspect the hostname string before making the request, which leaves a Time-of-Check to Time-of-Use (TOCTOU) gap.",
        ],
      },
      {
        id: "bypass-vectors",
        heading: "Common Bypass Vectors",
        paragraphs: [
          "Attackers routinely bypass string-based blocklists using HTTP 302 redirects to internal addresses, IPv6-mapped IPv4 literals (such as ::ffff:169.254.169.254), or DNS records with a zero-second TTL that resolve to a public IP during validation and a private IP during connection.",
        ],
      },
      {
        id: "hardening",
        heading: "Hardening Outbound HTTP Clients",
        paragraphs: [
          "Validate the resolved IP address at the socket-connection layer, disable automatic HTTP redirects, enforce IMDSv2 on cloud compute instances, and route outbound user-triggered fetches through an isolated egress proxy with no access to internal RFC1918 or link-local ranges.",
        ],
        codeBlock: {
          language: "text",
          filename: "ssrf-defense-checklist.txt",
          code: `1. Enforce strict allowlist of schemes (https:// only) and ports (443).
2. Disable HTTP 3xx redirect following on untrusted outbound fetchers.
3. Resolve DNS once, reject private/loopback/link-local CIDRs, and pin the socket IP.
4. Require IMDSv2 (hop limit = 1) on cloud compute instances.
5. Isolate outbound webhook workers in a dedicated egress VPC/subnet.`,
        },
      },
    ],
    relatedSlugs: [
      "identifying-bola-patterns-in-multi-tenant-apis",
      "cloud-iam-privilege-escalation-paths",
    ],
  },
  {
    slug: "cloud-iam-privilege-escalation-paths",
    title: "Auditing Indirect IAM Privilege Escalation Paths in Cloud Environments",
    category: "Security Best Practices",
    difficulty: "Advanced",
    readingTime: "6 min read",
    publishedAt: "Demonstration Article",
    author: "0RootSec Research Team [Placeholder]",
    isDemoContent: true,
    summary:
      "How seemingly low-privilege permissions such as iam:PassRole combined with compute or serverless deployment rights create full administrative escalation paths.",
    tableOfContents: [
      { id: "indirect-paths", title: "Direct vs. Indirect Permissions" },
      { id: "passrole-example", title: "The PassRole + Compute Pattern" },
      { id: "prevention", title: "Preventive Controls & Guardrails" },
    ],
    sections: [
      {
        id: "indirect-paths",
        heading: "Direct vs. Indirect Permissions",
        paragraphs: [
          "Cloud IAM reviews often look for wildcard AdministratorAccess policies while overlooking combinations of benign-looking permissions that allow an identity to assume a higher-privileged role.",
        ],
      },
      {
        id: "passrole-example",
        heading: "The PassRole + Compute Pattern",
        paragraphs: [
          "If a developer or CI/CD role can pass an existing privileged execution role to a new serverless function or container task, that identity can execute arbitrary code under the target role's permissions.",
        ],
        codeBlock: {
          language: "json",
          filename: "risky-iam-combination.json",
          code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "iam:PassRole",
        "lambda:CreateFunction",
        "lambda:InvokeFunction"
      ],
      "Resource": "*"
    }
  ]
}`,
        },
      },
      {
        id: "prevention",
        heading: "Preventive Controls & Guardrails",
        paragraphs: [
          "Scope iam:PassRole strictly to specific, non-administrative role ARNs using Resource constraints and iam:PassedToService condition keys, and apply permission boundaries to developer-managed roles.",
        ],
      },
    ],
    relatedSlugs: [
      "identifying-bola-patterns-in-multi-tenant-apis",
      "ssrf-mitigation-beyond-ip-blocklists",
    ],
  },
];

export function getArticleBySlug(slug: string): ResearchArticle | undefined {
  return researchArticles.find((a) => a.slug === slug);
}
