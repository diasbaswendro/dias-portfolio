# Dias Ery Baswendro — Geospatial & Data Portfolio (v4)

Arsitektur hybrid **Flask + React 18 + JS + CSS + HTML5** dengan peta interaktif **OpenFreeMap** (MapLibre GL JS), header **autohide on scroll**, tampilan editorial non-AI, dan bundle `dist/` yang siap langsung di-deploy ke **Cloudflare Pages**.

## Perubahan Utama (v4)
1. **Peta Karier Terhubung ke OpenFreeMap (`tiles.openfreemap.org`)**:
   - Menggunakan MapLibre GL JS v4 + 3 gaya vektor OpenFreeMap (`Positron`, `Liberty`, `Bright`).
   - Menampilkan **6 lokasi kerja** diurutkan secara kronologis dari **terlama → terbaru** (`2011 HERE Technologies` → `2014 APRIL Riau` → `2017 DSSP Jakarta` → `2018 BIG Cibinong` → `2021 Grab Jakarta` → `2026 PT Terra Link Technologies`).
   - Lengkap dengan garis rute lengkung antar kota, kontrol **Putar Urutan**, **Sebelumnya/Berikutnya**, **Lihat Semua**, dan **Fokus Jabodetabek**.
   - Menghapus tampilan *Master POI Cluster*, *Passive Extraction*, *Auto-QC Pipeline*, dan pin *AngelHack* dari peta.
2. **Menghapus Angka `4.5M+` POI**:
   - Angka `4.5M+` / `4,500,000+` dihapus total dari metrik, deskripsi proyek, diagram alur, dan ilustrasi.
   - Diganti secara proporsional dengan **`30M+` Record POI Dikelola** (skala ekosistem peta nasional & regional, selaras dengan pengalaman di GrabMaps).
3. **Header Autohide on Scroll**:
   - Header otomatis sembunyi ke atas saat user menggulir ke bawah dan langsung muncul kembali saat menggulir ke atas.
   - Tetap terlihat ketika menu mobile terbuka, saat berada di paling atas halaman, atau ketika menerima fokus keyboard.
   - Dilengkapi indikator tipis progres baca di tepi bawah header.
4. **Desain Editorial Kartografi (Bukan Template Neon AI)**:
   - Default **Light Mode** bergaya atlas/kertas arsip hangat (`#F6F4EF`), aksen hijau pinus kartografi (`#0E5A47`), terracotta survei (`#B85A1B`), dan biru hidrografi (`#1E4B7A`).
   - **Dark Mode** matte basalt (`#0E1113`) dengan filter kanvas peta otomatis agar tile `Positron` berubah gelap namun pin dan label tetap tajam.
   - Tipografi `Plus Jakarta Sans` + aksen editorial `Newsreader` italic + `Inter` + `IBM Plex Mono`.

## Struktur Proyek
```text
dias-baswendro-portfolio-v4/
├── app.py                     # Server Flask + REST API (/api/portfolio, /api/timeline, /api/projects, /api/contact)
├── requirements.txt           # Dependensi Python (Flask, flask-cors, gunicorn)
├── run_local.bat              # Launcher 1-klik Windows
├── run_local.sh               # Launcher Linux / macOS
├── wrangler.toml              # Konfigurasi Cloudflare Pages
├── data/portfolio.json        # Sumber data tunggal (ID/EN + koordinat karier)
├── scripts/sync_data.py       # Sinkronisasi data/portfolio.json -> dist/assets/js/data.js
├── functions/api/             # Cloudflare Pages Functions (opsional)
│   ├── contact.js             # Endpoint form pesan (Resend optional / fallback mailto)
│   └── portfolio.js           # Endpoint status edge runtime
└── dist/                      # Bundle siap deploy langsung ke Cloudflare Pages & dilayani Flask
    ├── index.html
    ├── favicon.svg
    ├── _headers
    ├── _redirects
    └── assets/
        ├── css/styles.css
        └── js/{data,icons,visuals,career-map,app}.js
```

## Cara 1 — Menjalankan Lokal dengan Flask
- **Windows:** klik ganda `run_local.bat` → otomatis membuka `http://127.0.0.1:5050`.
- **Linux / macOS:**
  ```bash
  chmod +x run_local.sh
  ./run_local.sh
  ```
- Endpoint API lokal:
  - `GET /api/health`
  - `GET /api/portfolio?lang=id` (atau `en`)
  - `GET /api/timeline?order=asc` (default terlama → terbaru)
  - `GET /api/projects?lang=id&category=AI%20%2F%20OCR`
  - `POST /api/contact` (menyimpan log lokal di `instance/inquiries.jsonl`)

## Cara 2 — Deploy ke Cloudflare Pages (Gratis & Cepat)
Folder `dist/` sudah dalam kondisi **siap tayang (pre-compiled tanpa build step Node/Babel)**:
1. **Direct Upload (Paling Cepat):** Buka Cloudflare Dashboard → *Workers & Pages* → *Create* → *Pages* → *Upload assets* → unggah isi folder `dist/`.
2. **Wrangler CLI:**
   ```bash
   npx wrangler pages deploy dist --project-name=dias-baswendro-portfolio
   ```
3. **Git Repository:**
   - Framework preset: `None`
   - Build command: *(kosongkan)*
   - Build output directory: `dist`
4. **Opsional Relay Email di Cloudflare:** Tambahkan secret `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, dan `CONTACT_FROM_EMAIL` di menu *Settings → Environment variables*. Bila tidak disetel, form kontak otomatis membuka draf email `mailto:` pengguna dengan rapi.

## Mengubah Konten & Koordinat
Edit `data/portfolio.json`, lalu jalankan:
```bash
python scripts/sync_data.py
```
Kedua mode (Flask API dan static Cloudflare `dist/`) otomatis tetap sinkron.
