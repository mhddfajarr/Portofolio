/**
 * loader.js
 * Fetch setiap section HTML dari src/sections/ lalu inject ke mount point-nya.
 * Setelah semua section selesai dimuat, jalankan inisialisasi (AOS, Swiper, dll).
 */

const sections = [
  { id: "section-navbar", file: "src/sections/navbar.html" },
  { id: "section-hero", file: "src/sections/hero.html" },
  { id: "section-about", file: "src/sections/about.html" },
  { id: "section-experience", file: "src/sections/experience.html" },
  { id: "section-certificate", file: "src/sections/certificate.html" },
  { id: "section-portfolio", file: "src/sections/portfolio.html" },
  { id: "section-contact", file: "src/sections/contact.html" },
  { id: "section-footer", file: "src/sections/footer.html" },
];

/**
 * Fetch satu file HTML dan inject ke elemen dengan id yang sesuai.
 * @param {{ id: string, file: string }} section
 * @returns {Promise<void>}
 */
async function loadSection({ id, file }) {
  const el = document.getElementById(id);
  if (!el) return;
  try {
    const res = await fetch(file);
    if (!res.ok) throw new Error(`HTTP ${res.status} – ${file}`);
    el.innerHTML = await res.text();
  } catch (err) {
    console.error(`[loader] Gagal memuat ${file}:`, err);
  }
}

/**
 * Load semua section secara berurutan, lalu panggil onReady().
 */
async function loadAllSections() {
  // Load secara paralel agar lebih cepat
  await Promise.all(sections.map(loadSection));
  onReady();
}

/**
 * Dipanggil setelah semua section selesai di-inject ke DOM.
 * Inisialisasi library yang bergantung pada DOM (AOS, Swiper).
 */
function onReady() {
  // AOS – scroll animation
  if (typeof AOS !== "undefined") {
    AOS.init({ duration: 700, once: true, offset: 80 });
  }

  // Swiper – certificate slider
  if (typeof Swiper !== "undefined") {
    new Swiper(".cert-swiper", {
      slidesPerView: 1,
      spaceBetween: 24,
      grabCursor: true,
      navigation: {
        nextEl: ".cert-next",
        prevEl: ".cert-prev",
      },
      pagination: {
        el: ".cert-pagination",
        clickable: true,
      },
      breakpoints: {
        640: { slidesPerView: 1.4 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 2.5 },
      },
    });
  }

  // Dispatch custom event agar script.js tahu DOM sudah siap
  document.dispatchEvent(new Event("sections:ready"));
}

// Mulai proses load
loadAllSections();
