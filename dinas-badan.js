// Tab kategori pada halaman direktori instansi
document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".tab-btn");
    const sections = document.querySelectorAll(".directory-section");

    function activateTab(target) {
        const targetSection = document.getElementById(target);
        const targetButton = document.querySelector(
            '.tab-btn[data-target="' + target + '"]'
        );

        if (!targetSection || !targetButton) return;

        buttons.forEach(function (button) {
            button.classList.toggle("active", button === targetButton);
        });

        sections.forEach(function (section) {
            section.classList.toggle("active", section === targetSection);
        });
    }

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            activateTab(button.dataset.target);
        });
    });

    // Jika URL berakhiran #kecamatan atau #keuangan, buka tab tersebut.
    const hashTarget = window.location.hash.replace("#", "");
    if (hashTarget) activateTab(hashTarget);
});
