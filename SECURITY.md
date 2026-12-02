# 0RootSec — Platform Security Architecture

## 1. HTTP Security Headers (`next.config.ts`)
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
- `Content-Security-Policy` restricting script, style, connect, and frame ancestors (`frame-ancestors 'none'`)
- `poweredByHeader: false`

## 2. Input Validation & Anti-Abuse
- All API routes (`/api/contact`, `/api/assessment`) validate payloads server-side using strict `zod` schemas (`src/lib/validation.ts`).
- Honeypot fields (`hpField`) reject automated bot submissions.
- Sliding-window rate limiting (`src/lib/rate-limit.ts`) returns `429 Too Many Requests` with `Retry-After` headers. For multi-region production, pair with Cloudflare WAF Rate Limiting.
- **No Target Scanning:** Submitted URLs/scopes are strictly stored for manual consultant review and are never probed or scanned automatically.

## 3. Authentication, Authorization & Data Isolation
- Passwords are never handled or stored in plaintext; production authentication uses Supabase Auth.
- `supabase/migrations/001_initial_schema.sql` enforces Row-Level Security (RLS) on every table:
  - Clients can only read projects, findings, and report metadata belonging to their `organization_id`.
  - Consultants and Administrators have elevated access controlled by `public.user_role`.
  - Sensitive reports must be stored in a **private** storage bucket and delivered solely via short-lived signed URLs after server-side authorization.

## 4. Secrets & Dependency Hygiene
- `SUPABASE_SERVICE_ROLE_KEY` and `RESEND_API_KEY` are read exclusively in server-side route handlers and never prefixed with `NEXT_PUBLIC_`.
- Run `npm audit` regularly before every deployment.
