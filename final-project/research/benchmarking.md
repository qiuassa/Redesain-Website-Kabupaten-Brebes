# Benchmarking

**Tanggal Pengamatan:** 28 November 2026  
Pengamatan dilakukan pada halaman beranda masing-masing website, kemudian disandingkan dengan hasil audit halaman target (**Portal Resmi Pemerintah Kabupaten Brebes — `brebeskab.go.id`**) serta rencana desain ulang kelompok kami.

---

## Website yang Dibandingkan

### Website A: Pemerintah Kota Surabaya
- **URL:** https://surabaya.go.id
- **Halaman sejenis:** Beranda portal resmi pemerintah kota, berisi profil singkat kota, statistik wilayah, peta interaktif demografi, berita terbaru, agenda kota, dan daftar pelayanan pemerintah.
- **Kelebihan:**
  - Toolbar aksesibilitas lengkap di bagian atas: perbesar/perkecil teks, grayscale, kontras negatif, garis bawah tautan, dan *text-to-speech*.
  - Bagian "Pelayanan Pemerintah Kota Surabaya" merangkum layanan utama (E-Health, LPSE, JDIH, PPID, Satu Data, Pengaduan Masyarakat, Ketenagakerjaan, dll.) sebagai tautan ikon yang mudah dipindai.
  - Statistik kota (penduduk, luas wilayah, jumlah kecamatan dan kelurahan) dan peta interaktif demografi per kecamatan membuat halaman informatif dan berbasis data.
  - Berita terbaru diperbarui sangat aktif (item berumur hitungan jam) dengan penanda waktu relatif ("9 jam yang lalu").
  - Identitas visual kuat lewat motif batik dan tagline kota.
- **Kekurangan:**
  - Bagian agenda kota didominasi pengumuman seleksi direksi BUMD yang berulang, sehingga kurang bermanfaat bagi warga umum.
  - Layanan tersebar di banyak subdomain terpisah tanpa pengelompokan kategori (misalnya kesehatan, kependudukan, perizinan).
  - Ada inkonsistensi data pada statistik, misalnya luas wilayah tampil 333 km² dan di bagian lain "327 hingga 336 km²", serta label tren seperti "+1 langkah" yang tidak jelas maknanya.
  - Tag viewport menonaktifkan zoom pengguna (`user-scalable=no`), yang bertentangan dengan prinsip aksesibilitas.
  - Pencarian situs dan pilihan bahasa tidak terlihat di beranda.
- **Screenshot:**
  ![Website A — Pemerintah Kota Surabaya](./benchmark-surabaya.jpeg)

---

### Website B: Pemerintah Provinsi Bali
- **URL:** https://www.baliprov.go.id/web
- **Halaman sejenis:** Beranda "Portal Layanan Publik di Bali", berisi kolom pencarian, katalog layanan publik, berita terkini, kalender acara, kontak darurat, dashboard publik, dan tautan ke kabupaten/kota.
- **Kelebihan:**
  - Hero yang jelas menyatakan tujuan situs ("Portal Layanan Publik di Bali") dengan kolom pencarian di bagian paling atas.
  - Katalog layanan publik lengkap berbentuk kartu dengan deskripsi singkat (antrean fasilitas kesehatan, pajak kendaraan, pembayaran terpadu SIPAY, pengaduan, informasi publik, dll.) dan tombol "Lihat Semua".
  - Panel aksesibilitas luas: ukuran teks, kontras tinggi, grayscale, sorot tautan, nonaktifkan animasi, fokus keyboard, dan bacakan halaman.
  - Akses cepat ke bantuan: tombol Emergency (112), kontak darurat, Bali Media Center, hotline, WBS, dan integrasi LAPOR.
  - Kalender acara interaktif dengan filter kategori, serta tautan ke seluruh kabupaten/kota dan perangkat daerah.
  - Persetujuan cookie dan halaman kebijakan privasi tersedia.
- **Kekurangan:**
  - Mega-menu sangat padat, dengan banyak dokumen per tahun (RKA, laporan keuangan, perda) sehingga sulit dipindai.
  - Katalog layanan berupa daftar panjang (sekitar 30 kartu) dengan campuran layanan warga, layanan internal pegawai, dan portal promosi, tanpa kategori yang jelas.
  - Bagian "Dashboard Publik" menampilkan pesan "Statistik publik belum tersedia saat ini", sehingga fitur tampak kosong.
  - Kalender acara bercampur dengan agenda sekolah tertentu, yang kurang relevan bagi publik luas.
  - Halaman memuat video hero, yang berpotensi memberatkan pada koneksi lambat.
- **Screenshot:**
  ![Website B — Pemerintah Provinsi Bali](./benchmark-baliprov.jpeg)

---

## Perbandingan Fitur

*Keterangan: ✅ ada, ⚠️ sebagian, ❌ tidak terlihat di beranda.*

| Fitur | Website Target (`brebeskab.go.id`) | Website A (Surabaya) | Website B (Bali) | Desain Ulang Kami |
|---|---|---|---|---|
| **Katalog layanan publik di beranda** | ⚠️ Daftar tautan teks panjang berisi singkatan OPD tanpa kategori | ⚠️ Ada, tautan ikon tanpa kategori | ⚠️ Ada, kartu berdeskripsi namun terlalu panjang | ✅ (Rencana) Kartu layanan terkelompok per kebutuhan warga (6–8 layanan utama) |
| **Pencarian situs** | ⚠️ Ada kolom pencarian namun tanpa saran kata kunci/kategori | ❌ Tidak terlihat | ✅ Kolom pencarian di hero | ✅ (Rencana) Kolom pencarian terpadu di hero mencakup layanan, berita, dan dokumen |
| **Toolbar aksesibilitas** | ⚠️ Terbatas/kurang menonjol | ✅ Ukuran teks, kontras, text-to-speech | ✅ Lebih lengkap (nonaktifkan animasi, fokus keyboard) | ✅ (Rencana) Widget aksesibilitas (ukuran teks, kontras tinggi, sorot tautan) |
| **Berita terbaru** | ✅ Ada, namun hierarki visual kurang teratur | ✅ Sangat aktif | ✅ Berita pusat dan perangkat daerah | ✅ (Rencana) Grid kartu berita terstruktur dengan tanggal, kategori, dan modal baca cepat |
| **Agenda/kalender acara** | ⚠️ Bercampur dalam banner pengumuman padat | ⚠️ Daftar pengumuman, kurang relevan | ✅ Kalender dengan filter kategori | ✅ (Rencana) Bagian informasi/agenda terpisah yang terkurasi untuk publik |
| **Pengaduan/kanal bantuan** | ⚠️ Tautan tersebar dan belum terpusat di footer | ⚠️ Hanya satu tautan di daftar layanan | ✅ LAPOR, WBS, hotline, Bali Media Center | ✅ (Rencana) Akses cepat pengaduan (LAPOR!) dan pusat bantuan terpusat di footer |
| **Kontak darurat** | ❌ Tidak terlihat menonjol di beranda | ❌ Tidak terlihat | ✅ Tombol 112 dan nomor penting | ✅ (Rencana) Nomor layanan darurat dan kontak resmi Pemkab Brebes di footer |
| **Data/statistik publik** | ❌ Ringkasan anggaran/TPAD tersembunyi di sub-menu | ✅ Statistik dan peta interaktif demografi | ⚠️ Dashboard ada namun kosong | ✅ (Rencana) Ringkasan visual Transparansi Anggaran (TPAD) langsung di beranda |
| **Pilihan bahasa** | ❌ Tidak terlihat | ❌ Tidak terlihat | ❌ Tidak terlihat | ✅ (Rencana) Tombol pengalih bahasa (ID / EN) di bilah navigasi |
| **Zoom pengguna diizinkan (mobile)** | ✅ Diizinkan, namun tata letak elemen masih rapat | ❌ Dinonaktifkan | ✅ Diizinkan | ✅ (Rencana) Diizinkan dengan layout responsif bersih di semua ukuran layar |
| **Navigasi terstruktur** | ⚠️ Banyak sub-menu bersarang dengan istilah birokrasi | ⚠️ Sederhana, menu tidak terbaca dari konten halaman | ⚠️ Lengkap namun sangat padat | ✅ (Rencana) Navigasi ringkas, jelas, dan memiliki indikator menu aktif |

---

## Pelajaran dari Benchmarking

1. **Adopsi:** Kolom pencarian yang menonjol di hero (Bali) dipadukan dengan toolbar aksesibilitas yang lengkap (Surabaya dan Bali), serta tombol bantuan/darurat yang selalu mudah dijangkau. Statistik dan peta interaktif (Surabaya) juga layak diadopsi untuk menampilkan data transparansi anggaran daerah (TPAD) Kabupaten Brebes secara informatif di beranda.
2. **Hindari:** Katalog layanan yang datar dan terlalu panjang tanpa kategori, mega-menu yang memuat puluhan dokumen per tahun, widget yang tampil kosong ("belum tersedia"), agenda yang dipenuhi pengumuman internal, data yang tidak konsisten, penumpukan banner iklan/informasi (seperti pada `brebeskab.go.id` saat ini), dan pemblokiran zoom pada perangkat seluler.
3. **Diferensiasi:** Kelompokkan layanan berdasarkan kebutuhan warga (misalnya Kesehatan, Kependudukan, Perizinan, Pengaduan) dan tampilkan 6 sampai 8 layanan terpopuler lebih dulu dengan bahasa yang ramah masyarakat awam. Tambahkan pilihan bahasa (ID/EN), ringkasan Transparansi Pengelolaan Anggaran Daerah (TPAD) langsung di beranda, serta pencarian terpadu yang mencakup layanan, berita, dan dokumen.

---

## Screenshot Perbandingan

![Perbandingan visual antara website target dan website A/B](./perbandingan-visual.jpeg)