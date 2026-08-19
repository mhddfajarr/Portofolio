/**
 * script.js
 * Semua interaksi UI. Dijalankan setelah sections:ready dikirim oleh loader.js.
 * AOS dan Swiper sudah diinit di loader.js – tidak perlu diinit di sini lagi.
 */

document.addEventListener("sections:ready", () => {
  // ── Navbar scroll effect ──────────────────────────────────────
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    });
  }

  // ── Hamburger menu ────────────────────────────────────────────
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("hamburger-active");
      mobileMenu.classList.toggle("hidden");
    });
  }

  // ── Active nav link on scroll ─────────────────────────────────
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 100) current = s.id;
    });
    navLinks.forEach((l) => {
      l.classList.remove("text-amber-400");
      if (l.getAttribute("href") === "#" + current) {
        l.classList.add("text-amber-400");
      }
    });
  });

  // ── Contact form ──────────────────────────────────────────────
  const contactForm = document.getElementById("contact-form");
  const loader = document.querySelector(".loader");

  if (contactForm && loader) {
    loader.style.display = "none";

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      loader.style.display = "block";

      fetch(e.target.action, {
        method: "POST",
        body: new FormData(contactForm),
        mode: "no-cors",
      })
        .then(() => {
          loader.style.display = "none";
          window.location.href = "/thankYou.html";
        })
        .catch(() => {
          loader.style.display = "none";
          alert("An error occurred. Please try again.");
        });
    });
  }
});

// ── closeMobileMenu – dipanggil inline dari navbar.html ────────────
// Harus di scope global karena dipakai di onclick="closeMobileMenu()"
function closeMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");
  if (hamburger) hamburger.classList.remove("hamburger-active");
  if (mobileMenu) mobileMenu.classList.add("hidden");
}
