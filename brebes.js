/* ================= 1. SLIDER GALERI WISATA KABUPATEN BREBES ================= */
const wisataSlides = [
    {
        category: "WISATA DANAU BUATAN",
        tag: "Pesona Alam Brebes",
        title: "WADUK MALAHAYU – BANJARHARJO",
        image: "./assets/waduk malahayu.jpg"
    },
    {
        category: "WISATA ALAM & AGROWISATA",
        tag: "Pesona Alam Brebes",
        title: "KEBUN TEH KALIGUA – BREBES",
        image: "./assets/kebun-teh-kaligua-asli.jpg"
    },
    {
        category: "WISATA AIR TERJUN",
        tag: "Pesona Alam Brebes",
        title: "CURUG PUTRI – SIRAMPOG",
        image: "./assets/curug-putri-brebes.jpg"
    },
    {
        category: "WISATA KETINGGIAN",
        tag: "Panorama Perbukitan",
        title: "KALIBAYA / GUNUNG LIO – BREBES",
        image: "./assets/gunung lio brebes.jpg"
    },
    {
        category: "EKOWISATA PESISIR",
        tag: "Pesona Bahari Brebes",
        title: "HUTAN MANGROVE PANDANSARI – BREBES",
        image: "./assets/hutan mangrove.jpg"
    },
    {
        category: "WISATA SUSUR SUNGAI",
        tag: "Petualangan Alam",
        title: "RANTO CANYON – SALEM BREBES",
        image: "./assets/ranto canyon salem brebes.jpg"
    }
];

let currentWisataIndex = 0;
const showcaseImg = document.querySelector(".showcase-img");
const showcaseTitle = document.querySelector(".badge-bottom-center");
const showcaseCategory = document.querySelector(".badge-top-left");
const showcaseTag = document.querySelector(".badge-top-right");
const prevWisataBtn = document.querySelector(".slider-btn.prev");
const nextWisataBtn = document.querySelector(".slider-btn.next");

function updateWisataSlide(index, instant = false) {
    if (!wisataSlides.length || !showcaseImg) return;
    currentWisataIndex = (index + wisataSlides.length) % wisataSlides.length;
    const slide = wisataSlides[currentWisataIndex];

    const applySlide = () => {
        showcaseImg.src = slide.image;
        showcaseImg.alt = slide.title;
        if (showcaseTitle) showcaseTitle.textContent = slide.title;
        if (showcaseCategory) showcaseCategory.textContent = slide.category;
        if (showcaseTag) showcaseTag.textContent = slide.tag;
        showcaseImg.style.opacity = "1";
    };

    if (instant) {
        applySlide();
    } else {
        showcaseImg.style.opacity = "0.4";
        setTimeout(applySlide, 120);
    }
}

if (prevWisataBtn) {
    prevWisataBtn.addEventListener("click", () => updateWisataSlide(currentWisataIndex - 1));
}
if (nextWisataBtn) {
    nextWisataBtn.addEventListener("click", () => updateWisataSlide(currentWisataIndex + 1));
}

// Tampilkan slide pertama (Waduk Malahayu) saat halaman pertama kali dibuka
updateWisataSlide(0, true);

/* ================= 2. DATA & FITUR INFORMASI PUBLIK (BERITA) ================= */
const daftarBerita = [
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

/* ================= 3. NAVIGASI AKTIF (KLIK & SCROLL SPY) ================= */
const navItems = document.querySelectorAll(".nav-menu .nav-item");
let isClickScrolling = false;
let clickScrollTimer = null;

function setActiveNav(targetLink) {
    navItems.forEach((item) => item.classList.remove("active"));
    if (targetLink) targetLink.classList.add("active");
}

navItems.forEach((link) => {
    link.addEventListener("click", () => {
        setActiveNav(link);
        isClickScrolling = true;
        clearTimeout(clickScrollTimer);
        clickScrollTimer = setTimeout(() => {
            isClickScrolling = false;
        }, 800);
    });
});

const observedSections = Array.from(navItems)
    .map((link) => {
        const targetId = link.getAttribute("href");
        const section = targetId && targetId.startsWith("#") ? document.querySelector(targetId) : null;
        return section ? { link, section } : null;
    })
    .filter(Boolean);

window.addEventListener("scroll", () => {
    if (isClickScrolling) return;
    const scrollPos = window.scrollY + 150;
    for (let i = observedSections.length - 1; i >= 0; i--) {
        const { link, section } = observedSections[i];
        if (scrollPos >= section.offsetTop) {
            setActiveNav(link);
            break;
        }
    }
}, { passive: true });

/* ================= 4. TRANSPARANSI TPAD (2 HALAMAN: 5 + 5 FILE ASLI) ================= */
const daftarDokumenTPAD = [
    {
        nama: "RPJMD KAB. BREBES TAHUN 2025–2029",
        ukuran: "PDF (6.85 MB)",
        tahun: "2025",
        tglUpload: "16/10/2026",
        keterangan: "Rencana Pembangunan Jangka Menengah Daerah Kabupaten Brebes Tahun 2025–2029.",
        fileUrl: "./dokumen/RPJMDKABBREBES25_29.pdf"
    },
    {
        nama: "Daftar Rencana Umum Pengadaan Barang Jasa 2025",
        ukuran: "PDF (220 KB)",
        tahun: "2025",
        tglUpload: "16/10/2026",
        keterangan: "IPKD 2025 — Rencana paket pengadaan barang dan jasa Pemerintah Kabupaten Brebes.",
        fileUrl: "./dokumen/Daftar_Rencana_Umum_Pengadaan_BarangJasa2025.pdf"
    },
    {
        nama: "DAFTAR TINDAK LANJUT DUKUNGAN PEMDA ATAS KEBIJAKAN PRIORITAS NASIONAL",
        ukuran: "PDF (674 KB)",
        tahun: "2025",
        tglUpload: "16/10/2026",
        keterangan: "Daftar tindak lanjut dukungan pemerintah daerah atas kebijakan prioritas nasional.",
        fileUrl: "./dokumen/DAFTAR_TINDAK_LANJUT_DUKUNGAN_PEMDA_ATAS_KEBIJAKAN_PRIORITAS_NASIONAL.pdf"
    },
    {
        nama: "RKPD KABUPATEN BREBES TAHUN 2025",
        ukuran: "PDF (39.8 MB)",
        tahun: "2025",
        tglUpload: "16/10/2026",
        keterangan: "Dokumen Rencana Kerja Pemerintah Daerah Kabupaten Brebes Tahun 2025.",
        fileUrl: "./dokumen/RKPD2025.pdf"
    },
    {
        nama: "Laporan Evaluasi KUA PPAS Kab. Brebes 2025",
        ukuran: "PDF (7.07 KB)",
        tahun: "2025",
        tglUpload: "24/09/2026",
        keterangan: "Laporan evaluasi Kebijakan Umum Anggaran & Prioritas Plafon Anggaran Sementara 2025.",
        fileUrl: "./dokumen/Laporan_Evaluasi_KUA_PPAS_kab_Brebes2025.pdf"
    },
    {
        nama: "Laporan Evaluasi KUA PPAS Kab. Brebes 2026",
        ukuran: "PDF (12.4 KB)",
        tahun: "2026",
        tglUpload: "24/09/2026",
        keterangan: "Laporan evaluasi Kebijakan Umum Anggaran & Prioritas Plafon Anggaran Sementara 2026.",
        fileUrl: "./dokumen/Laporan_Evaluasi_KUA_PPAS_kab_Brebes2026.pdf"
    },
    {
        nama: "KUA 2025",
        ukuran: "PDF (1.14 MB)",
        tahun: "2025",
        tglUpload: "24/09/2026",
        keterangan: "2025 Penetapan — Kebijakan Umum Anggaran Kabupaten Brebes Tahun Anggaran 2025.",
        fileUrl: "./dokumen/KUA_TA_2025.pdf"
    },
    {
        nama: "PPAS 2025",
        ukuran: "PDF (8.24 MB)",
        tahun: "2025",
        tglUpload: "24/09/2026",
        keterangan: "2025 Penetapan — Prioritas dan Plafon Anggaran Sementara Tahun Anggaran 2025.",
        fileUrl: "./dokumen/PPAS_TA_2025.pdf"
    },
    {
        nama: "Laporan Belanja-Belanja Wajib yang Didanai dari Penerimaan Pajak Daerah TA 2025",
        ukuran: "PDF (3.29 MB)",
        tahun: "2025",
        tglUpload: "24/09/2026",
        keterangan: "Laporan alokasi belanja wajib bersumber dari penerimaan pajak daerah tahun anggaran 2025.",
        fileUrl: "./dokumen/Laporan_belanja_belanja_wajib_yang_didanai_dari_penerimaan_pajak_daerah_Ta_2025.pdf"
    },
    {
        nama: "SE Penyusunan RKA SKPD 2027",
        ukuran: "PDF (3.76 MB)",
        tahun: "2027",
        tglUpload: "17/09/2026",
        keterangan: "Surat Edaran pedoman penyusunan Rencana Kerja dan Anggaran (RKA) SKPD Tahun 2027.",
        fileUrl: "./dokumen/SE_Penyusunan_RKA_SKPD_2027.pdf"
    }
];

let tpadCurrentPage = 1;
const tpadPerPage = 5;
let tpadKeyword = "";

const tpadTableBody = document.getElementById("tpad-table-body");
const tpadSearchInput = document.getElementById("tpad-search-input");
const tpadEntriesInfo = document.getElementById("tpad-entries-info");
const tpadPageButtons = document.querySelectorAll(".page-btn[data-tpad-page]");
const tpadPrevBtn = document.getElementById("tpad-prev-btn");
const tpadNextBtn = document.getElementById("tpad-next-btn");

function renderTabelTPAD() {
    if (!tpadTableBody) return;

    const filteredDocs = daftarDokumenTPAD.filter((doc) => {
        const q = tpadKeyword.toLowerCase();
        return (
            doc.nama.toLowerCase().includes(q) ||
            doc.keterangan.toLowerCase().includes(q) ||
            doc.tahun.includes(q) ||
            doc.tglUpload.includes(q)
        );
    });

    const totalItems = filteredDocs.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / tpadPerPage));
    if (tpadCurrentPage > totalPages) tpadCurrentPage = totalPages;

    const startIdx = (tpadCurrentPage - 1) * tpadPerPage;
    const pageItems = filteredDocs.slice(startIdx, startIdx + tpadPerPage);

    if (pageItems.length === 0) {
        tpadTableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center; padding:24px; color:var(--color-text-muted);">
                    Dokumen dengan kata kunci "<strong>${tpadKeyword}</strong>" tidak ditemukan.
                </td>
            </tr>
        `;
    } else {
        tpadTableBody.innerHTML = pageItems.map((doc, idx) => `
            <tr>
                <td class="col-no">${startIdx + idx + 1}</td>
                <td>
                    <div class="doc-file-cell">
                        <span class="pdf-badge-icon">PDF</span>
                        <div>
                            <span class="doc-title-text">${doc.nama}</span>
                            <span class="doc-size-text">${doc.ukuran}</span>
                        </div>
                    </div>
                </td>
                <td class="col-year"><span class="year-pill">${doc.tahun}</span></td>
                <td class="col-date">${doc.tglUpload}</td>
                <td class="doc-desc-cell">${doc.keterangan}</td>
                <td class="col-action">
                    <a href="${doc.fileUrl}" download target="_blank" rel="noopener noreferrer" class="btn-download-pdf" style="text-decoration:none; display:inline-flex; align-items:center; gap:5px;">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="7 10 12 15 17 10"/>
                            <line x1="12" y1="15" x2="12" y2="3"/>
                        </svg>
                        Download
                    </a>
                </td>
            </tr>
        `).join("");
    }

    const fromNum = totalItems === 0 ? 0 : startIdx + 1;
    const toNum = Math.min(startIdx + tpadPerPage, totalItems);
    if (tpadEntriesInfo) {
        tpadEntriesInfo.innerHTML = `Showing <strong>${fromNum}</strong> to <strong>${toNum}</strong> of <strong>${totalItems}</strong> entries`;
    }

    tpadPageButtons.forEach((btn) => {
        const pageNum = Number(btn.dataset.tpadPage);
        btn.classList.toggle("active", pageNum === tpadCurrentPage);
        btn.style.display = pageNum <= totalPages ? "inline-block" : "none";
    });

    if (tpadPrevBtn) tpadPrevBtn.disabled = tpadCurrentPage === 1;
    if (tpadNextBtn) tpadNextBtn.disabled = tpadCurrentPage >= totalPages;
}

if (tpadSearchInput) {
    tpadSearchInput.addEventListener("input", (e) => {
        tpadKeyword = e.target.value.trim();
        tpadCurrentPage = 1;
        renderTabelTPAD();
    });
}

tpadPageButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        tpadCurrentPage = Number(btn.dataset.tpadPage);
        renderTabelTPAD();
    });
});

if (tpadPrevBtn) {
    tpadPrevBtn.addEventListener("click", () => {
        if (tpadCurrentPage > 1) {
            tpadCurrentPage--;
            renderTabelTPAD();
        }
    });
}

if (tpadNextBtn) {
    tpadNextBtn.addEventListener("click", () => {
        const maxPage = Math.ceil(daftarDokumenTPAD.length / tpadPerPage);
        if (tpadCurrentPage < maxPage) {
            tpadCurrentPage++;
            renderTabelTPAD();
        }
    });
}

renderTabelTPAD();

/* ================= 5. PENCARIAN LOKAL DI HALAMAN BERANDA ================= */
const heroSearchForm = document.getElementById("hero-search-form");
const heroSearchInput = document.getElementById("hero-search-input");
const heroSearchResults = document.getElementById("hero-search-results");

const indeksStatisBrebes = [
    {
        kategori: "PROFIL WILAYAH",
        judul: "Kabupaten Brebes – Jawa Tengah (Profil & Potensi Daerah)",
        deskripsi: "Penghasil bawang merah terbesar & telur asin khas jalur pantura barat.",
        target: "#tentang-brebes"
    },
    {
        kategori: "DATA STATISTIK",
        judul: "Total Penduduk Kabupaten Brebes (2.01 Juta Jiwa)",
        deskripsi: "Data kependudukan resmi BPS Tahun 2024.",
        target: "#tentang-brebes"
    },
    {
        kategori: "DATA STATISTIK",
        judul: "Luas Wilayah & Administrasi (1.756 KM², 17 Kecamatan, 297 Desa/Kelurahan)",
        deskripsi: "Terdiri dari 292 desa dan 5 kelurahan di Kabupaten Brebes.",
        target: "#tentang-brebes"
    },
    {
        kategori: "TRANSPARANSI",
        judul: "Transparansi Pengelolaan Anggaran Daerah (TPAD)",
        deskripsi: "Buka halaman dokumen RPJMD, RKPD, KUA-PPAS, dan laporan keuangan BPKAD.",
        target: "./transparansi.html"
    }
];

function jalankanPencarianBeranda(kataKunci) {
    if (!heroSearchResults) return;
    const q = kataKunci.trim().toLowerCase();

    if (!q) {
        heroSearchResults.hidden = true;
        heroSearchResults.innerHTML = "";
        return;
    }

    const hasil = [];

    indeksStatisBrebes.forEach((item) => {
        if (
            item.judul.toLowerCase().includes(q) ||
            item.deskripsi.toLowerCase().includes(q) ||
            item.kategori.toLowerCase().includes(q)
        ) {
            hasil.push(item);
        }
    });

    wisataSlides.forEach((wisata, idx) => {
        if (
            wisata.title.toLowerCase().includes(q) ||
            wisata.category.toLowerCase().includes(q) ||
            wisata.tag.toLowerCase().includes(q)
        ) {
            hasil.push({
                kategori: "DESTINASI WISATA",
                judul: wisata.title,
                deskripsi: `${wisata.category} — ${wisata.tag}`,
                target: "#tentang-brebes",
                wisataIndex: idx
            });
        }
    });

    daftarDokumenTPAD.forEach((doc) => {
        if (
            doc.nama.toLowerCase().includes(q) ||
            doc.keterangan.toLowerCase().includes(q) ||
            doc.tahun.includes(q)
        ) {
            hasil.push({
                kategori: `DOKUMEN TPAD (${doc.tahun})`,
                judul: doc.nama,
                deskripsi: doc.keterangan,
                target: "./transparansi.html"
            });
        }
    });

    if (hasil.length === 0) {
        heroSearchResults.innerHTML = `
            <div class="search-empty-msg">
                Tidak ada hasil untuk "<strong>${kataKunci}</strong>" di portal ini.
            </div>
        `;
    } else {
        heroSearchResults.innerHTML = hasil.slice(0, 8).map((item, i) => `
            <a href="${item.target}" class="search-result-item" data-result-idx="${i}">
                <div>
                    <span class="search-result-badge">${item.kategori}</span>
                    <span class="search-result-title">${item.judul}</span>
                    <span class="search-result-desc">${item.deskripsi}</span>
                </div>
                <span class="search-result-arrow">&rarr;</span>
            </a>
        `).join("");

        heroSearchResults.querySelectorAll(".search-result-item").forEach((el, i) => {
            el.addEventListener("click", () => {
                const chosen = hasil[i];
                heroSearchResults.hidden = true;

                if (typeof chosen.wisataIndex === "number") {
                    updateWisataSlide(chosen.wisataIndex);
                }
                if (typeof chosen.newsIndex === "number") {
                    currentNewsPage = Math.floor(chosen.newsIndex / newsPerPage) + 1;
                    renderBerita();
                }
            });
        });
    }

    heroSearchResults.hidden = false;
}

if (heroSearchForm && heroSearchInput) {
    heroSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        jalankanPencarianBeranda(heroSearchInput.value);
    });

    heroSearchInput.addEventListener("input", (e) => {
        jalankanPencarianBeranda(e.target.value);
    });

    document.addEventListener("click", (e) => {
        if (!e.target.closest(".hero-search-wrapper") && heroSearchResults) {
            heroSearchResults.hidden = true;
        }
    });
}
// Mengambil semua tombol kategori
const filterButtons = document.querySelectorAll(".filter-menu button");

// Mengambil semua kartu
const cards = document.querySelectorAll(".card");

// Fungsi filter kategori
filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Menghapus status aktif dari semua tombol
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Memberikan status aktif pada tombol yang diklik
        this.classList.add("active");

        // Mengambil kategori yang dipilih
        const selectedCategory = this.dataset.filter;

        // Memeriksa setiap kartu
        cards.forEach(card => {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "semua" ||
                cardCategory === selectedCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});

<<<<<<< HEAD
(function () {
    const form = document.getElementById("portalSearchForm");
    const input = document.getElementById("portalSearchInput");
    if (!form || !input) return;

    const searchableItems = [
        ...document.querySelectorAll(
            "#layanan-publik .layanan-card, #berita .featured-main, #berita .news-card, #tentang-brebes .bento-card"
        )
    ];

    function clearHighlights() {
        searchableItems.forEach((el) => {
            el.classList.remove("search-match", "search-dimmed");
        });
    }

    function runInternalSearch(rawQuery) {
        const query = rawQuery.trim().toLowerCase();
        clearHighlights();

        if (!query) return;

        if (query.includes("transparansi") || query.includes("anggaran") || query.includes("apbd")) {
            window.location.href = "./transparansi.html";
            return;
        }

        let firstMatch = null;

        searchableItems.forEach((el) => {
            const text = el.innerText.toLowerCase();
            if (text.includes(query)) {
                el.classList.add("search-match");
                if (!firstMatch) firstMatch = el;
            } else {
                el.classList.add("search-dimmed");
            }
        });

        if (firstMatch) {
            firstMatch.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        runInternalSearch(input.value);
    });

    input.addEventListener("input", function () {
        if (!input.value.trim()) {
            clearHighlights();
        }
    });
})();
=======
// Klik kartu yang halaman tujuannya belum dibuat
cards.forEach(card => {
    card.addEventListener("click", function (event) {

        event.preventDefault();

        const cardTitle = this.querySelector("h3").textContent;

        alert("Halaman " + cardTitle + " sedang dikembangkan.");

    });
});
>>>>>>> origin/main
