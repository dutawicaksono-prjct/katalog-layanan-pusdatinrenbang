-- =====================================================================
-- Skema database Katalog Layanan Pusdatinrenbang (Supabase / PostgreSQL)
-- Jalankan sekali di Supabase: SQL Editor → New query → tempel → Run.
-- Setiap tabel menyimpan satu "dokumen" per baris: id (teks) + data (JSON).
-- Bentuk ini sama dengan penyimpanan di versi prototipe, sehingga data
-- bisa dipindahkan apa adanya dan kolom baru tidak perlu migrasi.
-- =====================================================================

create table if not exists public.projects (
  id     text primary key,
  data   jsonb not null default '{}'::jsonb,
  diubah timestamptz not null default now()
);

-- layanan: hanya menyimpan TAMBAHAN/PERUBAHAN terhadap kamus.csv
-- (kamus.csv tetap menjadi data awal; entri di sini menimpa per id_tetap)
create table if not exists public.layanan (
  id     text primary key,          -- id_tetap, mis. K41, X11, PKT-HOSTING
  data   jsonb not null default '{}'::jsonb,
  diubah timestamptz not null default now()
);

-- meta: SOP, SLA rinci, persyaratan, status isian per layanan
create table if not exists public.meta (
  id     text primary key,          -- id_tetap
  data   jsonb not null default '{}'::jsonb,
  diubah timestamptz not null default now()
);

-- bpmn: file BPMN yang diunggah lewat aplikasi (XML disimpan di data->>'xml')
create table if not exists public.bpmn (
  id     text primary key,
  data   jsonb not null default '{}'::jsonb,
  diubah timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Keamanan: Row Level Security. Hanya pengguna yang sudah login yang
-- bisa membaca dan mengubah data. Pengunjung tanpa login tidak melihat apa pun.
-- ---------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['projects','layanan','meta','bpmn'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "baca_login" on public.%I', t);
    execute format('drop policy if exists "tulis_login" on public.%I', t);
    execute format('create policy "baca_login" on public.%I for select to authenticated using (true)', t);
    execute format('create policy "tulis_login" on public.%I for all to authenticated using (true) with check (true)', t);
  end loop;
end $$;

-- ---------------------------------------------------------------------
-- Realtime: perubahan dari perangkat lain langsung tampil
-- ---------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['projects','layanan','meta','bpmn'] loop
    begin
      execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null;
    end;
  end loop;
end $$;

-- Contoh query analisis (jalankan terpisah bila perlu):
-- select data->>'nama' as project, data->>'unit' as unit, data->>'pola' as pola
-- from projects order by diubah desc;
--
-- Frekuensi layanan di seluruh project:
-- select kode, count(*) from projects, jsonb_array_elements_text(data->'layanan') as kode
-- group by kode order by 2 desc;
