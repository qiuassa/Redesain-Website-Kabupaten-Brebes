document.addEventListener("DOMContentLoaded", () => {
    /* ================= 1. SLIDER BERITA UTAMA ================= */
    const mainSlides = Array.from(document.querySelectorAll("#featuredSlider .featured-main"));
    let currentMainSlide = Math.max(0, mainSlides.findIndex((el) => el.classList.contains("is-active")));

    function showMainSlide(index) {
        if (!mainSlides.length) return;
        currentMainSlide = (index + mainSlides.length) % mainSlides.length;

        mainSlides.forEach((slide, idx) => {
            const active = idx === currentMainSlide;
            slide.classList.toggle("is-active", active);
            slide.querySelectorAll(".featured-dots button").forEach((dot, dIdx) => {
                dot.classList.toggle("active", dIdx === currentMainSlide);
            });
        });
    }

    mainSlides.forEach((slide) => {
        slide.querySelector(".slider-btn.prev")?.addEventListener("click", (e) => {
            e.stopPropagation();
            showMainSlide(currentMainSlide - 1);
        });
        slide.querySelector(".slider-btn.next")?.addEventListener("click", (e) => {
            e.stopPropagation();
            showMainSlide(currentMainSlide + 1);
        });
        slide.querySelectorAll(".featured-dots button").forEach((dot, dIdx) => {
            dot.addEventListener("click", (e) => {
                e.stopPropagation();
                showMainSlide(dIdx);
            });
        });
    });

    /* ================= 2. BUKA / TUTUP BERITA LAINNYA & SLIDE HALAMAN ================= */
    const sectionUtama = document.getElementById("berita");
    const sectionLainnya = document.getElementById("berita-lainnya");
    const btnLainnya = document.getElementById("btnLainnya");
    const btnKembali = document.getElementById("btnKembali");

    const pages = Array.from(document.querySelectorAll("#berita-lainnya .berita-halaman"));
    const paginationWrap = document.getElementById("beritaPagination");
    const slideIndicator = document.getElementById("slideIndicator");
    let currentLainnyaPage = 1;

    function goToLainnyaPage(pageNum, animate = true) {
        if (!pages.length) return;
        const totalPages = pages.length;
        currentLainnyaPage = Math.min(Math.max(1, pageNum), totalPages);

        pages.forEach((pageEl, idx) => {
            const isTarget = idx === currentLainnyaPage - 1;
            pageEl.hidden = !isTarget;
            pageEl.classList.toggle("is-active", isTarget);
            if (isTarget && animate) {
                pageEl.classList.remove("slide-enter");
                void pageEl.offsetWidth;
                pageEl.classList.add("slide-enter");
            }
        });

        if (slideIndicator) {
            slideIndicator.textContent = `Halaman ${currentLainnyaPage} dari ${totalPages}`;
        }

        if (paginationWrap) {
            const prevBtn = paginationWrap.querySelector('[data-go="prev"]');
            const nextBtn = paginationWrap.querySelector('[data-go="next"]');
            const numBtns = paginationWrap.querySelectorAll("[data-go]:not(.arrow)");

            if (prevBtn) prevBtn.disabled = currentLainnyaPage <= 1;
            if (nextBtn) nextBtn.disabled = currentLainnyaPage >= totalPages;

            numBtns.forEach((btn) => {
                btn.classList.toggle("active", Number(btn.dataset.go) === currentLainnyaPage);
            });
        }
    }

    function bukaBeritaLainnya(startPage = 1) {
        if (!sectionLainnya) return;
        sectionLainnya.hidden = false;
        if (sectionUtama) sectionUtama.hidden = true;
        goToLainnyaPage(startPage, true);
        sectionLainnya.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function tutupBeritaLainnya() {
        if (!sectionLainnya) return;
        sectionLainnya.hidden = true;
        if (sectionUtama) sectionUtama.hidden = false;
        sectionUtama?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    btnLainnya?.addEventListener("click", (e) => {
        e.preventDefault();
        bukaBeritaLainnya(1);
    });

    btnKembali?.addEventListener("click", (e) => {
        e.preventDefault();
        tutupBeritaLainnya();
    });

    paginationWrap?.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-go]");
        if (!btn || btn.disabled) return;
        const target = btn.dataset.go;

        if (target === "prev") goToLainnyaPage(currentLainnyaPage - 1, true);
        else if (target === "next") goToLainnyaPage(currentLainnyaPage + 1, true);
        else goToLainnyaPage(Number(target), true);

        sectionLainnya?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // Jika dibuka langsung dengan hash #berita-lainnya
    if (window.location.hash === "#berita-lainnya") {
        bukaBeritaLainnya(1);
    } else {
        goToLainnyaPage(1, false);
    }

    /* ================= 3. MODAL DETAIL BERITA ================= */
    const modal = document.getElementById("newsModal");
    const modalClose = document.getElementById("newsModalClose");
    const modalImg = document.getElementById("modalImg");
    const modalDate = document.getElementById("modalDate");
    const modalTitle = document.getElementById("modalTitle");
    const modalContent = document.getElementById("modalContent");

    function openNewsModal(card) {
        if (!modal || !card) return;
        const img = card.querySelector("img");
        const title = card.querySelector(".featured-title, .news-title");
        const date = card.querySelector(".featured-meta .news-date, .news-date");
        const isiParagraphs = Array.from(card.querySelectorAll(".berita-isi p"))
            .map((p) => p.textContent.trim())
            .filter(Boolean);

        if (modalImg && img) {
            modalImg.src = img.currentSrc || img.src;
            modalImg.alt = img.alt || "";
        }
        if (modalDate) modalDate.textContent = date ? date.textContent.trim() : "";
        if (modalTitle) modalTitle.textContent = title ? title.textContent.trim() : "";
        if (modalContent) {
            modalContent.innerHTML = isiParagraphs.length
                ? isiParagraphs.map((t) => `<p>${t}</p>`).join("")
                : "";
        }

        modal.hidden = false;
    }

    document.addEventListener("click", (e) => {
        const bacaBtn = e.target.closest(".btn-baca");
        if (bacaBtn) {
            const card = bacaBtn.closest("article");
            openNewsModal(card);
            return;
        }

        const arrowBtn = e.target.closest(".news-arrow-btn");
        if (arrowBtn) {
            e.stopPropagation();
            openNewsModal(arrowBtn.closest(".news-card"));
            return;
        }

        const card = e.target.closest(".news-card");
        if (card) {
            openNewsModal(card);
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && e.target.matches(".news-card")) {
            e.preventDefault();
            openNewsModal(e.target);
        } else if (e.key === "Escape" && modal && !modal.hidden) {
            modal.hidden = true;
        }
    });

    modalClose?.addEventListener("click", () => {
        if (modal) modal.hidden = true;
    });

    modal?.addEventListener("click", (e) => {
        if (e.target === modal) modal.hidden = true;
    });
});

(function () {
    const navbar = document.querySelector(".navbar");
    const targetBox = document.querySelector(".hero-container");
    if (!navbar || !targetBox) return;

    function syncNavbarWidth() {
        const rect = targetBox.getBoundingClientRect();
        if (rect.width > 0) {
            navbar.style.setProperty("width", `${Math.round(rect.width)}px`, "important");
            navbar.style.setProperty("max-width", "none", "important");
        }
    }

    window.addEventListener("resize", syncNavbarWidth, { passive: true });
    window.addEventListener("load", syncNavbarWidth);
    syncNavbarWidth();
})();
