# Katalog Layanan Pusdatinrenbang

Workspace keterpaduan layanan digital Pusdatinrenbang dengan empat modul:

1. **Katalog Layanan**: nama pendek, kode mnemonik, peran, SOP/SLA/persyaratan, pencarian sinonim, serta tambah/ubah/hapus layanan.
2. **Pustaka BPMN**: membuka file `.bpmn` di browser (bpmn-js), mencari isi langkah dan lane, menandai langkah yang sama lintas BPMN, serta **mengedit atau membuat BPMN langsung di aplikasi** (editor bpmn-js, dimuat hanya saat tombol Edit diklik). Hasil edit disimpan ke pustaka; untuk BPMN bawaan, hasil edit menjadi unggahan pengganti.
3. **Pelacakan Project**: memilih layanan tanpa mengetik kode, template 8 butir keterangan, **tahap project** (Progress, Waiting For Confirmation, Pending, Done, Cancel) dengan ikon dan filter, posisi project di langkah BPMN, impor dari Google Sheets, dan ekspor CSV.
4. **Peta Keterpaduan**: status project, jaringan keterpaduan, sebaran peran, titik masuk (kategori bisa dikelola), hambatan, dan peringatan duplikasi berdasarkan isian proses bisnis.
5. **Permohonan Layanan**: dasar alat permohonan layanan. Pembagian jenis mengikuti *Kertas Kerja Pengisian Jenis Standar Pelayanan Internal Bappenas* (Des 2026): Bab I *Layanan Digital Pusdatinrenbang* (18 produk, menuju pengguna akhir) dan Bab II *Layanan Integrasi Sistem Digital* (21 produk, sistem ke sistem). Pemetaan id_tetap ke nomor produk ada di `KKERJA` (`app.js`). Layanan yang tidak tercantum di kertas kerja tampil di kotak *Di luar kertas kerja*; usulan jenisnya di `JUSUL`, keputusan disimpan di `meta/__jenis`.
   - Nama resmi di `kamus.csv` disamakan dengan kertas kerja. Layanan yang digabung (mis. VA + Pentest menjadi KAM-APL) tetap ada di kamus dengan nama berawalan `(digabung ke …)`; kode lamanya dipetakan lewat `ALIASK` sehingga project dan BPMN lama tetap terbaca tanpa migrasi.
   - Katalog hanya berisi 39 produk itu. Kelompok layanan = dua jenis layanan; kelompok lama disimpan sebagai sinonim. Layanan yang tidak tercantum (PLT-WA dan USL-*) diarsipkan dengan nama berawalan `(di luar standar pelayanan)`; project lama yang memakainya tetap terbaca dan ditandai oranye. Peta Keterpaduan punya kartu *Jenis layanan yang diminta*.

Pola layanan dan paket layanan sedang disembunyikan (`FITUR` di `app.js`); datanya tetap tersimpan.

Aplikasi ini **situs statis**: HTML, CSS, dan JavaScript biasa, tanpa proses build. Data disimpan di **Supabase**, dan hosting di **Vercel**.

---

## Struktur folder

| File / folder | Isi |
|---|---|
| `index.html` | Kerangka halaman: header, navigasi, dan empat modul |
| `style.css` | Seluruh tampilan (tema putih-biru, font Lexend) |
| `app.js` | Seluruh logika: kamus, pencarian, BPMN, project, grafik, penyimpanan |
| `icons.js` | Ikon (Lucide, lisensi ISC) |
| `config.js` | **Alamat & kunci Supabase** (diisi sekali) |
| `kamus.csv` | Kamus kode layanan, sebagai data awal katalog |
| `bpmn/` | BPMN bawaan (contoh, perlu divalidasi) + `index.json` sebagai daftar file |
| `vendor/` | Pustaka bpmn-js (penampil dan editor BPMN, font palet `bpmn-font.css`) dan supabase-js |
| `supabase/schema.sql` | Membuat tabel, aturan akses (RLS), dan realtime |
| `supabase/seed.sql` | Data project dari versi prototipe |

### Cara kerja data

- **Katalog** dibaca dari `kamus.csv`. Perubahan yang dibuat di aplikasi disimpan di tabel `layanan` dan menimpa kamus per `id_tetap`. Tombol *Ekspor kamus (CSV)* menghasilkan kamus terbaru.
- **Project, SOP/SLA (`meta`), dan BPMN unggahan** disimpan di tabel Supabase masing-masing. Setiap baris berisi `id` dan `data` (JSON).
- Bila `config.js` masih kosong, aplikasi berjalan dalam **mode lokal**: data hanya tersimpan di browser yang dipakai. Mode ini cocok untuk mencoba.

---

## Langkah setup (sekali saja)

### 1. Supabase (database + login)
1. Daftar/masuk di https://supabase.com, lalu klik **New project**. Region: **Southeast Asia (Singapore)**.
2. Buka **SQL Editor → New query**, tempel isi `supabase/schema.sql`, lalu klik **Run**.
3. (Opsional) Jalankan juga `supabase/seed.sql` untuk memindahkan data project dari prototipe.
4. Buka **Authentication → Users → Add user**. Buat akun untuk diri sendiri (email + kata sandi, centang *Auto confirm*).
   Disarankan juga mematikan pendaftaran publik: **Authentication → Sign In / Providers → Allow new users to sign up** = off.
5. Buka **Project Settings → API**, lalu salin **Project URL** dan kunci **anon public** ke `config.js`.

### 2. Vercel (hosting)
1. Masuk di https://vercel.com dengan akun GitHub.
2. Klik **Add New → Project**, lalu pilih repo `katalog-layanan-pusdatinrenbang` dan klik **Import**.
3. Framework Preset: **Other**. Build command dan output dibiarkan kosong. Klik **Deploy**.
4. Selesai: situs tersedia di `https://<nama>.vercel.app`. Setiap ada perubahan di branch `main`, Vercel otomatis memperbarui situs.

### 3. Menjalankan di komputer sendiri (opsional)
```bash
cd katalog-layanan-pusdatinrenbang
python -m http.server 8000
# buka http://localhost:8000
```

---

## Alur pengembangan bersama Claude

1. Tulis permintaan perubahan di thread project Claude.
2. Claude membuat perubahan di branch baru dan membuka **Pull Request**.
3. Vercel otomatis membuat **Preview URL** untuk PR tersebut, sehingga perubahan bisa dicoba dulu tanpa mengganggu versi utama.
4. Bila sudah sesuai, **Merge** PR. Versi utama di Vercel ikut diperbarui.

## Keamanan dan tata kelola

- Kunci `anon public` memang dirancang untuk dipasang di browser. Akses data tetap dijaga oleh **login + Row Level Security**: tanpa login, tidak ada data yang terbaca.
- Jangan pernah memasang kunci **service_role** di `config.js`.
- Data tersimpan di layanan cloud (Supabase, Singapore). Untuk data sensitif atau implementasi produksi, rujukannya adalah pembangunan di infrastruktur Bappenas oleh Tim Aplikasi.
- Tombol **Cadangan JSON** dan **Pulihkan cadangan** di modul Pelacakan Project dipakai untuk membuat salinan seluruh data secara berkala.
