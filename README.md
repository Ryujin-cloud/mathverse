# MATHVERSE — Mathematics Learning System

MATHVERSE adalah platform belajar matematika modular dari SD hingga perguruan tinggi.

## Menjalankan proyek

Karena aplikasi menggunakan JavaScript ES Modules, jalankan melalui local web server (jangan membuka `index.html` dengan `file://`). Cara termudah:

- VS Code: gunakan ekstensi Live Server, lalu buka `index.html`.
- Python: dari folder proyek jalankan `python -m http.server 8000`, lalu buka `http://localhost:8000`.
- GitHub Pages: unggah seluruh isi folder proyek ke repository dan aktifkan Pages dari branch utama, folder root.

## Fase 1 yang tersedia

- Application shell dan navigasi hash-based.
- Dashboard responsif.
- Tema gelap dan terang yang tersimpan.
- Sidebar desktop dan menu mobile.
- Storage service dengan namespace `mathverse:`.
- Core config, state, event bus, dan router.
- Placeholder untuk modul yang akan dibangun berikutnya.

## Struktur

- `src/core`: konfigurasi, state, event bus, router.
- `src/modules`: fitur berdasarkan domain.
- `src/services`: akses penyimpanan dan layanan data.
- `assets/css`: token desain, reset, layout, komponen, responsif.
- `data`: sumber data kurikulum, materi, soal, dan rumus.
- `docs`: keputusan arsitektur dan kontrak modul.

## Prinsip pengembangan

1. Modul tidak memanipulasi DOM milik modul lain.
2. Modul mengakses penyimpanan hanya melalui service.
3. Navigasi dilakukan melalui router.
4. Data kurikulum dan soal dipisahkan dari tampilan.
5. Jangan menyimpan secret/API key di frontend.

Versi: 1.0.0 — Foundation Edition.
