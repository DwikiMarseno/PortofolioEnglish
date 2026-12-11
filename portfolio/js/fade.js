// ---- Fade-in teks About saat di-scroll ----
const fadeEls = document.querySelectorAll(".about-copy > *, [data-fade]");
fadeEls.forEach((el) => el.classList.add("fade"));
const fadeObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      fadeObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
fadeEls.forEach((el) => {
  const idx = Array.from(el.parentElement.children).indexOf(el);
  el.style.transitionDelay = (idx % 4) * 90 + "ms";
  fadeObs.observe(el);
});
