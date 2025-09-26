import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://oghgaxsofpxuvydltgzl.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9naGdheHNvZnB4dXZ5ZGx0Z3psIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4MDkwMjMsImV4cCI6MjA3NDM4NTAyM30.CwLVzR7CLssVuLZaTrzwMhSVwiA4ApFf4TqsEl-S7oc';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
