const SUPABASE_URL = "https://xzzpmeqeqotectilyhwx.supabase.co";
const SUPABASE_KEY = "sb_publishable_FZEbiHrhDH-G9ggRzCkwgQ_V0BKHOn8";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);