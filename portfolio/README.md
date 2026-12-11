# Portofolio Pembelajaran Bahasa Inggris — Dwiki Marseno

Portofolio digital untuk tugas mata kuliah Bahasa Inggris Semester 3 (D3 Teknik Informatika, Politeknik Negeri Indramayu).

## Cara Buka Lokal
Jalankan server lokal atau buka `index.html` di browser.

## Deploy ke Vercel
- **Jika repo GitHub / folder root adalah `Portfolio 1`:** file `vercel.json` di root sudah dikonfigurasi (`"framework": null`, `"buildCommand": null`, `"outputDirectory": "portfolio"`), sehingga bisa langsung di-deploy tanpa setting tambahan.
- **Jika upload/Root Directory langsung diarahkan ke folder `portfolio/`:** Vercel akan langsung melayani `index.html` dan seluruh aset di dalamnya secara otomatis.

## Struktur
```
portfolio/
├── index.html          # Navbar, Hero, About Me, Pembelajaran Pilihan, Dokumen (PDF & Word), Bukti Post-Test, Modal Reader, Footer
├── css/
│   ├── base.css        # Variabel warna, reset, style body
│   ├── navbar.css
│   ├── hero.css
│   ├── animations.css
│   ├── about.css
│   ├── sections.css    # Style bersama antar section
│   ├── project.css     # Carousel Pembelajaran Pilihan, Dokumen PDF/Word, Grid Bukti Post-Test, Modal Reader
│   ├── footer.css
│   └── responsive.css  # Media query mobile & tablet
├── js/
│   ├── navbar.js       # Menu aktif, toggle mobile, scrollspy
│   ├── fade.js         # Animasi fade-in saat scroll
│   ├── carousel.js     # Carousel Pembelajaran Pilihan
│   ├── curtain.js      # Efek tirai foto About Me
│   ├── lightbox.js     # Preview screenshot post-test & reader modal PDF/Word
│   └── typewriter.js   # Teks berganti di Hero
└── images/
    ├── hero porter.jpeg
    ├── about.jpeg
    └── pembelajaran/   # 11 screenshot post-test, slide PDF, dan makalah Academic Writing
```
