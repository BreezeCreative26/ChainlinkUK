# ChainLink — Architecture

## Stack

| Layer | Choice | Rationale |
|---|---|---|
| Framework | Next.js 14 (App Router) | RSC, file-based routing, Vercel-native |
| Language | TypeScript (strict) | Type safety for domain model |
| Styling | Tailwind CSS + shadcn/ui | Rapid, consistent UI; no runtime CSS |
| Database | Supabase (Postgres) | Managed Postgres, RLS, real-time |
| Auth | Supabase Auth | Email/password + magic link; JWT |
| Storage | Supabase Storage | Document uploads |
| Deployment | Vercel | Edge CDN, preview deploys, env management |

## Routing structure

```
app/
├── (marketing)/       — public homepage, own layout (no app shell)
├── (auth)/            — login, no sidebar
└── (app)/             — all authenticated routes, AppShell layout
    ├── dashboard/
    ├── chains/
    │   └── [id]/      — individual chain workspace
    ├── tasks/
    ├── documents/
    └── settings/
```

## Planned domain entities

```
Chain
  id, chain_ref (CL-XXXXX), status, created_at
  ↳ ChainLink (ordered property links within a chain)
      ↳ Property
          id, address, price, type
  ↳ ChainParty
      id, chain_id, role (agent | buyer | seller | conveyancer), user_id
  ↳ Milestone
      id, chain_id, type, status, due_at, completed_at
  ↳ Task
      id, milestone_id, assignee_id, title, status, due_at
  ↳ Document
      id, chain_id, name, storage_path, version, uploaded_by

Organisation (Business Workspace)
  id, name, type (agency | conveyancer_firm)
  ↳ OrganisationMember
      id, org_id, user_id, role (owner | member)
```

## RLS strategy

Every table protected by Postgres RLS. Patterns:

- `chains`: visible to all `ChainParty` members of that chain
- `tasks`: visible to assignee and chain parties
- `documents`: configurable per-document (some restricted to conveyancers)
- Organisation data: org members only

## Key architectural decisions

See `DECISIONS.md` for full decision log.

1. **Single `(app)` route group** — chain and business workspaces share identical layout at this stage. Split when navigation diverges (~Phase 2–3).
2. **No ORM** — raw `supabase-js` queries with typed responses. Add Drizzle/Kysely if query complexity warrants it.
3. **Server Components by default** — client components only where interactivity is needed.
4. **No state manager** — URL state + React state + Supabase realtime. Zustand/Jotai if needed in Phase 3+.
