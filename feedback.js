document.addEventListener("DOMContentLoaded", function () {
  const complaintForm = document.getElementById("complaintForm");
  const trackingForm = document.getElementById("trackingForm");

  const successMessage = document.getElementById("successMessage");
  const ticketNumber = document.getElementById("ticketNumber");
  const newComplaintBtn = document.getElementById("newComplaintBtn");

  const trackingResult = document.getElementById("trackingResult");
  const trackingEmpty = document.getElementById("trackingEmpty");

  function getComplaints() {
    try {
      return JSON.parse(localStorage.getItem("brebesComplaints") || "[]");
    } catch (e) {
      return [];
    }
  }

  function saveComplaints(data) {
    localStorage.setItem("brebesComplaints", JSON.stringify(data));
  }

  function generateTicket() {
    const randomNumber = Math.floor(100000 + Math.random() * 900000);
    return "ADU-BRS-" + randomNumber;
  }

  function getStatusClass(status) {
    const statusMap = {
      Menunggu: "status-menunggu",
      Diproses: "status-diproses",
      Ditanggapi: "status-ditanggapi",
      Selesai: "status-selesai",
      Ditolak: "status-ditolak"
    };
    return statusMap[status] || "status-menunggu";
  }

  function escapeHTML(text) {
    return String(text ?? "").replace(/[&<>"']/g, function (char) {
      const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };
      return map[char];
    });
  }

  // Kirim aduan baru
  if (complaintForm) {
    complaintForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const buktiInput = document.getElementById("bukti");
      const namaBukti = buktiInput && buktiInput.files[0] ? buktiInput.files[0].name : "";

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
        bukti: namaBukti,
        tanggal: new Date().toLocaleDateString("id-ID"),
        status: "Menunggu",
        tanggapan: "Aduan telah diterima dan menunggu pemeriksaan petugas."
      };

      complaints.unshift(newComplaint);
      saveComplaints(complaints);

      if (ticketNumber) {
        ticketNumber.textContent = newComplaint.ticket;
      }

      complaintForm.classList.add("hidden");
      if (successMessage) {
        successMessage.classList.remove("hidden");
      }
    });
  }

  // Buat aduan baru lagi
  if (newComplaintBtn && complaintForm) {
    newComplaintBtn.addEventListener("click", function () {
      complaintForm.reset();
      if (successMessage) {
        successMessage.classList.add("hidden");
      }
      complaintForm.classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Salin nomor tiket saat diklik
  if (ticketNumber) {
    ticketNumber.addEventListener("click", function () {
      const kode = ticketNumber.textContent.trim();
      if (!kode) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(kode).catch(function () {});
      }

      const searchInput = document.getElementById("ticketSearch");
      if (searchInput) {
        searchInput.value = kode;
      }
    });
  }

  // Lacak aduan berdasarkan nomor tiket
  if (trackingForm) {
    trackingForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const ticketInput = document.getElementById("ticketSearch");
      const query = (ticketInput ? ticketInput.value : "").trim().toUpperCase();
      const complaints = getComplaints();

      const found = complaints.find(function (item) {
        return String(item.ticket).toUpperCase() === query;
      });

      if (trackingEmpty) trackingEmpty.classList.add("hidden");
      if (trackingResult) trackingResult.classList.add("hidden");

      if (!found) {
        if (trackingEmpty) {
          trackingEmpty.classList.remove("hidden");
          trackingEmpty.innerHTML = `
            <div class="empty-icon">!</div>
            <h3>Aduan tidak ditemukan</h3>
            <p>Periksa kembali nomor tiket yang Anda masukkan.</p>
          `;
        }
        return;
      }

      if (trackingResult) {
        trackingResult.innerHTML = `
          <div class="result-top">
            <h3>Status Aduan</h3>
            <span class="status-badge ${getStatusClass(found.status)}">
              ${escapeHTML(found.status)}
            </span>
          </div>

          <span class="result-ticket">${escapeHTML(found.ticket)}</span>

          <div class="result-detail">
            <p><strong>Tanggal:</strong> ${escapeHTML(found.tanggal)}</p>
            <p><strong>Pelapor:</strong> ${escapeHTML(found.nama)}</p>
            <p><strong>Kategori:</strong> ${escapeHTML(found.kategori)}</p>
            <p><strong>Kecamatan:</strong> ${escapeHTML(found.kecamatan)}</p>
            <p><strong>Desa:</strong> ${escapeHTML(found.desa)}</p>
            <p><strong>Lokasi:</strong> ${escapeHTML(found.lokasi)}</p>
            <p><strong>Isi Aduan:</strong> ${escapeHTML(found.isi)}</p>
            ${found.bukti ? `<p><strong>Lampiran:</strong> ${escapeHTML(found.bukti)}</p>` : ""}
          </div>

          <div class="result-detail">
            <p><strong>Tanggapan:</strong></p>
            <p>${escapeHTML(found.tanggapan || "Belum ada tanggapan.")}</p>
          </div>
        `;
        trackingResult.classList.remove("hidden");
      }
    });
  }
});
