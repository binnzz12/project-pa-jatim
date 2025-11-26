# 📘 Document Overview — Sistem Website Project Akhirat Jatim

Website **Project Akhirat Jatim** adalah platform digital modern yang berfungsi sebagai:

* **Portal berita**
* **Database portofolio**
* **Informasi kegiatan**
* **Platform publikasi untuk developer**

Menggunakan konsep **dark futuristik**, website memadukan warna hitam–biru dengan elemen bercahaya (glow), sehingga terasa profesional, modern, dan konsisten pada setiap halaman.

Pembaharuan terbaru bertujuan meningkatkan estetika visual, memperbaiki struktur, dan memastikan seluruh fitur bekerja normal tanpa mengganggu komponen React yang berjalan di belakang halaman.

---

# 🎨 1. Pembaruan Visual Utama Website

## 🌌 1.1 Background Hitam Diganti Menjadi Gambar

Area hitam pada hero section dan beberapa bagian sebelumnya menggunakan warna solid kini diganti menjadi **foto background**, yaitu:

📌 **Background baru:**
`https://image2url.com/images/1763880257433-cc230414-1432-4327-822b-cc41a5236681.jpeg`

### Properti visual background:

* Mode full cover (menyesuaikan semua jenis layar)
* Tidak mengganggu teks
* Tidak mengubah navbar biru
* Tidak mengubah footer biru
* Tidak mengubah card konten
* Tidak mengubah tombol berwarna biru
* Tidak di-blur, mengikuti permintaan pengguna
* Tetap menjaga keterbacaan teks melalui overlay gelap halus

> Background hanya menggantikan area hitam untuk menjaga branding biru tetap dominan.

---

## 🟦 1.2 Warna Biru Tetap Dipertahankan

Seluruh elemen biru **tidak diubah sama sekali**, termasuk:

* Navbar (dark blue)
* Footer
* Card berita
* Garis pemisah
* Tombol
* Aksen glowing biru

Tujuan: Menjaga identitas visual yang sudah kuat.

---

## 🖼️ 1.3 Logo Navbar Diubah

Logo di pojok kiri navbar kini menggunakan logo baru:

📌 **Logo baru:**
`https://image2url.com/images/1763882492963-e2c16863-53d4-4ffb-ba24-f97ea0024872.png`

Logo diatur agar:

* ukuran proporsional (±50px)
* tidak pecah
* diletakkan di kiri teks "Project Akhirat Jatim"
* tetap sinkron dengan tema gelap

---

# 🧩 2. Integrasi Dengan Komponen React (Berfungsi Normal)

Walaupun index.html diperbarui, semua komponen React **tetap berjalan tanpa perubahan struktur**, yaitu:

* `Header.js`
* `HeroSection.js`
* `NewsPreview.js`
* `PortfolioPreview.js`
* `Footer.js`
* `app.js`

Ini memastikan bahwa:

✔ Sistem berita tetap bisa mengambil data
✔ Tombol navigasi bekerja normal
✔ Hero section tetap ter-render
✔ Komponen berita berjalan dengan filter kategori
✔ Portofolio tampil seperti semula
✔ Footer memuat tautan sosial media

Tidak ada fungsi React yang hilang atau terganggu.

---

# ⚙️ 3. Fitur-Fitur Website (Semua Tetap Berfungsi Normal)

Berikut daftar fitur inti yang sudah ada dan tetap berjalan normal setelah pembaruan:

---

## 📰 3.1 Sistem Berita (News System)

Fitur yang sudah berfungsi:

✔ Menampilkan berita terbaru
✔ Menampilkan kategori (Semua, Teknologi, Pendidikan, Sosial, Opini)
✔ Tombol "Baca Selengkapnya" menuju halaman detail (link sudah tersedia)
✔ Gambar, judul, tanggal, dan deskripsi pendek otomatis tampil dari data

Fitur opsional (bisa disiapkan untuk developer):

✔ Input berita
✔ Upload gambar
✔ Edit & hapus berita
✔ Filter kategori otomatis

---

## 📁 3.2 Sistem Portofolio

✔ Menampilkan proyek–proyek yang telah disusun
✔ Setiap portofolio bisa berisi gambar, deskripsi, dan tanggal
✔ Tombol melihat detail portofolio
✔ Desain card biru futuristik

---

## 📅 3.3 Sistem Jadwal Kegiatan (Untuk Developer Khusus)

Developer dapat:

✔ Menambah jadwal kegiatan
✔ Menentukan **tanggal** & **jam**
✔ Menambah deskripsi kegiatan
✔ Memuat daftar kegiatan dalam format timeline

---

## 📱 3.4 Responsiveness (Mobile Friendly)

Fitur yang berfungsi:

✔ Navbar responsif
✔ Grid berita responsif
✔ Hero text menyesuaikan layar smartphone
✔ Gambar background full responsive
✔ Tombol & font menyesuaikan ukuran layar

---

## 🌐 3.5 SEO & Social Tag System

Website sudah dilengkapi dengan:

✔ Meta description
✔ Meta keywords
✔ OpenGraph (untuk Instagram/Facebook)
✔ Twitter card

Ini memastikan website tampil bagus saat dibagikan di media sosial.

---

# 🛠️ 4. Struktur HTML Setelah Perubahan

Perubahan dilakukan dengan prinsip:

* Tidak mengganggu React
* Menambah kelas untuk background & logo
* Menjaga kompatibilitas Tailwind
* Tidak merubah script, hanya visual

Modifikasi HTML mencakup:

* Penambahan CSS custom background image
* Penyesuaian class logo
* Overlay gelap untuk keterbacaan teks
* Mempertahankan semua struktur original

---

## 🎯 5. Ringkasan Perubahan yang Dilakukan

| Elemen             | Status          | Keterangan                        |
| ------------------ | --------------- | --------------------------------- |
| Background hitam   | ✔ Diubah        | Diganti menjadi gambar full-cover |
| Background biru    | ❌ Tidak diubah  | Tetap sesuai desain               |
| Logo kiri navbar   | ✔ Diubah        | Diganti logo PNG baru             |
| Komponen React     | ❌ Tidak diubah  | Tetap berjalan normal             |
| Warna utama (biru) | ✔ Dipertahankan | Tidak ada perubahan               |
| Efek dan shadow    | Tetap           | Menyesuaikan style lama           |

---

## 📋 6. Teknologi yang Digunakan

- **React 18**: Framework JavaScript untuk membangun user interface
- **TailwindCSS**: Framework CSS untuk styling yang modern dan responsif
- **Lucide Icons**: Library icon untuk elemen visual
- **CSS Custom Properties**: Untuk tema dan variabel warna yang konsisten

---

# 🎯 Kesimpulan

Desain baru website Project Akhirat Jatim kini:

✔ Lebih estetis
✔ Menggunakan background foto profesional
✔ Logo baru lebih jelas dan futuristik
✔ Elemen biru tetap dipertahankan
✔ Semua fitur bekerja normal
✔ Tidak ada komponen React yang terganggu
✔ Struktur HTML aman dan stabil
✔ Mendukung SEO dan media sosial
✔ Tampilan mobile maupun desktop tetap optimal

---

*Dokumentasi ini dibuat pada: 24 November 2025*
*Versi Website: 1.0*
*Project Akhirat Jatim © 2025*