// Lokasi file footer.js
const footerScript = document.currentScript;

// Folder tempat footer.js berada
const footerBase = new URL("./", footerScript.src);

// Lokasi HTML footer
const footerHTML = new URL("components/footer.html", footerBase);

// Lokasi CSS footer
const footerCSS = new URL("style-footer.css", footerBase);


// Memanggil CSS footer otomatis
const css = document.createElement("link");
css.rel = "stylesheet";
css.href = footerCSS.href;
document.head.appendChild(css);


// Memasukkan footer ke halaman
const footerPlaceholder = document.getElementById("footer-placeholder");

if (footerPlaceholder) {

    fetch(footerHTML)
        .then(response => {
            if (!response.ok) {
                throw new Error("File footer.html tidak ditemukan");
            }

            return response.text();
        })
        .then(html => {
            footerPlaceholder.innerHTML = html;
        })
        .catch(error => {
            console.error("Footer gagal dimuat:", error);
        });

}