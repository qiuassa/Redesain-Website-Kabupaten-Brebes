/* ================= PENCARIAN PORTAL & NAVIGASI ================= */
(function initPortalSearchAndNav() {
    const input = document.getElementById("portalSearchInput");
    const btn = document.getElementById("btnPortalCari");
    const dropdown = document.getElementById("portalSearchDropdown");

    if (input && btn && dropdown) {
        const quickLinks = [
            { title: "Transparansi Anggaran & APBD", category: "Halaman", url: "./transparansi.html" },
            { title: "Direktori Website Instansi", category: "Layanan Publik", selector: "#layanan-publik" },
            { title: "Sistem Informasi Desa", category: "Layanan Publik", selector: "#layanan-publik" },
            { title: "Layanan Publik & Aspirasi", category: "Layanan Publik", selector: "#layanan-publik" },
            { title: "Pariwisata Brebes", category: "Layanan Publik", selector: "#layanan-publik" },
            { title: "Profil Wilayah & Peta Wisata Brebes", category: "Mengenal Brebes", selector: "#tentang-brebes" },
            { title: "Data Penduduk, Luas Wilayah & Kecamatan", category: "Statistik Daerah", selector: "#tentang-brebes" },
            { title: "Berita & Informasi Publik Terkini", category: "Informasi Publik", selector: "#berita" }
        ];

        const targetCardsSelector = "#layanan-publik a, #layanan-publik .layanan-card, #berita article, #berita .news-card, #berita .featured-main, #tentang-brebes .bento-card";

        function resetHighlight() {
            document.querySelectorAll(targetCardsSelector).forEach((el) => {
                el.classList.remove("search-match", "search-dimmed");
            });
        }

        function jalankanPencarian(langsungLompat = false) {
            const q = input.value.trim().toLowerCase();
            resetHighlight();

            if (!q) {
                dropdown.hidden = true;
                dropdown.innerHTML = "";
                return;
            }

            const semuaKartu = Array.from(document.querySelectorAll(targetCardsSelector));
            const cocokKartu = [];

            semuaKartu.forEach((el) => {
                const teks = (el.innerText || el.textContent || "").toLowerCase();
                if (teks.includes(q)) {
                    el.classList.add("search-match");
                    cocokKartu.push(el);
                } else {
                    el.classList.add("search-dimmed");
                }
            });

            const cocokMenu = quickLinks.filter(
                (item) => item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
            );

            dropdown.innerHTML = "";

            if (cocokMenu.length === 0 && cocokKartu.length === 0) {
                const emptyDiv = document.createElement("div");
                emptyDiv.className = "search-dropdown-empty";
                emptyDiv.innerHTML = `Tidak ditemukan hasil untuk "<strong>${input.value.trim()}</strong>"`;
                dropdown.appendChild(emptyDiv);
            } else {
                cocokMenu.forEach((item) => {
                    const row = document.createElement("button");
                    row.type = "button";
                    row.className = "search-dropdown-item";
                    row.innerHTML = `<span class="search-dropdown-title">${item.title}</span><span class="search-dropdown-tag">${item.category}</span>`;
                    row.addEventListener("click", () => {
                        dropdown.hidden = true;
                        if (item.url) {
                            window.location.href = item.url;
                        } else if (item.selector) {
                            document.querySelector(item.selector)?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }
                    });
                    dropdown.appendChild(row);
                });

                cocokKartu.slice(0, 4).forEach((card) => {
                    const judul = card.querySelector("h2, h3, h4, .stat-label")?.innerText.trim() || "Konten Terkait";
                    const row = document.createElement("button");
                    row.type = "button";
                    row.className = "search-dropdown-item";
                    row.innerHTML = `<span class="search-dropdown-title">${judul}</span><span class="search-dropdown-tag">Lihat &rarr;</span>`;
                    row.addEventListener("click", () => {
                        dropdown.hidden = true;
                        card.scrollIntoView({ behavior: "smooth", block: "center" });
                    });
                    dropdown.appendChild(row);
                });
            }

            dropdown.hidden = false;

            if (langsungLompat) {
                if (cocokMenu[0]?.url) {
                    window.location.href = cocokMenu[0].url;
                } else if (cocokKartu[0]) {
                    dropdown.hidden = true;
                    cocokKartu[0].scrollIntoView({ behavior: "smooth", block: "center" });
                }
            }
        }

        input.addEventListener("input", () => jalankanPencarian(false));
        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                jalankanPencarian(true);
            }
        });
        btn.addEventListener("click", () => jalankanPencarian(true));

        document.addEventListener("click", (e) => {
            if (!e.target.closest(".search-wrapper")) {
                dropdown.hidden = true;
            }
        });
    }

    const navItems = document.querySelectorAll(".navbar .nav-item");
    const infoLink = Array.from(navItems).find((el) => el.getAttribute("href") === "#berita");
    const beritaSection = document.getElementById("berita");

    if (infoLink && beritaSection) {
        infoLink.addEventListener("click", (e) => {
            e.preventDefault();
            navItems.forEach((item) => item.classList.remove("active"));
            infoLink.classList.add("active");
            beritaSection.scrollIntoView({ behavior: "smooth", block: "start" });
            history.replaceState(null, "", "#berita");
        });
    }
})();

/* ================= TOMBOL GULIR KE ATAS ================= */
(function initScrollTop() {
    const btn = document.getElementById("scrollTopBtn");
    if (!btn) return;

    function cekPosisiGulir() {
        const posisiY = window.scrollY || document.documentElement.scrollTop || 0;
        btn.hidden = posisiY < 320;
    }

    window.addEventListener("scroll", cekPosisiGulir, { passive: true });
    cekPosisiGulir();

    btn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
})();

/* ================= TRANSPARANSI TPAD ================= */
(function initTPAD() {
    const tpadTableBody = document.getElementById("tpad-table-body");
    if (!tpadTableBody) return;

    const dokumenTPAD = [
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

    const tpadSearchInput = document.getElementById("tpad-search-input");
    const tpadEntriesInfo = document.getElementById("tpad-entries-info");
    const tpadPageButtons = document.querySelectorAll(".page-btn[data-tpad-page]");
    const tpadPrevBtn = document.getElementById("tpad-prev-btn");
    const tpadNextBtn = document.getElementById("tpad-next-btn");

    let currentPage = 1;
    const perPage = 5;
    let keyword = "";

    function render() {
        const q = keyword.toLowerCase();
        const filtered = dokumenTPAD.filter((doc) =>
            doc.nama.toLowerCase().includes(q) ||
            doc.keterangan.toLowerCase().includes(q) ||
            String(doc.tahun).includes(q) ||
            String(doc.tglUpload).includes(q)
        );

        const totalItems = filtered.length;
        const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
        if (currentPage > totalPages) currentPage = totalPages;

        const startIdx = (currentPage - 1) * perPage;
        const pageItems = filtered.slice(startIdx, startIdx + perPage);

        if (pageItems.length === 0) {
            tpadTableBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align:center; padding:24px;">
                        Dokumen dengan kata kunci "<strong>${keyword}</strong>" tidak ditemukan.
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
                        <a href="${doc.fileUrl}" download target="_blank" rel="noopener noreferrer" class="btn-download-pdf">
                            Download
                        </a>
                    </td>
                </tr>
            `).join("");
        }

        const fromNum = totalItems === 0 ? 0 : startIdx + 1;
        const toNum = Math.min(startIdx + perPage, totalItems);
        if (tpadEntriesInfo) {
            tpadEntriesInfo.innerHTML = `Showing <strong>${fromNum}</strong> to <strong>${toNum}</strong> of <strong>${totalItems}</strong> entries`;
        }

        tpadPageButtons.forEach((btn) => {
            const pageNum = Number(btn.dataset.tpadPage);
            btn.classList.toggle("active", pageNum === currentPage);
            btn.style.display = pageNum <= totalPages ? "inline-block" : "none";
        });

        if (tpadPrevBtn) tpadPrevBtn.disabled = currentPage === 1;
        if (tpadNextBtn) tpadNextBtn.disabled = currentPage >= totalPages;
    }

    tpadSearchInput?.addEventListener("input", (e) => {
        keyword = e.target.value.trim();
        currentPage = 1;
        render();
    });

    tpadPageButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            currentPage = Number(btn.dataset.tpadPage);
            render();
        });
    });

    tpadPrevBtn?.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            render();
        }
    });

    tpadNextBtn?.addEventListener("click", () => {
        const maxPage = Math.ceil(dokumenTPAD.length / perPage);
        if (currentPage < maxPage) {
            currentPage++;
            render();
        }
    });

    render();
})();

/* ================= BERITA LAINNYA DI BERANDA ================= */
(function initBeritaLainnyaDiBeranda() {
    const btnLainnya = document.getElementById("btnLainnya");
    const btnKembali = document.getElementById("btnKembali");
    const sectionUtama = document.getElementById("berita");
    const sectionLainnya = document.getElementById("berita-lainnya");
    const paginationWrap = document.getElementById("beritaPagination");
    const slideIndicator = document.getElementById("slideIndicator");
    const pages = Array.from(document.querySelectorAll("#berita-lainnya .berita-halaman"));

    if (!btnLainnya || !sectionLainnya || !pages.length) return;

    let currentPage = 1;

    function tampilkanHalaman(pageNum) {
        const totalPages = pages.length;
        currentPage = Math.min(Math.max(1, pageNum), totalPages);

        pages.forEach((pageEl, idx) => {
            const aktif = idx === currentPage - 1;
            pageEl.hidden = !aktif;
            pageEl.classList.toggle("is-active", aktif);
        });

        if (slideIndicator) {
            slideIndicator.textContent = `Halaman ${currentPage} dari ${totalPages}`;
        }

        if (paginationWrap) {
            const prevBtn = paginationWrap.querySelector('[data-go="prev"]');
            const nextBtn = paginationWrap.querySelector('[data-go="next"]');
            const numBtns = paginationWrap.querySelectorAll("[data-go]:not(.arrow)");

            if (prevBtn) prevBtn.disabled = currentPage <= 1;
            if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
            numBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.go) === currentPage));
        }
    }

    btnLainnya.addEventListener("click", (e) => {
        e.preventDefault();
        sectionLainnya.hidden = false;
        if (sectionUtama) sectionUtama.hidden = true;
        tampilkanHalaman(1);
        sectionLainnya.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    btnKembali?.addEventListener("click", (e) => {
        e.preventDefault();
        sectionLainnya.hidden = true;
        if (sectionUtama) sectionUtama.hidden = false;
        sectionUtama?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    paginationWrap?.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-go]");
        if (!btn || btn.disabled) return;
        const go = btn.dataset.go;

        if (go === "prev") tampilkanHalaman(currentPage - 1);
        else if (go === "next") tampilkanHalaman(currentPage + 1);
        else tampilkanHalaman(Number(go));

        sectionLainnya.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    tampilkanHalaman(1);
})();
/* ================= SLIDER SHOWCASE WISATA BREBES ================= */
(function initShowcaseSlider() {
    const sliderEl = document.getElementById("showcaseSlider");
    const imgEl = document.getElementById("showcaseImg");
    const badgeLeftEl = document.getElementById("showcaseBadgeLeft");
    const badgeRightEl = document.getElementById("showcaseBadgeRight");
    const captionEl = document.getElementById("showcaseCaption");
    const prevBtn = document.getElementById("showcasePrev");
    const nextBtn = document.getElementById("showcaseNext");

    if (!sliderEl || !imgEl || !prevBtn || !nextBtn) return;

    const slides = [
        {
            src: "./assets/waduk malahayu.jpg",
            alt: "Waduk Malahayu – Banjarharjo",
            badgeLeft: "WISATA DANAU BUATAN",
            badgeRight: "Pesona Alam Brebes",
            caption: "WADUK MALAHAYU – BANJARHARJO"
        },
        {
            src: "./assets/kebun-teh-kaligua-asli.jpg",
            alt: "Agrowisata Kebun Teh Kaligua – Paguyangan",
            badgeLeft: "AGROWISATA DATARAN TINGGI",
            badgeRight: "Pesona Alam Brebes",
            caption: "KEBUN TEH KALIGUA – PAGUYANGAN"
        },
        {
            src: "./assets/curug-putri-brebes.jpg",
            alt: "Curug Putri – Sirampog",
            badgeLeft: "WISATA AIR TERJUN",
            badgeRight: "Pesona Alam Brebes",
            caption: "CURUG PUTRI – SIRAMPOG"
        }
    ];

    let indexAktif = 0;

    function tampilkanSlide(idx) {
        indexAktif = (idx + slides.length) % slides.length;
        const item = slides[indexAktif];

        imgEl.style.opacity = "0.4";
        setTimeout(() => {
            imgEl.src = item.src;
            imgEl.alt = item.alt;
            if (badgeLeftEl) badgeLeftEl.textContent = item.badgeLeft;
            if (badgeRightEl) badgeRightEl.textContent = item.badgeRight;
            if (captionEl) captionEl.textContent = item.caption;
            imgEl.style.opacity = "1";
        }, 120);
    }

    prevBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        tampilkanSlide(indexAktif - 1);
    });

    nextBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        tampilkanSlide(indexAktif + 1);
    });
})();

/* ================= SLIDER BERITA UTAMA ================= */
(function initFeaturedNewsSlider() {
    const slider = document.getElementById("featuredSlider");
    if (!slider) return;

    const slides = Array.from(slider.querySelectorAll(".featured-main"));
    if (!slides.length) return;

    let currentIdx = slides.findIndex((s) => s.classList.contains("is-active"));
    if (currentIdx < 0) currentIdx = 0;

    function showSlide(idx) {
        currentIdx = (idx + slides.length) % slides.length;
        slides.forEach((slide, i) => {
            const active = i === currentIdx;
            slide.classList.toggle("is-active", active);
            slide.hidden = !active;

            const dots = slide.querySelectorAll(".featured-dots button");
            dots.forEach((dot, dIdx) => dot.classList.toggle("active", dIdx === currentIdx));
        });
    }

    slider.addEventListener("click", (e) => {
        const prevBtn = e.target.closest(".slider-btn.prev");
        const nextBtn = e.target.closest(".slider-btn.next");
        const dotBtn = e.target.closest(".featured-dots button");

        if (prevBtn) {
            e.preventDefault();
            e.stopPropagation();
            showSlide(currentIdx - 1);
            return;
        }

        if (nextBtn) {
            e.preventDefault();
            e.stopPropagation();
            showSlide(currentIdx + 1);
            return;
        }

        if (dotBtn) {
            e.preventDefault();
            e.stopPropagation();
            const allDots = Array.from(dotBtn.parentElement.querySelectorAll("button"));
            const dotIdx = allDots.indexOf(dotBtn);
            if (dotIdx >= 0) showSlide(dotIdx);
        }
    });

    showSlide(currentIdx);
})();

/* ================= MODAL DETAIL BERITA & KONTAINER SUMBER ================= */
(function initBeritaModal() {
    const modal = document.getElementById("newsModal");
    const closeBtn = document.getElementById("newsModalClose");
    const modalImg = document.getElementById("modalImg");
    const modalDate = document.getElementById("modalDate");
    const modalTitle = document.getElementById("modalTitle");
    const modalContent = document.getElementById("modalContent");
    let modalSource = document.getElementById("modalSource");

    if (!modal || !modalTitle || !modalContent) return;

    const modalBody = modal.querySelector(".news-modal-body") || modalTitle.parentElement;
    if (!modalSource && modalBody) {
        modalSource = document.createElement("a");
        modalSource.id = "modalSource";
        modalSource.className = "news-modal-source";
        modalSource.target = "_blank";
        modalSource.rel = "noopener noreferrer";
        modalBody.appendChild(modalSource);
    }

    function applySourceButtonStyle(el) {
        if (!el) return;
        el.style.display = "inline-flex";
        el.style.alignItems = "center";
        el.style.gap = "6px";
        el.style.marginTop = "18px";
        el.style.padding = "10px 16px";
        el.style.borderRadius = "10px";
        el.style.backgroundColor = "#075b53";
        el.style.color = "#ffffff";
        el.style.fontSize = "12px";
        el.style.fontWeight = "700";
        el.style.textDecoration = "none";
        el.style.cursor = "pointer";
    }

    function ambilDataDariArtikel(article) {
        const imgEl = article.querySelector(".featured-img, img");
        const titleEl = article.querySelector(".featured-title, .news-title, h3, h4");
        const dateEls = Array.from(article.querySelectorAll(".news-date"));
        const isiWrap = article.querySelector(".berita-isi");

        const dateText = dateEls
            .map((el) => el.textContent.trim())
            .filter(Boolean)
            .join(" | ");

        let contentText = "";
        if (isiWrap) {
            const paragraphs = Array.from(isiWrap.querySelectorAll("p"))
                .map((p) => p.textContent.trim())
                .filter(Boolean);
            contentText = paragraphs.length ? paragraphs.join("\n\n") : isiWrap.textContent.trim();
        }

        const sumberUrl = (article.getAttribute("data-sumber") || article.dataset.sumber || "").trim();

        return {
            imgSrc: imgEl ? imgEl.getAttribute("src") || "" : "",
            imgAlt: imgEl ? imgEl.getAttribute("alt") || "" : "",
            date: dateText,
            title: titleEl ? titleEl.textContent.trim() : "",
            content: contentText,
            source: sumberUrl
        };
    }

    function bukaModal(data) {
        if (modalImg) {
            if (data.imgSrc) {
                modalImg.src = data.imgSrc;
                modalImg.alt = data.imgAlt || data.title || "Foto Berita";
                modalImg.hidden = false;
            } else {
                modalImg.removeAttribute("src");
                modalImg.hidden = true;
            }
        }

        if (modalDate) {
            modalDate.textContent = data.date;
            modalDate.hidden = !data.date;
        }

        modalTitle.textContent = data.title;
        modalContent.textContent = data.content;

        if (modalSource) {
            if (data.source) {
                modalSource.href = data.source;
                modalSource.textContent = "Baca berita asli →";
                modalSource.hidden = false;
                applySourceButtonStyle(modalSource);
            } else {
                modalSource.removeAttribute("href");
                modalSource.hidden = true;
                modalSource.style.display = "none";
            }
        }

        modal.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function tutupModal() {
        modal.hidden = true;
        document.body.style.overflow = "";
    }

    document.addEventListener("click", (e) => {
        if (e.target.closest(".slider-btn, .featured-dots")) return;

        const btnBaca = e.target.closest(".btn-baca");
        if (btnBaca) {
            const article = btnBaca.closest("article.featured-main");
            if (article) {
                e.preventDefault();
                bukaModal(ambilDataDariArtikel(article));
            }
            return;
        }

        const newsCard = e.target.closest("article.news-card");
        if (newsCard) {
            e.preventDefault();
            bukaModal(ambilDataDariArtikel(newsCard));
            return;
        }

        if (e.target === modal) {
            tutupModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.hidden) {
            tutupModal();
            return;
        }

        if ((e.key === "Enter" || e.key === " ") && document.activeElement?.matches("article.news-card")) {
            e.preventDefault();
            bukaModal(ambilDataDariArtikel(document.activeElement));
        }
    });

    closeBtn?.addEventListener("click", tutupModal);
})();
document.querySelectorAll('.nav-menu a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
        const targetId = link.getAttribute("href");
        const targetEl = targetId ? document.querySelector(targetId) : null;
        if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            history.pushState(null, "", targetId);
        }
    });
});

(function syncNavbarActiveState() {
    const navLinks = Array.from(document.querySelectorAll(".navbar .nav-item"));
    if (!navLinks.length) return;

    const hashLinks = navLinks.filter((link) => {
        const href = link.getAttribute("href") || "";
        return href.startsWith("#");
    });

    function setActiveLink(targetLink) {
        if (!targetLink) return;
        navLinks.forEach((item) => item.classList.remove("active"));
        targetLink.classList.add("active");
    }

    // Sinkronkan saat halaman pertama kali dibuka jika sudah ada hash
    if (window.location.hash) {
        const matched = hashLinks.find((link) => link.getAttribute("href") === window.location.hash);
        if (matched) setActiveLink(matched);
    }

    // Pindahkan garis aktif saat link hash diklik
    hashLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("href");
            const targetEl = targetId ? document.querySelector(targetId) : null;
            if (targetEl) {
                e.preventDefault();
                setActiveLink(link);
                targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
                history.pushState(null, "", targetId);
            }
        });
    });

    // Update otomatis garis aktif sesuai section yang sedang terlihat saat di-scroll
    const sections = [
        { el: document.getElementById("mengenal"), href: "#mengenal" },
        { el: document.getElementById("layanan-publik"), href: "#layanan-publik" },
        { el: document.getElementById("berita"), href: "#berita" }
    ].filter((s) => s.el);

    if (sections.length && hashLinks.length) {
        let scrollTicking = false;

        function updateActiveByScroll() {
            const scrollPos = window.scrollY + 140;
            let currentHref = "#mengenal";

            sections.forEach((sec) => {
                if (sec.el.offsetTop <= scrollPos) {
                    currentHref = sec.href;
                }
            });

            const activeLink = hashLinks.find((link) => link.getAttribute("href") === currentHref);
            if (activeLink) setActiveLink(activeLink);
            scrollTicking = false;
        }

        window.addEventListener(
            "scroll",
            () => {
                if (!scrollTicking) {
                    window.requestAnimationFrame(updateActiveByScroll);
                    scrollTicking = true;
                }
            },
            { passive: true }
        );
    }
})();
(function () {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    function updateNavbarScroll() {
        navbar.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    window.addEventListener("scroll", updateNavbarScroll, { passive: true });
    updateNavbarScroll();
})();
(function () {
  const navbar = document.querySelector(".navbar");
  const toggleBtn = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector("#main-nav-menu") || document.querySelector(".navbar .nav-menu");
  if (!navbar || !toggleBtn || !navMenu) return;

  function setMenuState(isOpen) {
    navbar.classList.toggle("is-menu-open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  }

  toggleBtn.addEventListener("click", function () {
    const nextState = toggleBtn.getAttribute("aria-expanded") !== "true";
    setMenuState(nextState);
  });

  navMenu.addEventListener("click", function (event) {
    const link = event.target.closest("a");
    if (link && window.innerWidth <= 768) {
      setMenuState(false);
    }
  });

  document.addEventListener("click", function (event) {
    if (!navbar.contains(event.target)) {
      setMenuState(false);
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      setMenuState(false);
    }
  }, { passive: true });
})();