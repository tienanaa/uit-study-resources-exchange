---
name: studex-pr-qa-review
description: >-
  Use this skill before opening a Pull Request, when reviewing code, or when
  generating QA test cases for Studex UIT features.
---

# Studex UIT — Pre-PR Review & QA Checklist

Before marking a task ready for merge, audit the diff against every item below:

## 1. Automated Checks
- Run linter (`npm run lint`), production build (`npm run build` in `frontend/`), and backend smoke/test checks. All must pass with zero warnings/errors.

## 2. Security & Privacy Audit
- No secrets, `.env` values, or raw tokens in code or logs (`backend/.env` must stay untracked).
- Every mutating API endpoint verifies authentication + ownership/role on the Backend and/or Supabase RLS.
- Public user/availability endpoints never leak `PRIVATE_CLASS` schedule slots or private user data (`BR-11`).
- Rate limits are preserved on Auth/OTP, Posting, and Messaging endpoints.

## 3. Edge-Case Audit
- Check Concurrency (double-click / 2 buyers at once), Empty/Fallback states (`< 3` price samples, 0 search results), Error handling (network failure, 409 conflict), and Cancel/Rollback flows.

## 4. Output Format
Summarize the PR with:
- Ticket/Story ID and concise summary of changes.
- Test cases executed (Happy path + Negative/Edge cases).
- Any SQL migration or `.env.example` changes required for Staging/Production.
