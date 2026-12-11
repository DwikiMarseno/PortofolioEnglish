// ---- Carousel project ----
(() => {
  const stage = document.querySelector(".carousel-stage");
  const slides = Array.from(stage.querySelectorAll(".project-card"));
  const dots = Array.from(document.querySelectorAll(".car-dots button"));
  const n = slides.length, half = Math.floor(n / 2);
  const DX = [0, 0.8, 1.38], SC = [1, 0.85, 0.72], DIM = [0, 0.4, 0.7];
  let active = 0;

  function render() {
    const w = slides[0].offsetWidth;
    slides.forEach((el, i) => {
      const o = ((i - active + n + half) % n) - half;
      const absO = Math.abs(o);
      const a = Math.min(absO, 2);
      el.style.transform = `translateX(${Math.sign(o) * DX[a] * w}px) scale(${SC[a]})`;
      el.style.setProperty("--dim", DIM[a]);
      el.style.opacity = absO > 2 ? "0" : "1";
      el.style.pointerEvents = absO > 2 ? "none" : "";
      el.style.zIndex = 5 - a;
      el.classList.toggle("active", o === 0);
      el.setAttribute("aria-hidden", o === 0 ? "false" : "true");
    });
    dots.forEach((d, i) => d.classList.toggle("on", i === active));
  }
  const go = (i) => { active = (i + n) % n; render(); };

  document.querySelector(".car-next").addEventListener("click", () => go(active + 1));
  document.querySelector(".car-prev").addEventListener("click", () => go(active - 1));
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  slides.forEach((el, i) => el.addEventListener("click", () => { if (i !== active) go(i); }));

  // swipe di layar sentuh / drag
  let startX = null;
  stage.addEventListener("pointerdown", (e) => { startX = e.clientX; });
  stage.addEventListener("pointercancel", () => { startX = null; });
  stage.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX; startX = null;
    if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
  });
  document.addEventListener("keydown", (e) => {
    const r = stage.getBoundingClientRect();
    if (r.top > innerHeight || r.bottom < 0) return;
    if (e.key === "ArrowRight") go(active + 1);
    if (e.key === "ArrowLeft") go(active - 1);
  });
  window.addEventListener("resize", render);
  render();
})();
