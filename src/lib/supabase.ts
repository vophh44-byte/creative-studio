import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://qcvxfpyquuxopefkvpmh.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_UYMCwNl-nQdrd6VzXvAbnQ_cQ0ZOno6";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});
