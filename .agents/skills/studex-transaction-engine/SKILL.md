---
name: studex-transaction-engine
description: >-
  MANDATORY whenever creating, editing, or debugging code related to Studex UIT
  transactions, meetup requests, 1-seller-to-N-buyers locking, 2-way book exchange,
  chat pinned cards, or 48h auto-complete jobs.
---

# Studex UIT — Transaction & Chat State Machine Guardrails

## State Machine (Strict Transitions Only)
Allowed transitions for `transactions.status`:
- `PENDING` -> `IN_PROGRESS` (Seller confirms) | `REJECTED` (Seller rejects) | `CANCELLED` (Buyer cancels request)
- `IN_PROGRESS` -> `COMPLETED` (Both confirm OR 48h auto-complete) | `CANCELLED` (Either party cancels with mandatory `cancel_reason`)
- `COMPLETED`, `CANCELLED`, `REJECTED` are terminal states (no further transitions).

## Mandatory Locking Rules (Concurrency Safety)
1. Execute `confirm` and `cancel` inside **PostgreSQL RPC Functions** (`confirm_transaction`, `cancel_transaction`) so they run atomically in a single ACID DB transaction.
2. Lock the primary listing row with `SELECT ... FOR UPDATE`.
3. If `exchange_listing_id` is present (2-way exchange), lock **both** listing rows in deterministic `id ASC` order to prevent deadlocks, verify both are `AVAILABLE`, and set both to `RESERVED`.
4. Rely on Partial Unique Index `uq_active_transaction_per_listing` (`WHERE status = 'IN_PROGRESS'`) as the final DB safety net; map unique constraint violations to `409 Conflict` (`ITEM_ALREADY_RESERVED`).

## Realtime & Side Effects (After DB Commit Only)
1. Rely on **Supabase Realtime (Postgres Changes)** on `transactions`, `messages`, and `listings` so both buyer and seller see pinned-card status transitions immediately without refresh.
2. On `confirm`: listing transitions to `RESERVED`, locking meetup buttons in all other conversations referencing the same `listing_id`.
3. On `cancel` from `IN_PROGRESS`: restore listing(s) to `AVAILABLE` and clear `auto_complete_at`, unlocking meetup buttons in other conversations.
4. On first `complete-step` (either `buyer_confirmed_at` or `seller_confirmed_at`): set `auto_complete_at = NOW() + INTERVAL '48 hours'` so Supabase `pg_cron` (or scheduled job) auto-completes after 48h. On second confirmation: mark `COMPLETED`, set listing(s) to `SOLD`/`EXCHANGED`, and clear `auto_complete_at`.

## Verification
- Always verify concurrency safety: 2 simultaneous `confirm` calls on the same listing must result in exactly 1 success (`200`) and 1 conflict (`409`).
