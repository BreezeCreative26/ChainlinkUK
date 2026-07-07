# ChainLink — Roadmap

## Phase 0 — Foundation scaffold ✅ (current)

- [x] Next.js 14 App Router project setup
- [x] Tailwind CSS + shadcn/ui design system
- [x] Route structure and layout shell (AppShell, Sidebar, Topbar)
- [x] Marketing homepage
- [x] Auth placeholder (login form, no Supabase connection)
- [x] App pages: Dashboard, Chains, Chain workspace, Tasks, Documents, Settings
- [x] Design tokens (teal primary, Inter/Fraunces/JetBrains Mono)
- [x] Product and architecture documentation

## Phase 1 — Auth and chain creation

- [ ] Supabase project provisioned (Postgres, Auth, Storage)
- [ ] Email/password + magic link auth
- [ ] Protected routes (middleware session check)
- [ ] Organisation (workspace) creation
- [ ] Chain creation form (address, price, parties)
- [ ] `chain_ref` generation (CL-XXXXX)
- [ ] Party invites (email, role-scoped, time-limited)
- [ ] Milestone creation and basic status tracking
- [ ] RLS policies for chains and parties

## Phase 2 — Task management and documents

- [ ] Task CRUD with assignee and due date
- [ ] Supabase Storage integration (document upload)
- [ ] Document versioning
- [ ] In-app notifications (Supabase realtime)
- [ ] Email notifications (Resend / Postmark)
- [ ] Chain health indicator (on-track / at-risk / blocked)
- [ ] Mobile sidebar (slide-over drawer)

## Phase 3 — Advanced features

- [ ] Chain link visualisation (D3 or custom SVG)
- [ ] Guest access (buyer/seller read-only view)
- [ ] Audit log (all state changes timestamped)
- [ ] Bulk chain import (CSV for agencies with existing pipeline)
- [ ] Cross-chain reporting for agency managers

## Phase 4 — Billing and growth

- [ ] Stripe integration (per-office subscription)
- [ ] Tiered plans (free guest / starter / professional / enterprise)
- [ ] White-labelling for large agency groups
- [ ] API for integration with CRM systems (Reapit, Jupix, etc.)
