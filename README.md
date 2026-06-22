# 🏪 POS Warung UMKM - Modernized with Audit Trail & Risk Management

Aplikasi Point of Sales (POS) Kasir berbasis web yang ringan, interaktif, dan responsif. Projek ini merupakan hasil **modernisasi dan peremajaan sistem logika lama** (JavaScript Vanilla) yang dikombinasikan dengan utilitas desain modern menggunakan **Tailwind CSS**. 

Selain berfokus pada fungsionalitas transaksi, projek ini dirancang khusus untuk mengatasi salah satu risiko finansial terbesar pada bisnis retail skala UMKM: **Kebocoran dana kasir akibat manipulasi data transaksi (Fraud)**.

---

## 🛡️ Perspektif Bisnis & Manajemen Risiko (Risk Management)

Pada sistem kasir konvensional atau pencatatan manual, pemilik bisnis sering menghadapi risiko ketidakcocokan saldo uang fisik dengan data akhir hari. Beberapa celah kecurangan (*fraud*) yang lazim terjadi meliputi:
1. Kasir menghapus pesanan yang sudah dibayar pelanggan secara diam-diam.
2. Tidak adanya pelacakan waktu (kapan transaksi terjadi dan apa saja barangnya).

### Solusi yang Diimplementasikan:
Aplikasi ini mengintegrasikan fitur **Digital Audit Trail (Log Riwayat Transaksi)** otomatis yang dikunci secara real-time:
* **Immutabilitas Data Lokal:** Memanfaatkan `localStorage` untuk mengunci catatan omzet harian berkelanjutan.
* **Catatan Audit Terperinci:** Setiap kali tombol bayar ditekan, sistem secara otomatis menangkap data pesanan, menghitung kalkulasi matematis, dan mencatat waktu transaksi hingga satuan detik (`new Date().toLocaleTimeString()`).
* **Sistem Cetak Struk Terintegrasi:** Memaksa browser membuka jendela *Print Preview* otomatis sebagai bukti autentik fisik untuk pembeli, meminimalkan ruang manipulasi nota.

---

## ✨ Fitur Utama

* **Katalog Menu Dinamis:** Daftar produk makanan dan minuman yang bersih dan informatif.
* **Manajemen Keranjang Belanja Interaktif:** Menggunakan struktur data `Map()` untuk mengelola penambahan, pengurangan kuantitas (➖), hingga penghapusan item (✕) secara instan tanpa memuat ulang halaman.
* **Kalkulator Kasir Otomatis:** Menghitung subtotal dan total bayar secara real-time.
* **Smart Print Preview (CSS Media Print):** Desain struk akan otomatis berubah menjadi hitam-putih bersih berlatar putih saat dicetak untuk menghemat tinta printer, sementara elemen katalog web otomatis disembunyikan.
* **Tabel Log Audit Trail:** Menampilkan riwayat transaksi harian yang transparan di bagian bawah aplikasi untuk kebutuhan monitoring owner.

---

## 🛠️ Teknologi yang Digunakan

* **HTML5:** Struktur semantik dasar aplikasi.
* **Tailwind CSS v4 (via CDN):** Desain antarmuka modern, minimalis, dan sepenuhnya responsif diakses lewat komputer maupun *smartphone*.
* **Pure JavaScript (ES6+):** Manajemen *state* keranjang belanja (`Map()`), manipulasi DOM murni tanpa framework, kalkulasi matematika, pelacakan waktu, dan manajemen penyimpanan lokal (`localStorage`).

---

## 📂 Struktur File Projek

```text
├── index.html      # Struktur halaman utama & Styling CSS Print Preview
└── script.js       # Logika aplikasi, Audit Trail, & manajemen LocalStorage