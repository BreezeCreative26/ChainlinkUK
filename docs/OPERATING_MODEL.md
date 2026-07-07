# ChainLink — Operating Model

## Chain lifecycle

```
Draft → Active → Exchanged → Completed
                           ↘ Fallen Through
```

### Chain creation (Phase 1)

1. Agent creates a chain, enters the property address and agreed price.
2. System generates a unique `chain_ref` (e.g. `CL-00042`).
3. Agent adds other properties in the chain (if known).
4. Agent invites parties via email; each receives a role-scoped invite link.

### Invites and access

- Invite links are single-use, time-limited (72 h default).
- Accepting creates a `ChainParty` row linking the user to the chain.
- Role determines what data is visible and what actions are permitted.

### Dashboard views

| Role | Primary view |
|---|---|
| Estate agent | All chains in their portfolio, task queue |
| Conveyancer | Chains they are acting on, document inbox |
| Buyer/Seller | Their chain(s) only, milestone progress bar |

### Milestone flow (per chain)

1. Offer agreed
2. Memorandum of Sale issued
3. Solicitors instructed
4. Searches ordered
5. Survey booked
6. Mortgage offer issued
7. Contracts exchanged
8. Completion

Each milestone has an owner (party role), a due date, and a status (`pending | in_progress | complete | blocked`).

### Tasks

Tasks are sub-items of milestones. Examples:
- "Return signed TA6 form" (assigned to seller's conveyancer)
- "Upload proof of funds" (assigned to buyer)

When a task is overdue, the chain is marked `needs_attention` and the assigned party is notified.

### Documents

Documents are uploaded to Supabase Storage with a chain-scoped path. Access is governed by RLS. Versions are tracked; the latest version is surfaced by default.
