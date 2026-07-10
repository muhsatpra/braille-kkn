# 🔵 BrailleKKN

Platform Pembelajaran Huruf Braille untuk Pembekalan Mahasiswa KKN.

## Cara Deploy ke Vercel (Langkah Demi Langkah)

### Langkah 1 — Install Node.js
Kalau belum punya, download di: https://nodejs.org (pilih versi LTS)

### Langkah 2 — Install Tailwind CSS (opsional, sudah pakai inline style)
Proyek ini sudah pakai inline CSS jadi langsung bisa jalan tanpa Tailwind.

### Langkah 3 — Jalankan di komputer lokal dulu
```bash
# Buka terminal/cmd, masuk ke folder proyek
cd braille-kkn

# Install semua dependensi
npm install

# Jalankan di browser (http://localhost:3000)
npm start
```

### Langkah 4 — Upload ke GitHub
1. Buat akun di https://github.com (gratis)
2. Klik tombol "New repository"
3. Nama repo: `braille-kkn`
4. Klik "Create repository"
5. Jalankan perintah ini di terminal:
   ```bash
   git init
   git add .
   git commit -m "first commit: BrailleKKN app"
   git branch -M main
   git remote add origin https://github.com/NAMA_KAMU/braille-kkn.git
   git push -u origin main
   ```

### Langkah 5 — Deploy ke Vercel (GRATIS!)
1. Buka https://vercel.com dan daftar pakai akun GitHub
2. Klik tombol "New Project"
3. Pilih repo `braille-kkn` yang sudah di-upload
4. Klik "Deploy" — selesai!
5. Vercel akan kasih URL seperti: `https://braille-kkn.vercel.app`

### Setiap update:
```bash
git add .
git commit -m "update: deskripsi perubahan"
git push
```
Vercel otomatis deploy ulang setiap kali push!

## Fitur
- ✅ Alfabet Braille A–Z (visual jelas)
- ✅ Angka Braille 0–9
- ✅ Simulator Interaktif (klik titik)
- ✅ Kuis Identifikasi Huruf
- ✅ Transliterasi Teks ke Braille
- ✅ Progress Tracker
- ✅ Panduan KKN
- ✅ Panduan Mengajarkan Braille
- ✅ Login/Register (simpan di browser)
- ✅ Mode High Contrast & Font Besar
- ✅ Unduh Laporan Progres (.txt)
