<div align="center">
  <img src="assets/logo_bem_unda.png" alt="Logo BEM UNDA" width="80" />
  <img src="assets/logo.png" alt="Logo Kabinet KITA" width="80" />
  <h1>Portal Resmi BEM Universitas Darwan Ali (UNDA)</h1>
  <p><strong>Kabinet KITA — Kolaboratif • Inovatif • Transparan • Akuntabel</strong></p>
  <p><em>"Untuk UNDA, dari KITA semua!"</em></p>

  <p>
    <a href="[https://bem-unda-sampit.github.io/web-bem-unda/](https://bem-unda-sampit.github.io/web-bem-unda/)">
      <img src="[https://img.shields.io/badge/Live%20Website-GitHub%20Pages-470232?style=for-the-badge&logo=githubpages&logoColor=white](https://img.shields.io/badge/Live%20Website-GitHub%20Pages-470232?style=for-the-badge&logo=githubpages&logoColor=white)" alt="Live Website" />
    </a>
    <img src="[https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)" alt="HTML5" />
    <img src="[https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)" alt="CSS3" />
    <img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)" alt="JavaScript" />
    <img src="[https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=google&logoColor=white](https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=google&logoColor=white)" alt="Google Apps Script" />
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

~~~text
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
~~~

---

## 6. Struktur Data (`js/data.js`)

Seluruh konten dinamis pada halaman Beranda, Keuangan, dan Kegiatan bersumber dari variabel `const DATA = { ... };` di dalam `js/data.js`:

| Properti | Tipe | Fungsi |
| :--- | :--- | :--- |
| `diperbarui` | `String` | Tanggal pembaruan terakhir (tampil di Hero & Footer semua halaman). |
| `visi` | `String` | Teks Visi BEM UNDA. |
| `misi` | `Array<String>` | Daftar poin Misi BEM UNDA. |
| `tagline` | `String` | Tagline kabinet di bagian Hero. |
| `program` | `Array<Object>` | Daftar program kerja (`nama`, `subjudul`, `deskripsi`). |
| `kegiatan` | `Array<Object>` | Daftar kegiatan (`tanggal`, `tanggalTeks`, `nama`, `status`: `"selesai"` / `"rencana"`). |
| `keuangan` | `Array<Object>` | Tabel alokasi anggaran & proposal, lengkap dengan objek `proposal: { teks, url }` dan `lpj: { teks, url }`. |
| `kasBendahara` | `Array<Object>` | Mutasi kas tunai bendahara (`tanggal`, `keterangan`, `masuk`, `keluar`, `saldo`). |
| `kasRekening` | `Array<Object>` | Mutasi rekening kemahasiswaan (`tanggal`, `keterangan`, `masuk`, `keluar`, `saldo`). |
| `iuranPerKelas` | `Array<Object>` | Rekap iuran per kelas (`kelas`, `prodi`, `mahasiswa`, `sudahBayar`, `total`). |

---

## 7. Panduan Update Data Rutin

### Cara 1: Langsung lewat Browser di GitHub (Tanpa Install Aplikasi)
1. Buka repositori **`bem-unda-sampit/web-bem-unda`** di GitHub.
2. Masuk ke folder **`js/`**, lalu klik **`data.js`**.
3. Klik ikon **pensil (Edit this file)** di pojok kanan atas.
4. Perbarui data yang diperlukan:
   - Ubah nilai `"diperbarui"` ke tanggal hari ini.
   - Untuk menambah dokumen Proposal/LPJ, tempelkan link Google Drive pada properti `"url"`. **Pastikan akses file di Google Drive sudah diatur ke: *Siapa saja yang memiliki link — Pelihat*.**
   - Pastikan tanda koma (`,`), tanda kutip (`"`), dan kurung kurawal (`{}`) tetap rapi.
5. Klik tombol hijau **Commit changes...**, tulis pesan perubahan (contoh: `data: update laporan keuangan bulan Januari 2027`), lalu klik **Commit changes**.
6. Tunggu **1–2 menit**, lalu buka website dan tekan `Ctrl + Shift + R`.

### Cara 2: Lewat VS Code (Lokal)
1. Edit file yang diperlukan di VS Code, lalu simpan (`Ctrl + S`).
2. Buka panel **Source Control** (`Ctrl + Shift + G`).
3. Tulis pesan commit yang jelas, klik **Commit**, lalu klik **Sync Changes**.

#### Konvensi Pesan Commit yang Disarankan
- `data: ...` — Pembaruan isi `js/data.js` (keuangan, kegiatan, iuran).
- `feat: ...` — Penambahan fitur atau halaman baru.
- `style: ...` — Perubahan tampilan/CSS/logo.
- `fix: ...` — Perbaikan bug atau tautan rusak.
- `docs: ...` — Pembaruan dokumentasi (`README.md`).

---

## 8. Menjalankan Secara Lokal

1. Clone repositori:
   ~~~bash
   git clone [https://github.com/bem-unda-sampit/web-bem-unda.git](https://github.com/bem-unda-sampit/web-bem-unda.git)
   cd web-bem-unda
   ~~~
2. Buka folder di **VS Code**, klik kanan pada `index.html`, lalu pilih **Open with Live Server**.
   - Atau jalankan lewat terminal jika memiliki Python:
     ~~~bash
     python -m http.server 5500
     ~~~
     Lalu buka `http://localhost:5500` di browser.

---

## 9. Panduan Serah Terima ke Kabinet Selanjutnya

### A. Estafet GitHub Organization
1. Pengurus lama (Owner) membuka halaman Organization **`bem-unda-sampit`** di GitHub.
2. Masuk ke tab **People** > **Invite member**, lalu undang akun GitHub pengurus baru (Ketua BEM / Sekretaris / Divisi Medkraf).
3. Setelah pengurus baru menerima undangan, ubah perannya dari *Member* menjadi **Owner**.

### B. Memperbarui Identitas Kabinet Baru
1. **Logo Kabinet:** Ganti file `assets/logo.png` dengan logo kabinet baru (gunakan nama file yang sama persis: `logo.png`).
2. **Visi, Misi, Tagline, & Program Kerja:** Edit langsung di dalam `js/data.js`.
3. **Nama Kabinet & Slogan:** Ganti teks *"Kabinet KITA"* dan slogan *"Untuk UNDA, dari KITA semua!"* pada file `index.html`, `keuangan.html`, `kegiatan.html`, `info.html`, dan `cek-iuran.html`.
4. **Warna Tema (Opsional):** Ubah variabel warna di bagian paling atas (`:root`) file `css/style.css`:
   ~~~css
   :root {
     --bg-top: #470232;      /* Warna utama atas */
     --bg-mid: #230118;      /* Warna gradasi tengah */
     --bg-bottom: #030001;   /* Warna dasar bawah */
     --accent-red: #ff0000;  /* Warna aksen sorotan */
   }
   ~~~

### C. Estafet Google Drive, Sheets, & Cek Iuran
1. Pastikan seluruh file Google Sheets (data iuran, laporan keuangan) dan folder Google Drive (Proposal & LPJ) berada di akun resmi **`bem@unda.ac.id`**.
2. Jika pengurus baru men-*deploy* ulang Google Apps Script untuk fitur **Cek Iuran**, perbarui link Web App pada konstanta `URL_API` di dalam file `cek-iuran.html`:
   ~~~javascript
   const URL_API = '[https://script.google.com/macros/s/ID_WEB_APP_BARU/exec](https://script.google.com/macros/s/ID_WEB_APP_BARU/exec)';
   ~~~

---

## 10. Troubleshooting

- **Tampilan website berubah menjadi putih polos (tanpa warna/CSS):**
  Pastikan semua file HTML memanggil `css/style.css`, `js/data.js`, dan `js/script.js`.
- **Data tampil `-` atau `Memuat...` terus-menerus:**
  Kemungkinan ada kesalahan penulisan (koma hilang atau tanda kutip tidak ditutup) di dalam `js/data.js`. Cek error-nya dengan menekan `F12` > tab **Console**.
- **Perubahan sudah di-push tapi website belum berubah:**
  Tunggu 1–2 menit untuk proses *deploy* GitHub Pages, lalu tekan **`Ctrl + Shift + R`**.
- **Tombol Proposal/LPJ tidak bisa dibuka orang lain:**
  Buka file tersebut di Google Drive > klik **Bagikan (Share)** > ubah akses umum menjadi **Siapa saja yang memiliki link (Pelihat)**.

---

## 11. Kontak & Media Sosial

- **Sekretariat:** Jln. Batu Berlian No. 10, Sampit, Kalimantan Tengah
- **Email Resmi:** [bem@unda.ac.id](mailto:bem@unda.ac.id)
- **Instagram:** [@bemunda_official](https://www.instagram.com/bemunda_official/)
- **TikTok:** [@bemunda_official](https://www.tiktok.com/@bemunda_official)
- **YouTube:** [@bemunda_official](https://www.youtube.com/@bemunda_official)

---

<p align="center">
  Dibuat untuk transparansi dan kemajuan mahasiswa Universitas Darwan Ali.<br/>
  <strong>&copy; BEM Universitas Darwan Ali — Kabinet KITA</strong>
</p>
