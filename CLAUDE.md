# Panduan untuk Claude

- Bahasa antarmuka dan komunikasi: Bahasa Indonesia. Pengguna: perencana Pusdatinrenbang (Bappenas), tim Knowledge Management.
- Situs statis tanpa build. Jangan menambah framework/bundler tanpa diminta.
- Identitas layanan: ID tetap (K01–K47, X01–X10, PKT-*), kode mnemonik (mis. INF-HOST), nama pendek. Tampilkan nama pendek dulu, kode sebagai pendamping; ID tetap hanya untuk relasi data.
- `kamus.csv` adalah rujukan kamus. Bila katalog berubah, kamus yang diperbarui.
- Isian yang dibuat Claude selalu berstatus "perlu divalidasi". Jangan mengubah isian berstatus "sudah ditelaah"; usulan ditulis di kolom catatan.
- Warna: NAVY #1F3864, BLUE #2A78D6, ORANGE #EB6834 (sorotan/di luar katalog). Peran: CTO #2A78D6, CDO #0F9D8F, COO #C9A227. Font Lexend.
- Konvensi BPMN: nama file `layanan_<nama>.bpmn`; langkah yang sama memakai ID & nama yang sama (T_EvalArsitektur, T_UjiKeamanan); dokumentasi task berisi Kode, Tim, SLA, Masukan, Keluaran.
- Nilai dari database/pengguna selalu di-escape (`h()`) sebelum masuk HTML.
- Uji di browser (desktop dan lebar 390px) sebelum membuka PR.
