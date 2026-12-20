PATCH PORTOFOLIO — Dias Ery Baswendro (v4-fixed)
================================================

Cara Pakai (Tinggal Copy-Paste):
1. Ekstrak seluruh isi ZIP ini.
2. Copy dan Timpa (Replace / Overwrite) ke dalam folder root proyek portofolio
   (folder yang sama dengan `app.py`, `data/`, dan `dist/`).
3. Tidak perlu menjalankan build tool apa pun karena `dist/assets/js/data.js`
   sudah langsung disinkronkan dari `data/portfolio.json`.
   (Opsional: jalankan `python scripts/sync_data.py` jika nanti mengedit
   `data/portfolio.json` lagi.)
4. Jika memakai browser lokal / Cloudflare Pages, lakukan hard refresh
   (`Ctrl + Shift + R` di Windows/Linux atau `Cmd + Shift + R` di Mac) agar
   favicon dan CSS terbaru langsung tampil.

Daftar File yang Diubah / Ditambahkan:
- [BARU]   dist/assets/img/profile-dias.png       (Foto profil bulat transparan 512x512, crop seimbang)
- [BARU]   dist/assets/img/brand-logo.png         (Logo emblem burung hantu transparan 512x512 untuk header)
- [BARU]   dist/assets/img/brand-logo-full.png    (Aset cadangan logo lengkap + tulisan SOLUTION, transparan 512x512)
- [BARU]   dist/favicon.svg                       (Favicon vektor/tile putih sudut membulat + logo burung hantu)
- [BARU]   dist/favicon.ico                       (Favicon multi-size 16/32/48 px untuk kompatibilitas browser)
- [BARU]   dist/favicon-32x32.png                 (Favicon PNG 32x32 px)
- [BARU]   dist/favicon-16x16.png                 (Favicon PNG 16x16 px)
- [BARU]   dist/apple-touch-icon.png              (Ikon layar utama iOS/Apple 180x180 px, latar putih solid)
- [UBAH]   dist/index.html                        (Tag link favicon lengkap: .ico, .svg, 32x32, 16x16, apple-touch-icon)
- [UBAH]   dist/assets/js/app.js                  (Ganti inisial 'DB' di header dengan brand-logo.png & pasang foto profil bulat di atas Ringkasan Peran hero)
- [UBAH]   dist/assets/css/styles.css             (Styling logo header light/dark mode, ring foto profil hero dengan dashed compass ring, dan penyesuaian responsif nama lengkap)
- [UBAH]   data/portfolio.json                    (Ubah meta.shortBrand dari "Dias Baswendro" -> "Dias Ery Baswendro")
- [UBAH]   dist/assets/js/data.js                 (Hasil sinkronisasi dari data/portfolio.json)
- [UBAH]   app.py                                 (Log startup server disesuaikan ke "Dias Ery Baswendro")

Catatan:
- File `dist/assets/img/brand-logo.png` otomatis berubah menjadi putih saat
  pengunjung mengaktifkan Dark Mode (`filter: invert(1)`).
- Foto `dist/assets/img/profile-dias.png` sudah transparan murni (tanpa latar);
  efek lingkaran dan garis putus-putus dikontrol penuh lewat CSS `.hero-portrait-ring`.
- Identitas email (`dias_baswendro@yahoo.com`) dan URL LinkedIn tidak diubah.
