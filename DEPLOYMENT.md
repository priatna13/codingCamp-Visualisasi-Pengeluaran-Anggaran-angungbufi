# Panduan Deployment GitHub Pages

## Langkah 1: Inisialisasi Git Repository

```bash
# Inisialisasi repository Git
git init

# Tambahkan semua file
git add .

# Buat commit pertama
git commit -m "Initial commit: Aplikasi Visualisasi Pengeluaran"

# Buat repository di GitHub
# Kunjungi: https://github.com/new
# Buat repository baru dengan nama yang diinginkan
```

## Langkah 2: Hubungkan dengan Remote Repository

```bash
# Tambahkan remote origin (ganti URL dengan repository Anda)
git remote add origin https://github.com/username/repository-name.git

# Push ke branch main
git branch -M main
git push -u origin main
```

## Langkah 3: Aktifkan GitHub Pages

1. Buka repository di GitHub
2. Klik tab **Settings**
3. Scroll ke bagian **Pages**
4. Di **Source**, pilih **Deploy from a branch**
5. Di **Branch**, pilih **main** dan folder **/(root)**
6. Klik **Save**

## Langkah 4: Akses Aplikasi

Setelah beberapa menit, aplikasi akan tersedia di:
```
https://username.github.io/repository-name/
```

## Alternatif Deployment Lainnya

### Netlify
1. Drag & drop folder proyek ke https://app.netlify.com/drop
2. Atau hubungkan repository GitHub

### Vercel
1. Import repository dari https://vercel.com/new
2. Deploy sebagai static site

## Verifikasi Deployment

Setelah deployment, pastikan:
1. Aplikasi dapat diakses via URL
2. Semua fitur berfungsi dengan baik
3. Responsif di berbagai device
4. Data tersimpan dengan baik (localStorage)

## Troubleshooting

### GitHub Pages Tidak Muncul
- Pastikan repository adalah public
- Tunggu 1-2 menit setelah save settings
- Refresh halaman GitHub Pages

### CSS/JS Tidak Terload
- Periksa path di file HTML
- Pastikan tidak ada error 404 di console browser
- Gunakan path relatif yang benar

### Aplikasi Tidak Responsif
- Pastikan viewport meta tag ada di HTML
- Test di berbagai ukuran layar
- Gunakan developer tools untuk debug

## Catatan Penting

1. GitHub Pages hanya untuk static files
2. LocalStorage bekerja di semua browser modern
3. Aplikasi tidak memerlukan backend server
4. Semua data disimpan di browser pengguna

## Update Aplikasi

Untuk update aplikasi:
```bash
# Lakukan perubahan
git add .
git commit -m "Update: deskripsi perubahan"
git push origin main
```

GitHub Pages akan otomatis rebuild dengan perubahan terbaru.