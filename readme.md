# 🌐 Web Portfolio Repository

Repositori ini berisi kode sumber (*source code*) untuk website portofolio pribadi. Proyek ini dibangun menggunakan HTML, CSS, dan JavaScript murni (*vanilla*) untuk menampilkan antarmuka web yang responsif, interaktif, dan modern tanpa bergantung pada *framework* eksternal.

---

## 🛠️ Spesifikasi & Teknologi

- **HTML:** Struktur semantik dokumen web (`<header>`, `<main>`, `<section>`, `<footer>`).
- **CSS:** 
  * Tata letak responsif menggunakan **Flexbox**.
  * Pengaturan posisi elemen menggunakan `position: sticky` pada navigasi dan *sticky footer*.
  * Transisi dan animasi CSS (`@keyframes`) untuk efek elemen serta notifikasi.
- **JavaScript (Vanilla):**
  * **Tema Adaptif:** Fitur pengubah tema (Terang, Gelap, dan Bawaan Sistem).
  * **Interaktivitas DOM:** Animasi mengetik otomatis (*typing effect*), penyaringan kategori *skill*, dan navigasi.
  * **Intersection Observer API:** Animasi elemen yang muncul saat halaman digulir (*scroll*).
- **Font Awesome:** Integrasi ikon visual untuk antarmuka, tag teknologi, dan media sosial.

---

## ✨ Fitur Utama Website

1. 📱 **Responsif Sepenuhnya (*Responsive Design*):** Tampilan otomatis menyesuaikan berbagai ukuran layar dari perangkat seluler (*mobile*) hingga desktop.
2. 🌗 **Sistem Pengubah Tema (*Theme Switcher*):** Pengguna dapat memilih mode tampilan Terang (*Light*), Gelap (*Dark*), atau Mengikuti Sistem (*System Default*).
3. 🏷️ **Penyaring Kategori Skill (*Skill Filter*):** Tampilan ikon *skill* yang dapat difilter secara dinamis berdasarkan kategori (Semua, Bahasa Pemrograman, dan Alat).
4. 📬 **Formulir Kontak Integratif:** Formulir pengiriman pesan yang dilengkapi notifikasi *pop-up* berbasis JavaScript.
5. 📄 **Multi-Halaman (*Multi-page Layout*):** Terdiri dari halaman utama (`index.html`) dan halaman daftar proyek (`projek.html`).

---

## 📂 Struktur Repositori

```text
.
├── CSS/
│   └── style.css          # Gaya visual & responsivitas
├── javascript/
│   └── script.js         # Logika interaksi DOM & manipulasi tema
├── project/
│   └── projek.html       # Halaman galeri seluruh proyek
├── img/                  # Aset gambar & ikon proyek
├── index.html            # Halaman utama website
└── README.md             # Dokumentasi proyek