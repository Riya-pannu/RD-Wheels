// =========================
// RD Wheels — Smooth JS
// =========================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navbar = document.querySelector(".navbar");
const reveals = document.querySelectorAll(".reveal");

// Mobile menu
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });
}

// Navbar shadow + reveal on scroll
function handleScroll() {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  }

  reveals.forEach((item) => {
    const top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      item.classList.add("show");
    }
  });
}

window.addEventListener("scroll", handleScroll);
window.addEventListener("load", handleScroll);