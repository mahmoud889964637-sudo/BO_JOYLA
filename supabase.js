const SUPABASE_URL = "https://lnippsrtagxhszyvabmj.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_GFy0gNYoQm6GZHdRAZA95Q_9vXXU7-k";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
