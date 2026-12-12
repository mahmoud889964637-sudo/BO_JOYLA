
const SUPABASE_URL = "https://ujxjijixiaeakqvijpkg.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_oF-cXF7hnR9hhWyWmBSi_g_O5OfR_aB";

if (!window.supabase) {
  throw new Error("Supabase library was not loaded.");
}

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
