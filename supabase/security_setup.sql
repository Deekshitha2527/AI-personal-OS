-- =========================================================
-- SUPABASE SECURITY SETUP: ROW LEVEL SECURITY (RLS)
-- =========================================================
-- Run these commands in your Supabase SQL Editor to secure your database.
-- This ensures that users can ONLY access their own data.

-- 1. Enable RLS on your tables
ALTER TABLE IF EXISTS public.notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.summaries ENABLE ROW LEVEL SECURITY;

-- 2. Create Policy: Users can only see their own notes
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'notes' AND policyname = 'Users can only access their own notes'
    ) THEN
        CREATE POLICY "Users can only access their own notes" 
        ON public.notes 
        FOR ALL 
        USING (auth.uid() = user_id)
        WITH CHECK (auth.uid() = user_id);
    END IF;
END $$;

-- 3. Create Policy: Users can only see their own jobs
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'jobs' AND policyname = 'Users can only access their own jobs'
    ) THEN
        CREATE POLICY "Users can only access their own jobs" 
        ON public.jobs 
        FOR ALL 
        USING (auth.uid() = user_id)
        WITH CHECK (auth.uid() = user_id);
    END IF;
END $$;

-- 4. Create Policy: Users can only see their own summaries
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies 
        WHERE tablename = 'summaries' AND policyname = 'Users can only access their own summaries'
    ) THEN
        CREATE POLICY "Users can only access their own summaries" 
        ON public.summaries 
        FOR ALL 
        USING (auth.uid() = user_id)
        WITH CHECK (auth.uid() = user_id);
    END IF;
END $$;

-- =========================================================
-- VERIFICATION COMMANDS
-- =========================================================
-- Run this to check if RLS is enabled:
-- SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public';
