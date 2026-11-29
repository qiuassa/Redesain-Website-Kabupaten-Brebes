
const complaintForm = document.getElementById("complaintForm");
const trackingForm = document.getElementById("trackingForm");

const successMessage = document.getElementById("successMessage");
const ticketNumber = document.getElementById("ticketNumber");
const newComplaintBtn = document.getElementById("newComplaintBtn");

const trackingResult = document.getElementById("trackingResult");
const trackingEmpty = document.getElementById("trackingEmpty");

// Mengambil data aduan yang tersimpan di browser
function getComplaints() {
  return JSON.parse(localStorage.getItem("brebesComplaints") || "[]");
}

// Menyimpan data aduan
function saveComplaints(data) {
  localStorage.setItem("brebesComplaints", JSON.stringify(data));
}

// Membuat nomor tiket otomatis
function generateTicket() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);

  return "ADU-BRS-" + randomNumber;
}

// Mengubah status menjadi class CSS
function getStatusClass(status) {
  const statusMap = {
    "Menunggu": "status-menunggu",
    "Diproses": "status-diproses",
    "Ditanggapi": "status-ditanggapi",
    "Selesai": "status-selesai",
    "Ditolak": "status-ditolak"
  };

  return statusMap[status] || "status-menunggu";
}

// Mencegah teks pengguna dimasukkan sebagai HTML
function escapeHTML(text) {
  return String(text ?? "").replace(/[&<>"']/g, function (char) {
    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return replacements[char];
  });
}

// FORM PENGIRIMAN ADUAN
complaintForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const complaints = getComplaints();

  const newComplaint = {
    ticket: generateTicket(),
    nama: document.getElementById("nama").value.trim(),
    kontak: document.getElementById("kontak").value.trim(),
    kecamatan: document.getElementById("kecamatan").value,
    desa: document.getElementById("desa").value.trim(),
    kategori: document.getElementById("kategori").value,
    lokasi: document.getElementById("lokasi").value.trim(),
    isi: document.getElementById("isi").value.trim(),
    tanggal: new Date().toLocaleDateString("id-ID"),
    status: "Menunggu",
    tanggapan: "Aduan telah diterima dan menunggu pemeriksaan."
  };

  complaints.unshift(newComplaint);
  saveComplaints(complaints);

  // Menampilkan nomor tiket
  ticketNumber.textContent = newComplaint.ticket;

  // Menyembunyikan form, menampilkan pesan berhasil
  complaintForm.classList.add("hidden");
  successMessage.classList.remove("hidden");
});

// TOMBOL BUAT ADUAN BARU
newComplaintBtn.addEventListener("click", function () {
  complaintForm.reset();

  successMessage.classList.add("hidden");
  complaintForm.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// FORM PENCARIAN TIKET
trackingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const ticket = document
    .getElementById("ticketSearch")
    .value
    .trim()
    .toUpperCase();

  const complaints = getComplaints();

  const complaint = complaints.find(function (item) {
    return item.ticket.toUpperCase() === ticket;
  });

  trackingEmpty.classList.add("hidden");
  trackingResult.classList.add("hidden");

  // Jika nomor tiket tidak ditemukan
  if (!complaint) {
    trackingEmpty.classList.remove("hidden");

    trackingEmpty.innerHTML = `
      <div class="empty-icon">!</div>
      <h3>Aduan tidak ditemukan</h3>
      <p>
        Nomor tiket tidak ditemukan.
        Pastikan nomor tiket yang dimasukkan sudah benar.
      </p>
    `;

    return;
  }

  // Jika nomor tiket ditemukan
  trackingResult.innerHTML = `
    <div class="result-top">
      <h3>Status Aduan</h3>
      <span class="status-badge ${getStatusClass(complaint.status)}">
        ${escapeHTML(complaint.status)}
      </span>
    </div>

    <span class="result-ticket">
      ${escapeHTML(complaint.ticket)}
    </span>

    <div class="result-detail">
      <p><strong>Tanggal:</strong> ${escapeHTML(complaint.tanggal)}</p>
      <p><strong>Kategori:</strong> ${escapeHTML(complaint.kategori)}</p>
      <p><strong>Kecamatan:</strong> ${escapeHTML(complaint.kecamatan)}</p>
      <p><strong>Desa:</strong> ${escapeHTML(complaint.desa)}</p>
      <p><strong>Lokasi:</strong> ${escapeHTML(complaint.lokasi)}</p>
      <p><strong>Isi Aduan:</strong> ${escapeHTML(complaint.isi)}</p>
    </div>

    <div class="result-detail">
      <p><strong>Tanggapan:</strong></p>
      <p>${escapeHTML(complaint.tanggapan || "Belum ada tanggapan.")}</p>
    </div>
  `;

  trackingResult.classList.remove("hidden");
});

// Saat nomor tiket baru dibuat, langsung bisa disalin ke kolom lacak
ticketNumber.addEventListener("click", function () {
  navigator.clipboard.writeText(ticketNumber.textContent);
});
