# Riset UI/UX — Proyek Akhir

## Informasi Umum
- **Nama Website:** Portal Resmi Pemerintah Kabupaten Brebes
- **URL:** https://brebeskab.go.id
- **Halaman yang diriset:** Halaman Utama (Beranda, Layanan Publik, Informasi Berita Daerah, dan Transparansi Anggaran)
- **Tanggal Riset:** 28 November 2026
- **Anggota Kelompok:**
  - Najwa Murassa Haq (3126521043) — Ketua Kelompok, Concept & Design System (Color Palette & Layout), serta Front-End Developer (Bagian Beranda & Transparansi TPAD)
  - Achmad Affandi (3126521055) — UI/UX Researcher & Front-End Developer (Bagian Laman Berita / Informasi Publik)
  - Siti Ayunda Fatimatun Najah (3126521041) — UI/UX Researcher & Front-End Developer (Bagian Layanan Publik & Footer)

---

## Dokumentasi Tampilan Halaman Asli

### 1. Tampilan Versi Desktop
![Tampilan Website Target — Versi Desktop](./screenshot-desktop-asli.jpeg)

### 2. Tampilan Versi Mobile
![Tampilan Website Target — Versi Mobile](./screenshot-mobile-asli.jpeg)

## Evaluasi Heuristik

### Heuristic #1: Visibility of System Status
- **Skor Pelanggaran (0–4):** 2
- **Temuan:**
  - Indikator menu aktif (*active state*) pada bar navigasi utama tidak terlihat mencolok saat pengguna berpindah kategori atau menggulir halaman.
  - Pada bagian berita dan pengumuman, tidak terdapat penanda pembaruan status real-time atau indikator progres saat memuat daftar konten tambahan.
- **Screenshot Bukti:**
  ![Screenshot Heuristic 1](./bukti-navbar.jpeg)
- **Dampak ke Pengguna:**
  - Pengguna terkadang bingung mengenai posisi halaman yang sedang diakses saat menelusuri portal pemerintah yang memiliki banyak sub-menu.
- **Kaitan dengan Rekomendasi Desain:**
  - Menambahkan penanda *active state* yang kontras pada bilah navigasi, indikator tanggal terbit yang jelas pada setiap kartu berita, serta informasi status anggaran TPAD secara transparan di halaman utama.

### Heuristic #2: Match Between System and Real World
- **Skor Pelanggaran (0–4):** 3
- **Temuan:**
  - Banyak menu layanan dan dokumen publik menggunakan singkatan birokrasi internal pemerintahan (seperti nama OPDIPKD atau istilah teknis administrasi) tanpa penjelasan singkat dalam bahasa masyarakat umum.
  - Pengelompokan layanan publik belum disusun berdasarkan kebutuhan sehari-hari warga (misalnya kependudukan, perizinan, pengaduan).
- **Screenshot Bukti:**
  ![Screenshot Heuristic 2](./bukti-layanan.jpeg)
- **Dampak ke Pengguna:**
  - Masyarakat awam kesulitan menebak menu mana yang harus diklik untuk mengurus dokumen atau mencari informasi tertentu.
- **Kaitan dengan Rekomendasi Desain:**
  - Mengelompokkan layanan publik ke dalam kartu kategori berbasis kebutuhan warga dengan ikon yang familier, judul yang lugas, serta deskripsi singkat pada setiap kartu layanan.

### Heuristic #3: User Control and Freedom
- **Skor Pelanggaran (0–4):** 0
- **Temuan:**
  - Tidak ditemukan pelanggaran signifikan. Halaman sudah menyediakan tombol *back-to-top* untuk kembali ke atas dengan cepat serta tautan eksternal terbuka di tab baru tanpa menutup halaman utama.
- **Dampak ke Pengguna:**
  - Pengguna dapat menelusuri halaman panjang maupun membuka layanan eksternal dengan leluasa tanpa kehilangan halaman awal.
- **Kaitan dengan Rekomendasi Desain:**
  - Mempertahankan kemudahan kontrol navigasi melalui *header* yang selalu mudah diakses serta modal pratinjau cepat untuk detail berita.

### Heuristic #4: Consistency and Standards
- **Skor Pelanggaran (0–4):** 3
- **Temuan:**
  - Ukuran tipografi, gaya tombol, radius sudut kartu, dan kombinasi warna antar-bagian (banner informasi, daftar berita, dan tautan layanan) belum seragam.
  - Tampilan responsif pada layar mobile memperlihatkan beberapa elemen teks dan kartu yang terlalu rapat dibandingkan tampilan desktop.
- **Screenshot Bukti:**
  ![Screenshot Heuristic 4](./bukti-mobile-tidak%20responsif.jpeg)
- **Dampak ke Pengguna:**
  - Antarmuka terasa kurang terstruktur sehingga pengguna perlu beradaptasi ulang saat berpindah dari satu bagian konten ke bagian lainnya.
- **Kaitan dengan Rekomendasi Desain:**
  - Menerapkan *Design System* yang konsisten mencakup palet warna resmi daerah (biru tua, biru aksen, dan putih bersih), skala tipografi baku, serta grid kartu yang responsif di desktop maupun mobile.

### Heuristic #5: Error Prevention
- **Skor Pelanggaran (0–4):** 1
- **Temuan:**
  - Kolom pencarian informasi tidak memiliki saran kata kunci otomatis (*autocomplete*) maupun batasan format input yang jelas.
  - Tautan eksternal yang sedang tidak aktif atau dalam pemeliharaan tidak diberi label status sebelumnya.
- **Screenshot Bukti:**
  ![Screenshot Heuristic 5](./bukti-pencarian-error-prevention.jpeg)
- **Dampak ke Pengguna:**
  - Pengguna berisiko mendapatkan hasil pencarian kosong (*no results*) atau membuka tautan layanan yang tidak dapat diakses.
- **Kaitan dengan Rekomendasi Desain:**
  - Menyediakan fitur filter/pencarian cepat berbasis kategori yang sudah terkurasi serta memastikan setiap tautan layanan memiliki label tujuan yang jelas.

### Heuristic #6: Recognition Rather Than Recall
- **Skor Pelanggaran (0–4):** 0
- **Temuan:**
  - Tidak ditemukan pelanggaran signifikan. Label menu utama sudah ditampilkan secara terbuka pada bilah navigasi sehingga pengguna dapat mengenali kategori informasi yang tersedia.
- **Dampak ke Pengguna:**
  - Pengguna tetap dapat melihat opsi kategori informasi utama secara langsung tanpa harus menghafal struktur menu.
- **Kaitan dengan Rekomendasi Desain:**
  - Memperkuat pengenalan visual dengan menambahkan ikon yang jelas pada setiap kartu layanan publik dan ringkasan transparansi anggaran di halaman beranda.

### Heuristic #7: Flexibility and Efficiency of Use
- **Skor Pelanggaran (0–4):** 2
- **Temuan:**
  - Belum tersedia pintasan akses cepat (*quick access*) untuk layanan prioritas yang paling sering dicari warga (seperti layanan pengaduan, perizinan, dan informasi kependudukan).
  - Pengguna baru maupun pengguna yang sudah terbiasa harus melalui alur navigasi panjang yang sama.
- **Screenshot Bukti:**
  ![Screenshot Heuristic 7](./Bukti-layanan-belum-tersedia-quick-access.jpeg)
- **Dampak ke Pengguna:**
  - Waktu yang dibutuhkan untuk menyelesaikan pencarian informasi menjadi lebih lama, terutama bagi pengguna perangkat mobile.
- **Kaitan dengan Rekomendasi Desain:**
  - Menghadirkan bagian *Akses Cepat Layanan Publik* tepat di bawah bagian utama (*hero section*) agar layanan populer dapat diakses dalam satu klik.

### Heuristic #8: Aesthetic and Minimalist Design
- **Skor Pelanggaran (0–4):** 4
- **Temuan:**
  - Halaman utama terlalu padat oleh tumpukan banner pengumuman, widget instansi, poster kegiatan, dan daftar tautan yang bersaing menarik perhatian secara bersamaan.
  - Kurangnya ruang kosong (*whitespace*) membuat hierarki visual antar-informasi utama dan informasi pendukung menjadi kabur.
- **Screenshot Bukti:**
  ![Screenshot Heuristic 8](./screenshot-desktop-asli.jpeg)
- **Dampak ke Pengguna:**
  - Pengguna mengalami kelelahan visual (*information overload*) dan kesulitan memindai (*scanning*) informasi paling penting saat pertama kali membuka situs.
- **Kaitan dengan Rekomendasi Desain:**
  - Menyederhanakan tata letak menggunakan pendekatan *minimalist clean layout*, memperluas *whitespace*, membatasi jumlah warna dominan, dan menyusun hierarki bagian secara berurutan (Hero → Layanan → Berita → Transparansi TPAD → Footer).

### Heuristic #9: Help Users Recognize, Diagnose, and Recover from Errors
- **Skor Pelanggaran (0–4):** 0
- **Temuan:**
  - Tidak ditemukan pelanggaran signifikan pada halaman utama yang diamati.
- **Dampak ke Pengguna:**
  - Tidak ada alur interaksi yang memicu pesan kesalahan fatal secara langsung di halaman beranda.
- **Kaitan dengan Rekomendasi Desain:**
  - Tetap menyediakan pesan umpan balik yang informatif beserta tombol pintas kembali ke beranda apabila hasil filter/pencarian tidak ditemukan.

### Heuristic #10: Help and Documentation
- **Skor Pelanggaran (0–4):** 2
- **Temuan:**
  - Informasi pusat bantuan, alamat kantor pemerintahan, jam operasional layanan, serta kanal pengaduan resmi belum terpusat secara jelas dan mudah dipindai di bagian bawah halaman.
  - Tidak ditemukan bagian FAQ (Pertanyaan Umum) ringkas untuk panduan akses layanan digital daerah.
- **Screenshot Bukti:**
  ![Screenshot Heuristic 10](./bukti-footer.jpeg)
- **Dampak ke Pengguna:**
  - Masyarakat yang mengalami kendala kesulitan menemukan kontak resmi atau panduan awal untuk mengurus layanan secara daring.
- **Kaitan dengan Rekomendasi Desain:**
  - Merancang bagian *Footer* yang terstruktur memuat alamat lengkap Pemerintah Kabupaten Brebes, kontak resmi, tautan kanal pengaduan (LAPOR!), dan navigasi bantuan layanan.

---

## Ringkasan Heuristic Evaluation

| # | Heuristik | Skor | Jumlah Temuan |
|---|---|---|---|
| 1 | Visibility of System Status | 2 | 2 |
| 2 | Match Between System and Real World | 3 | 2 |
| 3 | User Control and Freedom | 0 | 0 |
| 4 | Consistency and Standards | 3 | 2 |
| 5 | Error Prevention | 1 | 2 |
| 6 | Recognition Rather Than Recall | 0 | 0 |
| 7 | Flexibility and Efficiency of Use | 2 | 2 |
| 8 | Aesthetic and Minimalist Design | 4 | 2 |
| 9 | Help Users Recognize, Diagnose, and Recover from Errors | 0 | 0 |
| 10 | Help and Documentation

