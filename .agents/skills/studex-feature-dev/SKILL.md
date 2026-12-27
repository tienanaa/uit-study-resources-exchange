---
name: studex-feature-dev
description: >-
  Use this skill when implementing any new feature, user story, API endpoint,
  or full-stack module for Studex UIT from requirements through code and tests.
---

# Studex UIT — Feature Implementation Workflow

Follow this exact sequence whenever building a new feature or User Story:

## Step 1: Confirm Scope & Contract
1. Identify which User Story (`US-x.x`) and Business Rules (`BR-xx`) apply from `docs/studex_uit_ba_prd.md`.
2. Verify whether the feature belongs to **MVP (Phase 1)**; do not add out-of-scope features (e.g., view counters, multi-transaction pinned chat bars, online payment/cart) unless explicitly requested.
3. Confirm the exact REST API / Supabase Realtime payload format and HTTP error codes against `docs/studex_uit_system_architecture.md` before coding.

## Step 2: Database & Backend First
1. If schema changes are required, create a versioned SQL migration file in `backend/supabase/migrations/` first.
2. Add appropriate indexes and RLS policies for any new tables or filter/sort columns.
3. Implement Backend input validation matching PRD field rules inside `backend/src/controllers/`.
4. Enforce Role & Ownership authorization (RBAC + IDOR check) inside Backend controllers and Supabase RLS.
5. Return consistent JSON responses with clear Vietnamese user-facing error messages.

## Step 3: Frontend Implementation
1. Connect via `frontend/src/services/api.js`.
2. Implement all **4 mandatory UI states**: `Loaded`, `Loading (Skeleton)`, `Empty (with CTA)`, and `Error (with Retry)`.
3. Ensure Mobile (`390px`) and Desktop (`1280px`) layouts work cleanly.

## Step 4: Verify Before Finishing
1. Write or run at least 1 happy-path check and 1 negative/edge-case check for Backend business logic.
2. Run `npm run lint` and `npm run build` in `frontend/` and verify `backend/src/server.js` loads cleanly — fix all errors before reporting done.
