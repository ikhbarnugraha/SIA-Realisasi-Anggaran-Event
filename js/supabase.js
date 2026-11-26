const SUPABASE_URL = "https://nlwdaexbrbuwpmjsvjcp.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_j9ubhFpr5d704YFZJnNs9A_RA5dTvKg";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("Supabase client berhasil dibuat.");