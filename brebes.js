/* ================= SLIDER SHOWCASE WISATA ================= */
const wisataData = [
    {
        src: "./assets/kebun-teh-kaligua-asli.jpg",
        alt: "Hamparan perkebunan teh Kaligua di Brebes",
        kategori: "WISATA ALAM & AGROWISATA",
        subLabel: "Pesona Alam Brebes",
        judul: "KEBUN TEH KALIGUA – BREBES"
    },
    {
        src: "./assets/curug-putri-brebes.jpg",
        alt: "Curug Putri, air terjun di kawasan Brebes",
        kategori: "WISATA AIR TERJUN",
        subLabel: "Pesona Alam Brebes",
        judul: "CURUG PUTRI – BREBES"
    },
    {
        src: "./assets/tugu-bawang-brebes.jpg",
        alt: "Tugu Bawang Brebes",
        kategori: "LANDMARK & IKON DAERAH",
        subLabel: "Ikon Kota Brebes",
        judul: "TUGU BAWANG – BREBES"
    },
    {
        src: "./assets/gedung-kpt-brebes.jpg",
        alt: "Gedung Kantor Pemerintahan Terpadu Kabupaten Brebes",
        kategori: "PUSAT PEMERINTAHAN",
        subLabel: "Infrastruktur Daerah",
        judul: "GEDUNG KPT – BREBES"
    }
];

let currentIndex = 0;

const showcaseImg = document.querySelector(".showcase-img");
const badgeKategori = document.querySelector(".badge-top-left");
const badgeSubLabel = document.querySelector(".badge-top-right");
const badgeJudul = document.querySelector(".badge-bottom-center");
const btnPrev = document.querySelector(".slider-btn.prev");
const btnNext = document.querySelector(".slider-btn.next");

function updateShowcase(index) {
    if (!showcaseImg) return;
    const item = wisataData[index];
    showcaseImg.style.opacity = "0.4";

    setTimeout(() => {
        showcaseImg.src = item.src;
        showcaseImg.alt = item.alt;
        if (badgeKategori) badgeKategori.textContent = item.kategori;
        if (badgeSubLabel) badgeSubLabel.textContent = item.subLabel;
        if (badgeJudul) badgeJudul.textContent = item.judul;
        showcaseImg.style.opacity = "1";
    }, 150);
}

if (btnPrev && btnNext) {
    btnPrev.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + wisataData.length) % wisataData.length;
        updateShowcase(currentIndex);
    });

    btnNext.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % wisataData.length;
        updateShowcase(currentIndex);
    });
}

/* ================= DATA & FITUR INFORMASI PUBLIK (BERITA) ================= */
const daftarBerita = [
    // Halaman 1 (Format PNG sesuai folder assets/laman berita)
    {
        judul: "Panen Raya Jagung di Wlahar, Petani Didorong Tingkatkan Produktivitas dan Pendapatan",
        tanggal: "29 Oktober 2026",
        gambar: "./assets/laman%20berita/panenraya.png",
        ringkasan: "Pemerintah Kabupaten Brebes bersama kelompok tani Desa Wlahar melaksanakan panen raya jagung sebagai wujud penguatan ketahanan pangan daerah serta peningkatan kesejahteraan petani lokal."
    },
    {
        judul: "Digitalisasi Pembayaran Daerah Brebes Diperluas, Warga Didorong Nikmati Layanan yang Lebih Mudah dan Transparan",
        tanggal: "29 Oktober 2026",
        gambar: "./assets/laman%20berita/digitalisasi.png",
        ringkasan: "Pemkab Brebes terus memperluas ekosistem transaksi non-tunai melalui kanal pembayaran digital untuk mempermudah masyarakat dalam mengakses layanan pajak dan retribusi daerah secara transparan."
    },
    {
        judul: "Libatkan Komunitas Kreatif, Dinkominfotik Brebes Perluas Edukasi Pencegahan Rokok Ilegal",
        tanggal: "29 Oktober 2026",
        gambar: "./assets/laman%20berita/komunitaskreatif.png",
        ringkasan: "Dinas Komunikasi Informatika dan Statistik Kabupaten Brebes menggandeng komunitas seni dan kreatif lokal untuk mengedukasi masyarakat mengenai ciri-ciri serta dampak peredaran rokok ilegal."
    },
    {
        judul: "Becak Listrik Bawa Harapan Baru bagi Sugiman, Pengayuh Becak Berusia 70 Tahun di Brebes",
        tanggal: "26 Oktober 2026",
        gambar: "./assets/laman%20berita/becaklistrik.png",
        ringkasan: "Bantuan becak listrik ramah lingkungan meringankan beban kerja para pengayuh becak lanjut usia di Kabupaten Brebes agar tetap produktif mencari nafkah dengan tenaga yang lebih efisien."
    },
    {
        judul: "Hari Sumpah Pemuda di Brebes, Pengabdian Linmas hingga Ketahanan Pangan Diperkuat",
        tanggal: "29 Oktober 2026",
        gambar: "./assets/laman%20berita/sumpahpemuda.png",
        ringkasan: "Peringatan Hari Sumpah Pemuda tingkat Kabupaten Brebes berlangsung khidmat dengan melibatkan peran aktif generasi muda, satuan perlindungan masyarakat, dan penggerak ketahanan pangan."
    },
    {
        judul: "Pemkab Brebes Perkuat Pembangunan Responsif Gender, Pastikan Manfaatnya Dirasakan Masyarakat",
        tanggal: "23 Oktober 2026",
        gambar: "./assets/laman%20berita/pemkabbrebes.png",
        ringkasan: "Pemerintah Kabupaten Brebes menggelar rapat koordinasi pengarusutamaan gender guna memastikan seluruh program pembangunan daerah bersifat inklusif dan berkeadilan bagi seluruh lapisan warga."
    },
    // Halaman 2 (Data tambahan agar tombol pagination 2 & 3 berfungsi)
    {
        judul: "Percepatan Infrastruktur Jalan Penghubung Wilayah Selatan Kabupaten Brebes",
        tanggal: "20 Oktober 2026",
        gambar: "./assets/gedung-kpt-brebes.jpg",
        ringkasan: "Dinas Pekerjaan Umum mempercepat perbaikan ruas jalan penghubung antar-kecamatan di Brebes bagian selatan guna memperlancar distribusi hasil pertanian dan mobilitas warga."
    },
    {
        judul: "Promosi Agrowisata Kebun Teh Kaligua Menarik Minat Wisatawan Mancanegara",
        tanggal: "18 Oktober 2026",
        gambar: "./assets/kebun-teh-kaligua-asli.jpg",
        ringkasan: "Kawasan dataran tinggi Kaligua Paguyangan terus berbenah menambah fasilitas wisata edukasi teh dan jalur tracking alam untuk menyambut lonjakan wisatawan akhir tahun."
    }
];

let currentNewsPage = 1;
const newsPerPage = 6;

const beritaGrid = document.getElementById("berita-grid");
const newsPageButtons = document.querySelectorAll(".news-page-btn[data-news-page]");
const newsPrevBtn = document.getElementById("news-prev-btn");
const newsNextBtn = document.getElementById("news-next-btn");

const newsModal = document.getElementById("news-modal");
const newsModalClose = document.getElementById("news-modal-close");
const modalNewsImg = document.getElementById("modal-news-img");
const modalNewsDate = document.getElementById("modal-news-date");
const modalNewsTitle = document.getElementById("modal-news-title");
const modalNewsContent = document.getElementById("modal-news-content");

function renderBerita() {
    if (!beritaGrid) return;

    const totalNewsPages = Math.max(1, Math.ceil(daftarBerita.length / newsPerPage));
    if (currentNewsPage > totalNewsPages) currentNewsPage = totalNewsPages;

    const start = (currentNewsPage - 1) * newsPerPage;
    const currentItems = daftarBerita.slice(start, start + newsPerPage);

    beritaGrid.innerHTML = currentItems.map((item, idx) => `
        <article class="news-card" data-news-index="${start + idx}">
            <div class="news-thumb-box">
                <img src="${item.gambar}" alt="${item.judul}" loading="lazy">
            </div>
            <div class="news-content">
                <h3 class="news-title">${item.judul}</h3>
                <span class="news-date">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                        <line x1="16" y1="2" x2="16" y2="6"/>
                        <line x1="8" y1="2" x2="8" y2="6"/>
                        <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    ${item.tanggal}
                </span>
            </div>
            <button type="button" class="news-arrow-btn" aria-label="Baca selengkapnya">&rarr;</button>
        </article>
    `).join("");

    newsPageButtons.forEach((btn) => {
        const pageNum = Number(btn.dataset.newsPage);
        btn.classList.toggle("active", pageNum === currentNewsPage);
    });

    if (newsPrevBtn) newsPrevBtn.disabled = currentNewsPage === 1;
    if (newsNextBtn) newsNextBtn.disabled = currentNewsPage >= 3;
}

newsPageButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const targetPage = Number(btn.dataset.newsPage);
        currentNewsPage = targetPage > Math.ceil(daftarBerita.length / newsPerPage) ? 1 : targetPage;
        newsPageButtons.forEach((b) => b.classList.toggle("active", Number(b.dataset.newsPage) === targetPage));
        renderBerita();
    });
});

if (newsPrevBtn) {
    newsPrevBtn.addEventListener("click", () => {
        if (currentNewsPage > 1) {
            currentNewsPage--;
            renderBerita();
        }
    });
}

if (newsNextBtn) {
    newsNextBtn.addEventListener("click", () => {
        const maxPage = Math.ceil(daftarBerita.length / newsPerPage);
        if (currentNewsPage < maxPage) {
            currentNewsPage++;
            renderBerita();
        }
    });
}

if (beritaGrid && newsModal) {
    beritaGrid.addEventListener("click", (e) => {
        const card = e.target.closest(".news-card");
        if (!card) return;
        const item = daftarBerita[Number(card.dataset.newsIndex)];
        if (!item) return;

        modalNewsImg.src = item.gambar;
        modalNewsImg.alt = item.judul;
        modalNewsDate.textContent = item.tanggal;
        modalNewsTitle.textContent = item.judul;
        modalNewsContent.textContent = item.ringkasan;
        newsModal.hidden = false;
    });

    newsModalClose.addEventListener("click", () => {
        newsModal.hidden = true;
    });

    newsModal.addEventListener("click", (e) => {
        if (e.target === newsModal) {
            newsModal.hidden = true;
        }
    });
}

renderBerita();