// ---- Typewriter: informasi mahasiswa & pembelajaran ----
const roles = ["D3 Teknik Informatika", "Semester 3 • Kelas TI 2A", "English Portfolio"];
const roleEl = document.getElementById("roleText");
let roleIndex = 0;
let charIndex = roles[0].length - 1;
let deleting = false;

function typeRole() {
  const current = roles[roleIndex];
  let delay;
  if (!deleting) {
    charIndex++;
    roleEl.textContent = current.slice(0, charIndex);
    if (charIndex >= current.length) {
      deleting = true;
      delay = 1800; // jeda saat teks penuh
    } else {
      delay = 95; // kecepatan mengetik
    }
  } else {
    charIndex--;
    roleEl.textContent = current.slice(0, charIndex);
    if (charIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350; // jeda sebelum kata baru
    } else {
      delay = 40; // kecepatan menghapus
    }
  }
  setTimeout(typeRole, delay);
}
setTimeout(typeRole, 1500);
