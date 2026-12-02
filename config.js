/* Konfigurasi koneksi Supabase.
   Isi dua nilai di bawah dari Supabase: Project Settings → API.
   - SUPABASE_URL      : "Project URL"
   - SUPABASE_ANON_KEY : kunci "anon public" (aman dipasang di browser; akses data tetap dijaga oleh login + Row Level Security)
   Biarkan kosong untuk mode lokal (data hanya di browser). */
window.APP_CONFIG = {
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: ""
};
