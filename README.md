# 0RootSec

**Offensive Security. Measurable Resilience.**

0RootSec is a complete, enterprise-grade cybersecurity consulting platform specializing in Vulnerability Assessment and Penetration Testing (VAPT).

## Architecture Overview

- **Frontend:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer Motion, Three.js, Lucide Icons
- **Validation & APIs:** Zod server-side schemas, honeypot spam checks, sliding-window rate limiting (`/api/contact`, `/api/assessment`, `/api/portal/status`)
- **Database & Auth:** PostgreSQL / Supabase schema with Row-Level Security (RLS) policies (`supabase/migrations/001_initial_schema.sql`)
- **Transactional Email:** Resend integration + 7 HTML-escaped email templates (`src/lib/email/templates.ts`)
- **Brand Assets:** Custom SVG wordmarks, icon mark, social avatar (`public/brand/`), and dynamic Open Graph image (`src/app/opengraph-image.tsx`)

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local

# 3. Run development server
npm run dev

# 4. Production build & lint
npm run lint
npm run build
```

## Key Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Homepage with 3D interactive attack-surface model, service discovery, and methodology |
| `/services` & `/services/[slug]` | Complete VAPT service directory + 8 dedicated service pages |
| `/methodology` | Interactive 10-phase engagement lifecycle & referenced standards |
| `/industries` | Sector-specific threat profiles (no fabricated client rosters) |
| `/research` & `/research/[slug]` | Technical writeups & advisories (clearly marked demonstration content) |
| `/about` | Company profile, mission, philosophy, and editable legal placeholders |
| `/contact` | General inquiry form with validation, honeypot, and consent |
| `/request-assessment` | Assessment scoping intake with mandatory authorization warning |
| `/disclosure` | Responsible Vulnerability Disclosure Policy |
| `/careers` | Practice tracks & honest openings status |
| `/faq` | VAPT & engagement FAQ |
| `/privacy`, `/terms`, `/cookies`, `/rules-of-engagement` | Legal & governance templates requiring legal review |

## Documentation

- [NOTIFICATIONS_SETUP.md](./NOTIFICATIONS_SETUP.md) — **$0 instant notifications** via Telegram Bot, Discord Webhook, or Resend
- [EMAIL_SETUP.md](./EMAIL_SETUP.md) — Custom domain email, DNS (MX/SPF/DKIM/DMARC), and Resend integration
- [DEPLOYMENT.md](./DEPLOYMENT.md) — Free-tier hosting evaluation, Cloudflare Pages vs Vercel, and production deployment
- [SECURITY.md](./SECURITY.md) — Application security controls, headers, RLS, and operational safeguards
- [COMPANY_SETUP.md](./COMPANY_SETUP.md) — Editable company placeholders to complete before launch
- [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md) — Pre-launch verification checklist
