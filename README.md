# Website Ucapan Ulang Tahun 🎂

Website ucapan ulang tahun yang simpel, estetik, dan responsif. Dibuat dengan HTML, CSS, dan JavaScript murni.

## Fitur
-   ✨ Desain Glassmorphism yang modern dan premium
-   🎉 Animasi Confetti yang meriah
-   🎵 Background music dengan kontrol play/pause
-   💬 Form untuk menulis wish yang akan terbang di layar
-   🎮 Tombol "nyeselin" yang kabur sebelum bisa diklik
-   📱 Responsif (tampilan bagus di HP dan Laptop)

## Cara Menambahkan Musik

1. **Download audio dari TikTok**:
   - Buka link TikTok: https://www.tiktok.com/@rasdinko/video/7343893999448575237
   - Gunakan situs seperti **snaptik.app** atau **tikmate.app** untuk download
   - Pilih "Download MP3" atau "Download Audio Only"

2. **Simpan file audio**:
   - Rename file yang didownload menjadi `birthday-song.mp3`
   - Pindahkan ke folder `c:\laragon\www\retul\`
   - Pastikan nama file PERSIS: `birthday-song.mp3`

3. **Refresh browser** dan musik akan otomatis play!

## Cara Upload ke Vercel (Gratis)

### Opsi 1: Via GitHub (Direkomendasikan)
1.  Buat repository baru di [GitHub](https://github.com).
2.  Upload semua file (`index.html`, `style.css`, `script.js`, `birthday-image.jpg`, `birthday-song.mp3`) ke repository tersebut.
3.  Buka [Vercel](https://vercel.com), login, dan klik **"Add New Project"**.
4.  Pilih **"Import"** pada repository GitHub yang baru dibuat.
5.  Klik **"Deploy"**. Selesai!

### Opsi 2: Via Vercel CLI
Jika Anda sudah menginstall Node.js:
1.  Buka terminal di folder ini.
2.  Ketik perintah:
    ```bash
    npx vercel
    ```
3.  Ikuti instruksi (tekan Enter untuk pilihan default).
4.  Website akan langsung online!

## Mengganti Gambar & Teks
-   **Gambar**: Ganti file `birthday-image.jpg` dengan foto pilihanmu (pastikan namanya tetap sama atau ubah di `index.html`).
-   **Teks**: Buka `index.html` dan edit bagian kata-kata di dalam tag `<p>` atau `<h1>`.
-   **Musik**: Ganti file `birthday-song.mp3` dengan lagu pilihanmu (format MP3).

## Kontrol Musik
- Tombol musik ada di pojok kanan atas (🔊)
- Klik untuk play/pause
- Musik akan otomatis loop (berulang)
- Jika musik tidak play otomatis, klik tombol musiknya

## Troubleshooting
- **Musik tidak muncul**: Pastikan file `birthday-song.mp3` ada di folder yang sama dengan `index.html`
- **Gambar tidak muncul**: Pastikan file `birthday-image.jpg` ada dan nama file benar
- **Website tidak bisa dibuka**: Pastikan semua file ada di folder yang sama
