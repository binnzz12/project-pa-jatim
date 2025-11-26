# 🔐 Sistem Login Admin Developer – Project Akhirat Jatim

## Overview
Sistem admin memungkinkan developer resmi mengelola seluruh konten website termasuk berita, portofolio, dan jadwal kegiatan.

## Kredensial Admin

**Developer Utama:**
- 📧 Email: `project.akhirat@gmail.com`
- 🔑 Password: `projectakhirat112`

> ⚠️ **Catatan Keamanan**: Pada implementasi produksi, password harus di-hash menggunakan bcrypt atau algoritma enkripsi yang aman.

## Cara Akses Admin Panel

1. Kunjungi halaman: `admin-login.html`
2. Masukkan email dan password
3. Klik tombol "Masuk"
4. Anda akan diarahkan ke Dashboard Admin

## Fitur-Fitur Admin Panel

### 📊 Dashboard
- Statistik total berita
- Statistik total portofolio
- Statistik total jadwal kegiatan
- Overview sistem

### 📰 Kelola Berita
**Tambah Berita:**
- Judul berita
- Kategori (Teknologi, Pendidikan, Sosial, Opini)
- URL gambar
- Ringkasan berita
- Publish otomatis dengan tanggal

**Edit Berita:**
- Ubah semua informasi berita
- Update gambar

**Hapus Berita:**
- Konfirmasi sebelum menghapus
- Data terhapus permanen

### 📁 Kelola Portofolio
**Tambah Portofolio:**
- Judul proyek
- Deskripsi proyek
- URL gambar proyek
- Tanggal proyek (bulan-tahun)

**Edit & Hapus:**
- Semua field dapat diubah
- Konfirmasi sebelum menghapus

### 📅 Kelola Jadwal Kegiatan
**Tambah Jadwal:**
- Nama kegiatan
- Deskripsi kegiatan
- Tanggal kegiatan
- Jam kegiatan
- Lokasi kegiatan

**Edit & Hapus:**
- Update informasi jadwal
- Hapus jadwal yang tidak diperlukan

## Keamanan Sistem

### Proteksi Akses
- Login wajib untuk akses dashboard
- Session/token tersimpan di localStorage
- Auto redirect ke login jika belum login

### Logout
- Hapus session token
- Redirect ke halaman login
- Tidak bisa akses dashboard tanpa login ulang

## Penyimpanan Data

Saat ini data disimpan di **localStorage** untuk:
- Data berita (newsData)
- Data portofolio (portfolioData)
- Data jadwal (eventsData)
- Token admin (adminToken)

## Teknologi yang Digunakan

- React 18 untuk UI components
- TailwindCSS untuk styling
- Lucide Icons untuk ikon
- localStorage untuk data persistence

## URL Admin Pages

- Login: `admin-login.html`
- Dashboard: `admin-dashboard.html`

---
Last updated: 2025-11-24