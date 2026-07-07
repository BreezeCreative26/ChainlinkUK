# ChainLink — Decisions

This log records architectural and product decisions made during the build. It is a living document — add new entries as decisions are made.

---

## D-001 — Single `(app)` route group (not separate chain + business groups)

**Date**: Phase 0  
**Status**: Decided

**Context**: The product brief describes chain workspaces and business workspaces as conceptually distinct. The question was whether to split them into two route groups immediately.

**Decision**: Use a single `(app)` route group for now. Both workspace types share identical navigation and layout requirements at this stage. A premature split would add structural complexity with no behavioral benefit.

**Revisit trigger**: When chain-level navigation (e.g. chain-scoped sidebar, chain breadcrumb) actually diverges from business-level navigation. Expected around Phase 2–3.

**Where to make the split**: `src/components/layout/app-shell.tsx` has a comment marking the divergence point.

---

## D-002 — No ORM at this stage

**Date**: Phase 0  
**Status**: Decided

**Context**: Should the project use Drizzle ORM, Prisma, or raw `supabase-js`?

**Decision**: Start with raw `supabase-js` typed queries. Supabase's generated types provide good type safety without adding an ORM abstraction layer. Introduce Drizzle or Kysely if query complexity warrants it.

---

## D-003 — Desktop-first responsive strategy

**Date**: Phase 0  
**Status**: Decided

**Context**: ChainLink's primary users (estate agents, conveyancers) work at desktops. A mobile-first approach would add responsive complexity before the core product is built.

**Decision**: Desktop-first. The sidebar is fixed on desktop (`md` breakpoint and above). Below `md` it is hidden (slide-over drawer to be added in Phase 2).

---

## Open questions

- **Q1**: Should buyers and sellers get a separate subdomain or route group (e.g. `/guest/[token]`) to distinguish their limited-access view from the full agent/conveyancer app?
- **Q2**: What is the right chain reference format? `CL-00042` (sequential) or a short random slug (harder to enumerate)?
- **Q3**: Should document access control be per-document or per-role-per-chain?
