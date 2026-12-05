(function () {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  // 1. Tambah tombol hamburger (☰) otomatis di navbar jika belum ada
  let burgerBtn = navbar.querySelector(".mobile-burger-btn");
  if (!burgerBtn) {
    burgerBtn = document.createElement("button");
    burgerBtn.type = "button";
    burgerBtn.className = "mobile-burger-btn";
    burgerBtn.setAttribute("aria-label", "Buka Menu");
    burgerBtn.innerHTML = "&#9776;";
    navbar.appendChild(burgerBtn);
  }

  // 2. Buat overlay & drawer persis seperti referensi
  const backdrop = document.createElement("div");
  backdrop.className = "brebes-drawer-backdrop";
  backdrop.innerHTML = `
    <aside class="brebes-drawer" role="dialog" aria-modal="true" aria-label="Menu Navigasi">
      <div class="brebes-drawer-header">
        <div class="brebes-drawer-brand">
          <img src="./assets/logo-brebes.webp" alt="Logo Kabupaten Brebes">
          <span>Kabupaten<br>Brebes</span>
        </div>
        <button type="button" class="brebes-drawer-close" aria-label="Tutup Menu">&times;</button>
      </div>
      <nav class="brebes-drawer-list"></nav>
      <div class="brebes-drawer-footer">
        <strong>Dinkominfotik Kab. Brebes</strong>
        <p>(0283) 672907</p>
        <p>dinkominfotik@brebeskab.go.id</p>
      </div>
    </aside>
  `;
  document.body.appendChild(backdrop);

  const drawerList = backdrop.querySelector(".brebes-drawer-list");
  const closeBtn = backdrop.querySelector(".brebes-drawer-close");

  // 3. Salin otomatis semua item menu yang sudah ada di navbar
  const navItems = navbar.querySelectorAll(".nav-menu > a, .nav-menu > button, .nav-menu .nav-item, .nav-menu .nav-link");
  navItems.forEach((item) => {
    const label = item.textContent.replace(/[▲▼^v]/g, "").trim();
    if (!label) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "brebes-drawer-item";
    btn.innerHTML = `<span>${label}</span><span class="chevron">&#8250;</span>`;
    btn.addEventListener("click", () => {
      backdrop.classList.remove("is-open");
      item.click();
    });
    drawerList.appendChild(btn);
  });

  // 4. Buka & tutup drawer
  burgerBtn.addEventListener("click", () => backdrop.classList.add("is-open"));
  closeBtn.addEventListener("click", () => backdrop.classList.remove("is-open"));
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.classList.remove("is-open");
  });
})();