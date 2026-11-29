# Rasional Desain — Redesign Portal Resmi Pemerintah Kabupaten Brebes (`brebeskab.go.id`)

## Kaitan Temuan Riset → Keputusan Desain

| # | Temuan Riset | Keputusan Desain | Penjelasan |
|---|---|---|---|
| 1 | **Kepadatan Visual & Minimnya Whitespace** *(Heuristic #8 — Aesthetic and Minimalist Design, Skor 4)* | Menerapkan *minimalist clean layout* dengan jarak antar-bagian yang lega serta menyusun alur halaman secara berurutan (*Hero → Layanan Publik → Berita Terkini → Transparansi TPAD → Footer*). | Menghilangkan tumpukan banner dan widget yang bersaing secara bersamaan agar warga dapat memindai (*scanning*) informasi utama tanpa mengalami kelelahan visual. |
| 2 | **Istilah Birokrasi yang Sulit Dipahami Warga Awam** *(Heuristic #2 — Match Between System and Real World, Skor 3)* | Mengelompokkan layanan publik ke dalam kartu kategori berbasis kebutuhan sehari-hari warga dengan judul lugas, deskripsi singkat, dan ikon familier. | Menggantikan singkatan nama OPD/istilah teknis birokrasi dengan bahasa masyarakat umum agar warga langsung tahu menu yang harus dipilih. |
| 3 | **Inkonsistensi Komponen & Tampilan Mobile Padat** *(Heuristic #4 — Consistency and Standards, Skor 3)* | Menerapkan *Design System* baku mencakup palet warna hijau resmi daerah, skala tipografi konsisten, radius kartu seragam, dan *responsive grid* untuk desktop maupun mobile. | Menjaga keseragaman visual di setiap bagian halaman serta memastikan elemen tetap nyaman dibaca dan diklik pada layar ponsel. |
| 4 | **Belum Ada Pencarian Utama & Ringkasan Akses Cepat** *(Heuristic #7 & Benchmarking `surabaya.go.id` serta `baliprov.go.id`)* | Menambahkan bilah pencarian terpadu (*search bar*) pada area *Hero* yang dilengkapi 4 kartu visual ikonik daerah, tata letak *Bento Grid* statistik wilayah, serta tombol *toggle* mode terang/gelap. | Mengadopsi keunggulan *hero* pencarian Provinsi Bali dan penyajian data ringkas Kota Surabaya sehingga pengguna dapat langsung mencari informasi atau memindai data penting daerah tanpa berpindah-pindah halaman. |
| 5 | **Minimnya Indikator Status & Informasi Bantuan** *(Heuristic #1 & Heuristic #10)* | Menambahkan *active state* yang kontras pada navigasi, penanda tanggal terbit pada kartu berita, serta bagian *Footer* terstruktur berisi alamat, kontak resmi, dan kanal pengaduan (LAPOR!). | Membantu pengguna mengetahui posisi halaman yang sedang diakses sekaligus memusatkan kanal bantuan dan informasi resmi pemerintah daerah di bagian bawah halaman. |
| 6 | **Keterbukaan Data Publik** *(Benchmarking Statistik Kota Surabaya & Kebutuhan Diferensiasi)* | Menampilkan ringkasan visual **Transparansi Pengelolaan Anggaran Daerah (TPAD)** secara langsung di halaman beranda. | Memberikan nilai tambah (*diferensiasi*) berupa penyajian data anggaran daerah yang transparan dan mudah dipahami publik tanpa harus mencari ke sub-menu tersembunyi. |

---

## Prinsip Desain yang Diterapkan

1. **Aesthetic and Minimalist Design (*Heuristic #8*):** Menggunakan latar belakang putih bersih dan ruang kosong (*whitespace*) yang proporsional dengan maksimal 3–4 warna utama (hijau tua pemerintahan, hijau aksen, putih bersih, dan hijau pastel/abu-abu netral) untuk mencerminkan identitas daerah Kabupaten Brebes sekaligus menjaga fokus pengguna pada konten inti.
2. **Consistency and Standards (*Heuristic #4*):** Menyeragamkan komponen *Header*, *Footer*, gaya tombol, ukuran teks (*heading*, *body*, *caption*), dan sistem *grid* antara tampilan Desktop (`1440px`) dan Mobile (`375px`).
3. **Match Between System and Real World (*Heuristic #2*):** Menyajikan label navigasi, kartu layanan publik, dan ringkasan informasi menggunakan bahasa sehari-hari warga disertai ikon visual yang intuitif.
4. **Flexibility and Efficiency of Use (*Heuristic #7*):** Menyediakan jalur pintas melalui kolom pencarian di *Hero* dan kartu *Akses Cepat Layanan Publik* agar pengguna baru maupun pengguna lama dapat menyelesaikan kebutuhannya dengan cepat.