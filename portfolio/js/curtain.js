// ---- Foto About: tirai terbuka dari bawah ke atas ----
const curtain = document.querySelector(".curtain");
new IntersectionObserver((entries, obs) => {
  if (entries[0].isIntersecting) {
    curtain.classList.add("in");
    obs.disconnect();
  }
}, { threshold: 0.25 }).observe(curtain.parentElement);
