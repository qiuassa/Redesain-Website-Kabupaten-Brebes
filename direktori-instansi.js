
const tabButtons = document.querySelectorAll(".tab-btn");
const directorySections = document.querySelectorAll(".directory-section");

tabButtons.forEach((button) => {
    button.addEventListener("click", () => {

        // Menghapus status aktif dari semua tombol
        tabButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        // Menghapus tampilan aktif dari semua kategori
        directorySections.forEach((section) => {
            section.classList.remove("active");
        });

        // Mengaktifkan tombol yang diklik
        button.classList.add("active");

        // Menampilkan kategori sesuai tombol
        const targetId = button.dataset.target;
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            targetSection.classList.add("active");
        }
    });
});
