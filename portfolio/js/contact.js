// ---- Form kontak: buka aplikasi email dengan pesan terisi ----
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("cName").value;
  const email = document.getElementById("cEmail").value;
  const msg = document.getElementById("cMsg").value;
  const body = encodeURIComponent(msg + "\n\n— " + name + " (" + email + ")");
  window.location.href = "mailto:angga@example.com?subject=" + encodeURIComponent("Pesan dari " + name) + "&body=" + body;
});
