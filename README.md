<div align="center">
  <img src="assets/logo_bem_unda.png" alt="Logo BEM UNDA" width="80" />
  <img src="assets/logo.png" alt="Logo Kabinet KITA" width="80" />
  <h1>Portal Resmi BEM Universitas Darwan Ali (UNDA)</h1>
  <p><strong>Kabinet KITA — Kolaboratif • Inovatif • Transparan • Akuntabel</strong></p>
  <p><em>"Untuk UNDA, dari KITA semua!"</em></p>

  <p>
    <a href="https://bem-unda-sampit.github.io/web-bem-unda/">
      <img src="https://img.shields.io/badge/Live%20Website-GitHub%20Pages-470232?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Website" />
    </a>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Google Apps Script" />
  </p>
</div>

---

## Daftar Isi

1. [Tentang Proyek](#1-tentang-proyek)
2. [Akses Website](#2-akses-website)
3. [Fitur & Halaman](#3-fitur--halaman)
4. [Teknologi & Arsitektur](#4-teknologi--arsitektur)
5. [Struktur Direktori](#5-struktur-direktori)
6. [Struktur Data (`js/data.js`)](#6-struktur-data-jsdatajs)
7. [Panduan Update Data Rutin](#7-panduan-update-data-rutin)
8. [Menjalankan Secara Lokal](#8-menjalankan-secara-lokal)
9. [Panduan Serah Terima ke Kabinet Selanjutnya](#9-panduan-serah-terima-ke-kabinet-selanjutnya)
10. [Troubleshooting](#10-troubleshooting)
11. [Kontak & Media Sosial](#11-kontak--media-sosial)

---

## 1. Tentang Proyek

Portal ini adalah website resmi **Badan Eksekutif Mahasiswa (BEM) Universitas Darwan Ali (UNDA)**, Sampit, Kalimantan Tengah. Dibangun sebagai perwujudan program kerja **UNDA Terbuka**, portal ini berfungsi sebagai pusat informasi, dokumentasi kegiatan, transparansi anggaran, serta layanan pengecekan iuran bagi seluruh mahasiswa UNDA.

Website ini dirancang dengan arsitektur **zero-build-step** (HTML, CSS, dan Vanilla JavaScript murni) agar ringan, gratis di-hosting di GitHub Pages, dan mudah dikelola maupun diserahterimakan ke kabinet BEM periode berikutnya tanpa memerlukan keahlian pemrograman tingkat lanjut.

---

## 2. Akses Website

- **URL Resmi:** [https://bem-unda-sampit.github.io/web-bem-unda/](https://bem-unda-sampit.github.io/web-bem-unda/)
- **Repositori GitHub:** `bem-unda-sampit/web-bem-unda`

---

## 3. Fitur & Halaman

| Halaman | File | Deskripsi Fitur |
| :--- | :--- | :--- |
| **Beranda** | `index.html` | Hero interaktif, statistik *count-up* otomatis, profil & nilai Kabinet KITA, Visi & Misi, 5 Program Kerja unggulan, ringkasan saldo keuangan, preview kegiatan terbaru, dan kontak sekretariat. |
| **Laporan Keuangan** | `keuangan.html` | Transparansi penuh: kartu ringkasan anggaran, tabel **Alokasi Anggaran & Proposal** (dengan filter kategori/bulan, pencarian, dan tombol langsung ke dokumen **Proposal** & **LPJ**), **Buku Kas Bendahara**, **Buku Kas Rekening Kemahasiswaan**, serta **Rekap Iuran BEM per Kelas** (dengan filter prodi). |
| **Laporan Kegiatan** | `kegiatan.html` | Timeline kegiatan BEM per bulan dengan statistik total/terlaksana/rencana, pencarian kata kunci, dan filter tab status (*Semua*, *Sudah terlaksana*, *Rencana*). |
| **Info Terbaru** | `info.html` | Pusat pengumuman dan informasi terkini dari BEM UNDA. |
| **Cek Iuran** | `cek-iuran.html` | Layanan pengecekan status iuran pribadi mahasiswa menggunakan **NPM** dan **PIN 6 digit** yang terhubung secara *real-time* ke Google Sheets melalui Google Apps Script. |

### Fitur UI & Aksesibilitas
- **Desain Mobile-First & Responsif:** Tabel keuangan otomatis berubah menjadi tampilan kartu rapi di layar HP.
- **Animasi Interaktif:** *Scroll progress bar*, efek 3D tilt pada kartu hero, efek *bouncy spring* pada tombol/kartu, animasi *reveal* bertahap, dan *count-up* angka.
- **Aksesibilitas:** Mendukung *skip-to-content link*, navigasi keyboard, dan `prefers-reduced-motion`.

---

## 4. Teknologi & Arsitektur

- **Frontend:** HTML5, CSS3 (CSS Variables), Vanilla JavaScript (ES6+).
- **Tipografi:** Google Fonts (`Anton`, `Allura`, `Inter`).
- **Hosting:** GitHub Pages (otomatis *deploy* setiap kali ada *commit* ke branch `main`).
- **Database Statis:** `js/data.js` (memuat data profil, proker, kegiatan, keuangan, kas, dan rekap iuran per kelas).
- **Backend Dinamis (Cek Iuran):** Google Sheets + Google Apps Script (Web App API).

---

## 5. Struktur Direktori

```text
web-bem-unda/
├── assets/
│   ├── logo_bem_unda.png               # Logo resmi BEM UNDA (Navbar, Hero, Favicon)
│   ├── logo.png                        # Logo kabinet aktif (Navbar, Footer)
│   └── logo_diktisaintek_berdampak.png # Logo Diktisaintek Berdampak (Footer)
├── css/
│   └── style.css                       # Stylesheet utama, variabel warna, responsif, & animasi
├── js/
│   ├── data.js                         # Pusat data website (edit file ini untuk update rutin)
│   └── script.js                       # Logika render DOM, filter, pencarian, & animasi
├── index.html                          # Halaman Beranda
├── keuangan.html                       # Halaman Laporan Keuangan & Rekap Iuran
├── kegiatan.html                       # Halaman Timeline Kegiatan
├── info.html                           # Halaman Info Terbaru
├── cek-iuran.html                      # Halaman Cek Iuran Pribadi (terhubung ke Apps Script)
└── README.md                           # Dokumentasi & panduan pengelolaan
