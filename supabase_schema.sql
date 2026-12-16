-- ====================================================================
-- SAJFARM E-COMMERCE DATABASE SCHEMA (SUPABASE POSTGRESQL)
-- ====================================================================
-- Copy and paste this script directly into your Supabase Dashboard:
-- SQL Editor -> New Query -> Run
-- ====================================================================

-- Customer accounts live in Supabase Auth (auth.users). No public password table.
-- If the old script was installed, immediately revoke browser access without deleting data.
DO $
BEGIN
  IF to_regclass('public.customers') IS NOT NULL THEN
    REVOKE ALL ON public.customers FROM PUBLIC, anon, authenticated;
    DROP POLICY IF EXISTS "Allow public read and write on customers" ON public.customers;
  END IF;
END $;

-- 2. ORDERS TABLE
CREATE TABLE IF NOT EXISTS public.orders (
    id TEXT PRIMARY KEY, -- e.g. 'SAJ-8942-LG'
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    date TEXT,
    state TEXT NOT NULL,
    area TEXT,
    address TEXT NOT NULL,
    mandatory_fallback TEXT NOT NULL,
    van_accessibility TEXT,
    items JSONB NOT NULL DEFAULT '[]'::JSONB,
    delivery_fee NUMERIC NOT NULL DEFAULT 0,
    total_amount NUMERIC NOT NULL DEFAULT 0,
    payment_method TEXT NOT NULL,
    payment_status TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'order_confirmed',
    driver_name TEXT,
    driver_phone TEXT,
    van_plate TEXT,
    estimated_arrival TEXT,
    timeline JSONB NOT NULL DEFAULT '[]'::JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. WAITLIST / PRE-ORDERS TABLE (COMING SOON PRODUCTS)
CREATE TABLE IF NOT EXISTS public.waitlist (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id TEXT NOT NULL,
    product_name TEXT NOT NULL,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    state TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================
-- Enable RLS on all tables
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;

-- Keep these tables private until dedicated order and waitlist policies are deployed.
DROP POLICY IF EXISTS "Allow public read access on orders" ON public.orders;
DROP POLICY IF EXISTS "Allow public insert on orders" ON public.orders;
DROP POLICY IF EXISTS "Allow public update on orders" ON public.orders;
DROP POLICY IF EXISTS "Allow public insert on waitlist" ON public.waitlist;
DROP POLICY IF EXISTS "Allow public select on waitlist" ON public.waitlist;
