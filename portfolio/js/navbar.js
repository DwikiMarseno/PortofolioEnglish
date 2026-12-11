// ---- Navbar: aktifkan link yang diklik ----
const navLinks = document.querySelectorAll(".nav-links a");
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    if (link.getAttribute("href") === "#") e.preventDefault();
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
  });
});

// ---- Navbar mobile toggle ----
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  navToggle.classList.toggle("open");
});

document.addEventListener("click", (e) => {
  if (!navMenu.classList.contains("open")) return;
  if (!e.target.closest(".navbar")) {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navMenu.classList.contains("open")) {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
  }
});

// ---- Scrollspy: tandai menu sesuai section yang tampil ----
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((l) => {
      l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id);
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section[id]").forEach((sec) => spy.observe(sec));
