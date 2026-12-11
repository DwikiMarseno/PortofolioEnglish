// ---- Lightbox preview screenshot post-test & Document Reader Modal (PDF/Word) ----
(() => {
  const modal = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbTitle = document.getElementById("lbTitle");
  const lbScore = document.getElementById("lbScore");
  const lbClose = document.getElementById("lbClose");

  const docModal = document.getElementById("docModal");
  const docTitle = document.getElementById("docModalTitle");
  const docSub = document.getElementById("docModalSub");
  const docBody = document.getElementById("docModalBody");
  const docClose = document.getElementById("docModalClose");

  function openLightbox(trigger) {
    if (!modal) return;
    lbImg.src = trigger.dataset.lightbox;
    lbImg.alt = trigger.dataset.title || "Screenshot Post-Test";
    lbTitle.textContent = trigger.dataset.title || "Preview Post-Test";
    lbScore.textContent = trigger.dataset.score || "";
    lbScore.style.display = trigger.dataset.score ? "inline-block" : "none";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openDocModal(type) {
    if (!docModal) return;
    const tpl = document.getElementById(type === "pdf" ? "tplPdf" : "tplWord");
    if (!tpl) return;
    docTitle.textContent = type === "pdf"
      ? "Slide Presentasi: Academic Writing (PDF)"
      : "Makalah Academic Writing (Word .docx)";
    docSub.textContent = "Dwiki Marseno (2503099) & Dimas Prasetyo (2503100) • Polindra 2026";
    docBody.innerHTML = "";
    docBody.appendChild(tpl.content.cloneNode(true));
    docBody.scrollTop = 0;
    docModal.classList.add("open");
    docModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDocModal() {
    if (!docModal) return;
    docModal.classList.remove("open");
    docModal.setAttribute("aria-hidden", "true");
    docBody.innerHTML = "";
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn));
  });

  document.querySelectorAll("[data-doc]").forEach((btn) => {
    btn.addEventListener("click", () => openDocModal(btn.dataset.doc));
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) closeLightbox(); });

  if (docClose) docClose.addEventListener("click", closeDocModal);
  if (docModal) docModal.addEventListener("click", (e) => { if (e.target === docModal) closeDocModal(); });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (modal && modal.classList.contains("open")) closeLightbox();
    if (docModal && docModal.classList.contains("open")) closeDocModal();
  });
})();
