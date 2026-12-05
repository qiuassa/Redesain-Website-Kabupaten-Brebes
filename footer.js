(function () {
    const footerMarkup = `
        <footer class="footer-brebes" aria-label="Footer Pemerintah Kabupaten Brebes">
            <div class="footer-container">
                <div class="footer-top">
                    <div class="footer-identity">
                        <div class="footer-brand-row">
                            <img class="footer-logo" src="./assets/logo-brebes.webp" alt="Lambang Kabupaten Brebes" onerror="this.style.display='none'">
                            <div class="footer-brand-text">
                                <span class="footer-label">PEMERINTAH KABUPATEN</span>
                                <h2>BREBES</h2>
                            </div>
                        </div>
                        <div class="footer-contact">
                            <span>Jl. Jenderal Sudirman No. 108, Brebes, Jawa Tengah 52212</span>
                            <span>(0283) 671360</span>
                            <span>kominfo@brebeskab.go.id</span>
                        </div>
                    </div>

                    <div class="footer-social">
                        <h4>SOCIAL MEDIA</h4>
                        <div class="social-links">
                            <a href="https://share.google/UfRisnOTOnHDBrJBT" target="_blank" rel="noopener noreferrer">YouTube</a>
                            <span aria-hidden="true">/</span>
                            <a href="https://www.instagram.com/explore/locations/1793952450733037/kabupaten-brebes/" target="_blank" rel="noopener noreferrer">Instagram</a>
                            <span aria-hidden="true">/</span>
                            <a href="https://www.tiktok.com/@dinkominfotikbrebes" target="_blank" rel="noopener noreferrer">TikTok</a>
                            <span aria-hidden="true">/</span>
                            <a href="https://www.facebook.com/people/Kabupaten-Brebes/61584913596998/?locale=zh_TW#" target="_blank" rel="noopener noreferrer">Facebook</a>
                            <span aria-hidden="true">/</span>
                            <a href="https://x.com/pemkab_brebes" target="_blank" rel="noopener noreferrer">X (Twitter)</a>
                        </div>
                    </div>
                </div>

                <hr class="footer-divider">

                <div class="footer-bottom">
                    <p class="footer-copyright">© 2026 Pemerintah Kabupaten Brebes. Semua Hak Cipta Dilindungi.</p>
                </div>
            </div>
        </footer>
    `;

    function mountFooter() {
        const placeholder = document.getElementById("footer-placeholder");
        if (placeholder) {
            placeholder.innerHTML = footerMarkup;
            return;
        }

        const existingFooter = document.querySelector("footer");
        if (existingFooter) {
            existingFooter.outerHTML = footerMarkup;
            return;
        }

        const wrapper = document.querySelector(".dashboard-wrapper") || document.body;
        wrapper.insertAdjacentHTML("beforeend", footerMarkup);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountFooter);
    } else {
        mountFooter();
    }
})();
