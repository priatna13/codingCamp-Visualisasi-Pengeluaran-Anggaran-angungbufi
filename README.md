# Visualisasi Pengeluaran & Anggaran

Aplikasi web untuk melacak pengeluaran harian dengan visualisasi data yang interaktif. Dibangun dengan HTML, CSS, dan JavaScript murni.

## 🚀 Fitur Utama (MVP)

### ✅ Formulir Masukan
- Kolom input: Nama Barang, Jumlah, Kategori (Makanan, Transportasi, Hiburan)
- Validasi form untuk memastikan semua kolom terisi
- Tambah transaksi ke daftar saat dikirim

### ✅ Daftar Transaksi
- Menampilkan semua item yang ditambahkan dengan kemampuan scroll
- Menampilkan nama, jumlah, dan kategori setiap transaksi
- Kemampuan untuk menghapus item

### ✅ Saldo Total
- Menampilkan saldo total di bagian atas halaman
- Pembaruan otomatis saat item ditambahkan atau dihapus

### ✅ Bagan Visual
- Diagram lingkaran (pie chart) yang menunjukkan distribusi pengeluaran berdasarkan kategori
- Grafik diperbarui secara otomatis saat data berubah
- Menggunakan Chart.js untuk visualisasi

## ✨ Fitur Tambahan (Tantangan Opsional)

### ✅ Tombol Pengalih Mode Gelap/Terang
- Toggle untuk beralih antara mode terang dan gelap
- Preferensi disimpan di localStorage

### ✅ Soroti Pengeluaran Melebihi Batas
- Set batas pengeluaran maksimal
- Notifikasi dan highlight visual saat batas terlampaui

### ✅ Kategori Kustom
- Tambahkan kategori pengeluaran kustom sesuai kebutuhan
- Kategori baru langsung tersedia di form dan chart

### ✅ Sortir Transaksi
- Sortir transaksi berdasarkan jumlah (asc/desc)
- Sortir transaksi berdasarkan kategori (asc/desc)

## 🛠️ Teknologi yang Digunakan

- **HTML5**: Struktur halaman web
- **CSS3**: Styling dengan variabel CSS, Flexbox, Grid
- **JavaScript ES6+**: Logika aplikasi dengan class-based OOP
- **Chart.js**: Library untuk visualisasi data
- **Font Awesome**: Ikon untuk UI
- **LocalStorage API**: Penyimpanan data di sisi klien

## 📁 Struktur Proyek

```
project/
├── index.html              # File HTML utama
├── css/
│   └── style.css          # Stylesheet utama
├── js/
│   └── app.js             # Logika aplikasi JavaScript
├── README.md              # Dokumentasi proyek
└── brief.md               # Spesifikasi proyek
```

## 🔧 Cara Menjalankan

1. Clone atau download proyek ini
2. Buka file `index.html` di browser web modern (Chrome, Firefox, Edge, Safari)
3. Tidak perlu instalasi atau server backend

## 📱 Responsif Design

Aplikasi dirancang untuk bekerja dengan baik di berbagai perangkat:
- Desktop (≥ 769px): Layout grid dua kolom
- Tablet (≤ 768px): Layout satu kolom
- Mobile: UI yang dioptimalkan untuk layar kecil

## 💾 Penyimpanan Data

Aplikasi menggunakan `localStorage` browser untuk menyimpan:
- Daftar transaksi
- Batas pengeluaran
- Kategori kustom
- Preferensi mode gelap

Data tetap tersimpan meskipun browser ditutup dan dibuka kembali.

## 🎨 Fitur UI/UX

1. **Animasi Halus**: Transisi dan animasi untuk interaksi pengguna
2. **Feedback Visual**: Notifikasi untuk setiap aksi
3. **Empty States**: UI yang informatif ketika belum ada data
4. **Scroll Bar Custom**: Scroll bar yang sesuai dengan tema
5. **Color Coding**: Warna berbeda untuk setiap kategori

## 🎯 Cara Menggunakan

1. **Tambahkan Transaksi**:
   - Isi nama barang, jumlah, dan pilih kategori
   - Klik "Tambah Transaksi"

2. **Kelola Transaksi**:
   - Hapus transaksi dengan tombol trash icon
   - Sortir dengan tombol "Sortir Jumlah" atau "Sortir Kategori"

3. **Gunakan Fitur Tambahan**:
   - Nyalakan/matikan mode gelap dengan toggle
   - Atur batas pengeluaran di fitur "Batas Pengeluaran"
   - Tambahkan kategori kustom di fitur "Kategori Kustom"

## 🔍 Validasi Form

- Semua field wajib diisi
- Jumlah harus berupa angka positif
- Validasi real-time dengan feedback

## 📊 Visualisasi Data

- Pie chart menunjukkan distribusi pengeluaran
- Ringkasan persentase di bawah chart
- Warna berbeda untuk setiap kategori
- Update otomatis saat data berubah

## 🌐 Kompatibilitas Browser

Browser modern yang mendukung:
- ES6+ JavaScript
- CSS Grid dan Flexbox
- LocalStorage API
- Chart.js

## 🚀 Deployment

Proyek dapat di-deploy ke:
- GitHub Pages
- Netlify
- Vercel
- Atau hosting static lainnya

## 📝 Lisensi

Proyek ini dibuat untuk tugas RevoU. Bebas digunakan untuk tujuan pembelajaran.

## 👨‍💻 Developer

Dibangun dengan ❤️ menggunakan teknologi web modern.

---
*"Track your expenses, visualize your budget, make better financial decisions."*