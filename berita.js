/* =====================================================
   BERITA KABUPATEN BREBES  (versi: isi berita ada di HTML)

   File ini hanya mengurus:
   1. Jendela detail berita (modal)
   2. Slider berita utama
   3. Pindah laman: Berita Utama <-> Berita Lainnya
   4. Tombol halaman (1 dan 2) di Berita Lainnya

   Foto, judul, tanggal, dan isi berita ditulis di berita.html
===================================================== */

const $ = (id) => document.getElementById(id);

/* ================= MODAL DETAIL ================= */

const modal = $("newsModal");

function bukaModal(item) {
    if (!modal || !item) return;

    const gambar = $("modalImg");
    gambar.style.display = "";
    gambar.onerror = () => { gambar.style.display = "none"; };
    gambar.src = item.img;
    gambar.alt = item.judul;

    $("modalDate").textContent =
        item.tanggal + (item.jam ? " | " + item.jam : "");
    $("modalTitle").textContent = item.judul;
    $("modalContent").textContent = item.isi;

    /* Tombol ke artikel asli (jika ada sumbernya) */
    const body = $("modalContent").parentNode;
    body.querySelector(".news-sumber")?.remove();

    if (item.sumber) {
        const a = document.createElement("a");
        a.className = "news-sumber";
        a.href = item.sumber;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = "Baca berita lengkap di situs resmi \u2192";
        body.appendChild(a);
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
}

function tutupModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
}

if (modal) {
    $("newsModalClose")?.addEventListener("click", tutupModal);

    modal.addEventListener("click", (e) => {
        if (e.target === modal) tutupModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") tutupModal();
    });
}

/* Mengubah elemen berita di HTML menjadi data untuk modal */
function ambilItem(el) {
    const tgl = el.querySelectorAll(".news-date");
    const paragraf = [...el.querySelectorAll(".berita-isi p")]
        .map((p) => p.textContent.trim());

    return {
        img: el.querySelector("img").getAttribute("src"),
        judul: el.querySelector(".featured-title, .news-title").textContent.trim(),
        tanggal: tgl[0] ? tgl[0].textContent.trim() : "",
        jam: tgl[1] ? tgl[1].textContent.trim() : "",
        isi: paragraf.join("\n\n"),
        sumber: el.dataset.sumber
    };
}

/* ================= SLIDER BERITA UTAMA ================= */

const slides = [...document.querySelectorAll("#featuredSlider .featured-main")];
let idxUtama = 0;
let timerUtama;

function tampilUtama(i) {
    idxUtama = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle("is-active", n === idxUtama));
}

function mulaiAutoSlide() {
    clearInterval(timerUtama);
    timerUtama = setInterval(() => tampilUtama(idxUtama + 1), 6000);
}

slides.forEach((slide) => {
    slide.querySelector(".prev").addEventListener("click", () => {
        tampilUtama(idxUtama - 1);
        mulaiAutoSlide();
    });

    slide.querySelector(".next").addEventListener("click", () => {
        tampilUtama(idxUtama + 1);
        mulaiAutoSlide();
    });

    slide.querySelectorAll(".featured-dots button").forEach((dot, n) => {
        dot.addEventListener("click", () => {
            tampilUtama(n);
            mulaiAutoSlide();
        });
    });

    /* Klik foto, judul, atau tombol -> buka modal */
    slide.querySelectorAll(".featured-img, .featured-title, .btn-baca").forEach((el) => {
        el.addEventListener("click", () => bukaModal(ambilItem(slide)));
    });
});

if (slides.length) mulaiAutoSlide();

/* ================= KARTU BERITA (3 samping + semua Berita Lainnya) ================= */

document.querySelectorAll(".news-card").forEach((kartu) => {
    const buka = () => bukaModal(ambilItem(kartu));

    kartu.addEventListener("click", buka);

    kartu.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            buka();
        }
    });
});

/* ================= HALAMAN 1 DAN 2 DI BERITA LAINNYA ================= */

const daftarHalaman = [...document.querySelectorAll(".berita-halaman")];
let halaman = 1;

function tampilHalaman(n) {
    halaman = Math.max(1, Math.min(n, daftarHalaman.length));

    daftarHalaman.forEach((h, i) => { h.hidden = i !== halaman - 1; });

    document.querySelectorAll("#beritaPagination [data-go]").forEach((tombol) => {
        const go = tombol.dataset.go;

        if (go === "prev") tombol.disabled = halaman === 1;
        else if (go === "next") tombol.disabled = halaman === daftarHalaman.length;
        else tombol.classList.toggle("active", Number(go) === halaman);
    });
}

$("beritaPagination")?.addEventListener("click", (e) => {
    const tombol = e.target.closest("button[data-go]");
    if (!tombol || tombol.disabled) return;

    const go = tombol.dataset.go;

    if (go === "prev") tampilHalaman(halaman - 1);
    else if (go === "next") tampilHalaman(halaman + 1);
    else tampilHalaman(Number(go));
});

tampilHalaman(1);

/* ================= PINDAH LAMAN: BERITA UTAMA <-> BERITA LAINNYA ================= */

const sectionUtama = $("berita");
const sectionLainnya = $("berita-lainnya");

function bukaBeritaLainnya() {
    if (!sectionUtama || !sectionLainnya) return;
    sectionUtama.hidden = true;
    sectionLainnya.hidden = false;
    sectionLainnya.scrollIntoView({ block: "start" });
}

function kembaliKeUtama() {
    if (!sectionUtama || !sectionLainnya) return;
    sectionLainnya.hidden = true;
    sectionUtama.hidden = false;
    sectionUtama.scrollIntoView({ block: "start" });
}

$("btnLainnya")?.addEventListener("click", (e) => {
    e.preventDefault();
    bukaBeritaLainnya();
});

/* Tombol Kembali + menu navbar "Informasi Publik" (href="./berita.html").
   Karena sudah di halaman berita, menu ini cukup kembali ke berita utama. */
document.querySelectorAll('a[href="#berita"], a[href="./berita.html"]').forEach((a) => {
    a.addEventListener("click", (e) => {
        e.preventDefault();
        kembaliKeUtama();
    });
});

/* Jika halaman dibuka langsung dengan alamat ...#berita-lainnya */
if (location.hash === "#berita-lainnya") bukaBeritaLainnya();