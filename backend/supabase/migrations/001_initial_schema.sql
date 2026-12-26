-- ============================================================================
-- STUDEX UIT — Initial PostgreSQL Schema for Supabase
-- Version: 1.0 (Aligned with PRD v1.1 & System Architecture v1.1)
-- Run this file in Supabase SQL Editor when initializing the project.
-- ============================================================================

-- Enable UUID generation extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. USERS (Extends Supabase auth.users)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL CHECK (email ~* '^[A-Za-z0-9._%+-]+@gm\.uit\.edu\.vn$'),
    full_name TEXT NOT NULL,
    avatar_url TEXT,
    role TEXT NOT NULL DEFAULT 'STUDENT' CHECK (role IN ('STUDENT', 'ADMIN')),
    avg_rating NUMERIC(3, 2) NOT NULL DEFAULT 0.00,
    review_count INT NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'SUSPENDED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 2. USER AVAILABILITY SLOTS (BR-11: Separate public free slots vs private classes)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_availability_slots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    day_of_week SMALLINT NOT NULL CHECK (day_of_week BETWEEN 2 AND 8), -- 2=Mon .. 8=Sun
    start_time TIME NOT NULL,
    end_time TIME NOT NULL CHECK (end_time > start_time),
    slot_type TEXT NOT NULL CHECK (slot_type IN ('FREE_PUBLIC', 'PRIVATE_CLASS')),
    preferred_location TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_availability_user_type
    ON public.user_availability_slots (user_id, slot_type);

-- ----------------------------------------------------------------------------
-- 3. COURSES (UIT Course Catalog)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.courses (
    code TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    faculty TEXT
);

-- ----------------------------------------------------------------------------
-- 4. CATEGORIES (2-Level Hierarchy & Dynamic Templates — BR-02)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.categories (
    id SERIAL PRIMARY KEY,
    parent_id INT REFERENCES public.categories(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    template_type TEXT NOT NULL CHECK (template_type IN ('BOOK', 'PRINTED_DOC', 'DEVICE'))
);

-- ----------------------------------------------------------------------------
-- 5. LISTINGS & LISTING_CATEGORIES (BR-02, BR-03, BR-04)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.listings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    seller_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    course_code TEXT REFERENCES public.courses(code) ON DELETE SET NULL,
    title TEXT NOT NULL,
    description TEXT,
    listing_type TEXT NOT NULL CHECK (listing_type IN ('SELL', 'COMBO', 'FREE', 'EXCHANGE')),
    price INT NOT NULL DEFAULT 0 CHECK (
        (listing_type = 'FREE' AND price = 0) OR (listing_type <> 'FREE' AND price >= 0)
    ),
    status TEXT NOT NULL DEFAULT 'AVAILABLE' CHECK (
        status IN ('AVAILABLE', 'RESERVED', 'SOLD', 'EXCHANGED', 'HIDDEN')
    ),
    condition_attributes JSONB NOT NULL DEFAULT '{}'::jsonb,
    images JSONB NOT NULL DEFAULT '[]'::jsonb,
    desired_exchange_course TEXT REFERENCES public.courses(code) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.listing_categories (
    listing_id UUID NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
    category_id INT NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
    PRIMARY KEY (listing_id, category_id)
);

-- Performance indexes for filtering (< 1.5s P95)
CREATE INDEX IF NOT EXISTS idx_listings_filter
    ON public.listings (status, course_code, listing_type, price);
CREATE INDEX IF NOT EXISTS idx_listings_condition_gin
    ON public.listings USING GIN (condition_attributes);
CREATE INDEX IF NOT EXISTS idx_listings_seller
    ON public.listings (seller_id, status);

-- ----------------------------------------------------------------------------
-- 6. LISTING QUESTIONS (Public Q&A separate from Private Chat)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.listing_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    listing_id UUID NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
    asker_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    answer TEXT,
    answered_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_questions_listing
    ON public.listing_questions (listing_id, created_at DESC);

-- ----------------------------------------------------------------------------
-- 7. DEMANDS (Book Request & Weighted Matching — BR-07)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.demands (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    buyer_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    course_code TEXT NOT NULL REFERENCES public.courses(code) ON DELETE RESTRICT,
    category_ids INT[] NOT NULL DEFAULT '{}',
    budget_min INT NOT NULL DEFAULT 0 CHECK (budget_min >= 0),
    budget_max INT NOT NULL CHECK (budget_max >= budget_min),
    preferences JSONB NOT NULL DEFAULT '{}'::jsonb,
    status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'FULFILLED', 'CLOSED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_demands_course_status
    ON public.demands (course_code, status);

-- ----------------------------------------------------------------------------
-- 8. CONVERSATIONS & MESSAGES (1-1 Chat with Listing Card Tagging)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_a_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    user_b_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    last_message_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (user_a_id <> user_b_id)
);

CREATE UNIQUE INDEX IF NOT EXISTS uq_conversation_pair
    ON public.conversations (LEAST(user_a_id, user_b_id), GREATEST(user_a_id, user_b_id));

CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    listing_id UUID REFERENCES public.listings(id) ON DELETE SET NULL,
    message_type TEXT NOT NULL DEFAULT 'TEXT' CHECK (message_type IN ('TEXT', 'LISTING_CARD', 'SYSTEM')),
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_messages_conversation
    ON public.messages (conversation_id, created_at ASC);

-- ----------------------------------------------------------------------------
-- 9. TRANSACTIONS (4-Stage Lifecycle + 2-Way Exchange + BR-09 Lock)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
    listing_id UUID NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
    exchange_listing_id UUID REFERENCES public.listings(id) ON DELETE SET NULL,
    buyer_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    seller_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (
        status IN ('PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'REJECTED')
    ),
    meetup_time TIMESTAMPTZ,
    meetup_location TEXT,
    buyer_confirmed_at TIMESTAMPTZ,
    seller_confirmed_at TIMESTAMPTZ,
    auto_complete_at TIMESTAMPTZ,
    cancel_reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (buyer_id <> seller_id)
);

-- BR-09 Database Guarantee: Only 1 IN_PROGRESS transaction per listing at any time
CREATE UNIQUE INDEX IF NOT EXISTS uq_active_transaction_per_listing
    ON public.transactions (listing_id)
    WHERE status = 'IN_PROGRESS';

CREATE INDEX IF NOT EXISTS idx_transactions_participants
    ON public.transactions (buyer_id, seller_id, status);

-- ----------------------------------------------------------------------------
-- 10. REVIEWS (BR-12: 1 review per COMPLETED transaction by Buyer)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    transaction_id UUID UNIQUE NOT NULL REFERENCES public.transactions(id) ON DELETE CASCADE,
    reviewer_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    seller_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    tags TEXT[] NOT NULL DEFAULT '{}',
    comment TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 11. REPORTS (Moderation & Safety — US-6.2)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    target_listing_id UUID REFERENCES public.listings(id) ON DELETE SET NULL,
    target_user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    reason TEXT NOT NULL,
    description TEXT,
    evidence_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
    status TEXT NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'REVIEWED', 'RESOLVED', 'DISMISSED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 12. RPC FUNCTIONS FOR ACID TRANSACTION LOCKS (BR-09 & 2-Way Exchange)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.confirm_transaction(
    p_tx_id UUID,
    p_seller_id UUID
)
RETURNS public.transactions
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_tx public.transactions;
    v_primary_status TEXT;
    v_exchange_status TEXT;
BEGIN
    SELECT * INTO v_tx
    FROM public.transactions
    WHERE id = p_tx_id AND seller_id = p_seller_id AND status = 'PENDING'
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Transaction not found or not in PENDING state';
    END IF;

    -- Lock primary listing
    SELECT status INTO v_primary_status
    FROM public.listings
    WHERE id = v_tx.listing_id
    FOR UPDATE;

    IF v_primary_status <> 'AVAILABLE' THEN
        RAISE EXCEPTION 'Primary listing is no longer available';
    END IF;

    -- Lock exchange listing if 2-way exchange
    IF v_tx.exchange_listing_id IS NOT NULL THEN
        SELECT status INTO v_exchange_status
        FROM public.listings
        WHERE id = v_tx.exchange_listing_id
        FOR UPDATE;

        IF v_exchange_status <> 'AVAILABLE' THEN
            RAISE EXCEPTION 'Exchange listing is no longer available';
        END IF;

        UPDATE public.listings
        SET status = 'RESERVED', updated_at = NOW()
        WHERE id = v_tx.exchange_listing_id;
    END IF;

    -- Reserve primary listing and confirm transaction
    UPDATE public.listings
    SET status = 'RESERVED', updated_at = NOW()
    WHERE id = v_tx.listing_id;

    UPDATE public.transactions
    SET status = 'IN_PROGRESS', updated_at = NOW()
    WHERE id = p_tx_id
    RETURNING * INTO v_tx;

    RETURN v_tx;
END;
$$;

CREATE OR REPLACE FUNCTION public.cancel_transaction(
    p_tx_id UUID,
    p_actor_id UUID,
    p_reason TEXT
)
RETURNS public.transactions
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_tx public.transactions;
BEGIN
    IF p_reason IS NULL OR LENGTH(TRIM(p_reason)) = 0 THEN
        RAISE EXCEPTION 'Cancel reason is required';
    END IF;

    SELECT * INTO v_tx
    FROM public.transactions
    WHERE id = p_tx_id
      AND (buyer_id = p_actor_id OR seller_id = p_actor_id)
      AND status IN ('PENDING', 'IN_PROGRESS')
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Transaction cannot be cancelled';
    END IF;

    -- Re-open listings if transaction was IN_PROGRESS
    IF v_tx.status = 'IN_PROGRESS' THEN
        UPDATE public.listings
        SET status = 'AVAILABLE', updated_at = NOW()
        WHERE id = v_tx.listing_id;

        IF v_tx.exchange_listing_id IS NOT NULL THEN
            UPDATE public.listings
            SET status = 'AVAILABLE', updated_at = NOW()
            WHERE id = v_tx.exchange_listing_id;
        END IF;
    END IF;

    UPDATE public.transactions
    SET status = 'CANCELLED', cancel_reason = TRIM(p_reason), updated_at = NOW()
    WHERE id = p_tx_id
    RETURNING * INTO v_tx;

    RETURN v_tx;
END;
$$;

-- ----------------------------------------------------------------------------
-- 13. ROW LEVEL SECURITY (RLS) BASELINE POLICIES
-- ----------------------------------------------------------------------------
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_availability_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listing_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.demands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

-- BR-11: Public can ONLY read FREE_PUBLIC availability slots; owner can manage all own slots
CREATE POLICY "Public can view free availability slots"
    ON public.user_availability_slots FOR SELECT
    USING (slot_type = 'FREE_PUBLIC' OR auth.uid() = user_id);

CREATE POLICY "Users manage own availability slots"
    ON public.user_availability_slots FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- Public read policies for marketplace browsing
CREATE POLICY "Public can view active users"
    ON public.users FOR SELECT
    USING (status = 'ACTIVE');

CREATE POLICY "Public can view available listings"
    ON public.listings FOR SELECT
    USING (status = 'AVAILABLE' OR auth.uid() = seller_id);

CREATE POLICY "Public can view listing questions"
    ON public.listing_questions FOR SELECT
    USING (true);

CREATE POLICY "Public can view reviews"
    ON public.reviews FOR SELECT
    USING (true);
