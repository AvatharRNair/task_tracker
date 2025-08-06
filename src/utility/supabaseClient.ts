import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://tjieykpshjzpbqsjdkxs.supabase.co"; // replace with your actual Supabase URL
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRqaWV5a3BzaGp6cGJxc2pka3hzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI4MjY4ODcsImV4cCI6MjA2ODQwMjg4N30.vIfItIoLheivNrVAe_OIGPDwedCK8sSiXjd17wRAuU4"; // replace with your Supabase anon key

export const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
