const footerScript = document.currentScript;

const footerBase = new URL("./", footerScript.src);

const footerHTML = new URL("footer.html", footerBase);

const footerCSS = new URL("footer.css", footerBase);


const css = document.createElement("link");
css.rel = "stylesheet";
css.href = footerCSS.href;
document.head.appendChild(css);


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