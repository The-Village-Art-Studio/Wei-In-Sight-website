-- Add bio column to pages table
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS bio TEXT;
