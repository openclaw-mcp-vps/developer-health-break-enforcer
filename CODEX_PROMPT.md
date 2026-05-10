# Build Task: developer-health-break-enforcer

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: developer-health-break-enforcer
HEADLINE: Force healthy breaks during coding sessions
WHAT: Monitors coding activity, enforces break schedules, tracks eye strain metrics, suggests exercises
WHY: RSI affects 60% of developers, productivity drops 40% without regular breaks
WHO PAYS: Individual developers and dev teams
NICHE: health-tracking
PRICE: $$7/mo

ARCHITECTURE SPEC:
A Next.js desktop app that monitors IDE activity via file system watchers and window focus detection, enforces customizable break schedules with blocking overlays, and tracks health metrics. Uses Electron for system-level monitoring and native notifications, with a web dashboard for analytics and team management.

PLANNED FILES:
- src/app/page.tsx
- src/app/dashboard/page.tsx
- src/app/api/auth/route.ts
- src/app/api/activity/route.ts
- src/app/api/breaks/route.ts
- src/app/api/webhooks/lemonsqueezy/route.ts
- src/components/BreakOverlay.tsx
- src/components/ActivityMonitor.tsx
- src/components/HealthMetrics.tsx
- src/components/ExerciseGuide.tsx
- src/lib/activity-tracker.ts
- src/lib/break-scheduler.ts
- src/lib/health-calculator.ts
- src/lib/lemonsqueezy.ts
- electron/main.js
- electron/preload.js
- prisma/schema.prisma

DEPENDENCIES: next, tailwindcss, prisma, @prisma/client, next-auth, electron, electron-builder, @lemonsqueezy/lemonsqueezy.js, chokidar, node-window-manager, recharts, framer-motion, react-hook-form, zod, lucide-react

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Stripe Payment Link for payments (hosted checkout — use the URL directly as the Buy button href)
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}
- NO HEAVY ORMs: Do NOT use Prisma, Drizzle, TypeORM, Sequelize, or Mongoose. If the tool needs persistence, use direct SQL via `pg` (Postgres) or `better-sqlite3` (local), or just filesystem JSON. Reason: these ORMs require schema files and codegen steps that fail on Vercel when misconfigured.
- INTERNAL FILE DISCIPLINE: Every internal import (paths starting with `@/`, `./`, or `../`) MUST refer to a file you actually create in this build. If you write `import { Card } from "@/components/ui/card"`, then `components/ui/card.tsx` MUST exist with a real `export const Card` (or `export default Card`). Before finishing, scan all internal imports and verify every target file exists. Do NOT use shadcn/ui patterns unless you create every component from scratch — easier path: write all UI inline in the page that uses it.
- DEPENDENCY DISCIPLINE: Every package imported in any .ts, .tsx, .js, or .jsx file MUST be
  listed in package.json dependencies (or devDependencies for build-only). Before finishing,
  scan all source files for `import` statements and verify every external package (anything
  not starting with `.` or `@/`) appears in package.json. Common shadcn/ui peers that MUST
  be added if used:
  - lucide-react, clsx, tailwind-merge, class-variance-authority
  - react-hook-form, zod, @hookform/resolvers
  - @radix-ui/* (for any shadcn component)
- After running `npm run build`, if you see "Module not found: Can't resolve 'X'", add 'X'
  to package.json dependencies and re-run npm install + npm run build until it passes.

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_STRIPE_PAYMENT_LINK  (full URL, e.g. https://buy.stripe.com/test_XXX)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  (pk_test_... or pk_live_...)
- STRIPE_WEBHOOK_SECRET  (set when webhook is wired)

BUY BUTTON RULE: the Buy button's href MUST be `process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK`
used as-is — do NOT construct URLs from a product ID, do NOT prepend any base URL,
do NOT wrap it in an embed iframe. The link opens Stripe's hosted checkout directly.

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.


PREVIOUS ATTEMPT FAILED WITH:
Codex exited 1: Reading additional input from stdin...
OpenAI Codex v0.121.0 (research preview)
--------
workdir: /tmp/openclaw-builds/developer-health-break-enforcer
model: gpt-5.3-codex
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: xhigh
reasoning summaries: none
session id: 019e1378-893e-7281-9aed-3baf5156f758
--------
user
# Build Task: developer-health-break-enforcer

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: developer-health-break-enfo
Please fix the above errors and regenerate.