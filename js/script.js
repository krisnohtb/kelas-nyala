/* ===========================================================
   Nama   : Krisno Hasmilu Hutabarat 
   NIM    : 240401010102
   Kelas  : IF201
   Matkul : Pemrograman Web 1 - UAS
   File   : script.js - interaksi JavaScript "Kelas Nyala"
   =========================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- Highlight nav aktif berdasarkan halaman saat ini ---------- */
  var currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  /* ---------- Toggle menu mobile ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      navLinks.classList.toggle("open");
    });
  }

  /* ---------- Filter kategori kursus + search (kursus.html) ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var courseRows = document.querySelectorAll("[data-category]");
  var searchInput = document.getElementById("searchKursus");

  function applyFilters() {
    var activeBtn = document.querySelector(".filter-btn.active");
    var activeCat = activeBtn ? activeBtn.getAttribute("data-filter") : "semua";
    var keyword = searchInput ? searchInput.value.trim().toLowerCase() : "";

    courseRows.forEach(function (row) {
      var cat = row.getAttribute("data-category");
      var name = row.getAttribute("data-name")
        ? row.getAttribute("data-name").toLowerCase()
        : "";
      var matchCat = activeCat === "semua" || cat === activeCat;
      var matchSearch = keyword === "" || name.indexOf(keyword) !== -1;
      row.style.display = matchCat && matchSearch ? "" : "none";
    });
  }

  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");
        applyFilters();
      });
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  /* ---------- FAQ accordion (kontak.html) ---------- */
  var accordionItems = document.querySelectorAll(".accordion-item");
  accordionItems.forEach(function (item) {
    var trigger = item.querySelector(".accordion-trig");
    var panel = item.querySelector(".accordion-panel");
    trigger.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      accordionItems.forEach(function (i) {
        i.classList.remove("open");
        i.querySelector(".accordion-panel").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  /* ---------- Validasi form pendaftaran (daftar.html) ---------- */
  var regForm = document.getElementById("formDaftar");
  if (regForm) {
    regForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;

      var nama = document.getElementById("nama");
      var email = document.getElementById("email");
      var telp = document.getElementById("telp");
      var kursus = document.getElementById("pilihKursus");
      var setuju = document.getElementById("setuju");

      function showError(input, condition) {
        var errEl = document.getElementById(input.id + "Error");
        if (condition) {
          errEl.classList.add("show");
          input.style.borderColor = "#C0392B";
          valid = false;
        } else {
          errEl.classList.remove("show");
          input.style.borderColor = "";
        }
      }

      showError(nama, nama.value.trim().length < 3);
      showError(email, !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
      showError(telp, !/^[0-9+ ]{9,15}$/.test(telp.value.trim()));
      showError(kursus, kursus.value === "");

      var setujuError = document.getElementById("setujuError");
      if (!setuju.checked) {
        setujuError.classList.add("show");
        valid = false;
      } else {
        setujuError.classList.remove("show");
      }

      var msg = document.getElementById("formMsg");
      if (valid) {
        msg.textContent =
          "Pendaftaran berhasil dikirim! Tim kami akan menghubungi " +
          nama.value.trim() +
          " melalui email dalam 1x24 jam.";
        msg.classList.add("show");
        regForm.reset();
        window.scrollTo({ top: msg.offsetTop - 100, behavior: "smooth" });
      } else {
        msg.classList.remove("show");
      }
    });
  }

  /* ---------- Validasi form kontak (kontak.html) ---------- */
  var contactForm = document.getElementById("formKontak");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var pesan = document.getElementById("pesan");
      var namaKontak = document.getElementById("namaKontak");
      var emailKontak = document.getElementById("emailKontak");
      var valid = true;

      function toggle(input, condition) {
        var errEl = document.getElementById(input.id + "Error");
        if (condition) {
          errEl.classList.add("show");
          valid = false;
        } else {
          errEl.classList.remove("show");
        }
      }

      toggle(namaKontak, namaKontak.value.trim() === "");
      toggle(
        emailKontak,
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailKontak.value.trim()),
      );
      toggle(pesan, pesan.value.trim().length < 10);

      var msg = document.getElementById("kontakMsg");
      if (valid) {
        msg.textContent = "Terima kasih, pesan Anda sudah kami terima!";
        msg.classList.add("show");
        contactForm.reset();
      } else {
        msg.classList.remove("show");
      }
    });
  }

  /* ---------- Tahun berjalan di footer ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Reveal animasi saat scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
});
