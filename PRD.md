# Product Requirements Document (PRD)
**Product Name:** Ingatin.ai
**Document Version:** 1.0
**Date:** July 2026

---

## 1. Problem Statement
Banyak pengguna memiliki kebiasaan mencatat ide, tugas, atau pengingat secara cepat dengan mengirimkan pesan ke diri mereka sendiri di WhatsApp ("chat to self"). Namun, metode ini memiliki kelemahan mendasar: catatan menjadi tidak terstruktur, tertumpuk oleh pesan lain, dan tidak memiliki sistem pengingat (alarm) otomatis. Di sisi lain, menggunakan aplikasi kalender atau *to-do list* konvensional membutuhkan terlalu banyak langkah (membuka aplikasi, menekan tombol tambah, mengatur tanggal, mengatur jam, lalu menyimpan). Pengguna membutuhkan cara yang instan untuk mencatat dan diingatkan tanpa harus meninggalkan ekosistem aplikasi pesan yang mereka gunakan setiap hari.

## 2. Goals
*   Membangun asisten cerdas yang menjembatani kebiasaan *chatting* dengan produktivitas terstruktur.
*   Mengotomatiskan proses ekstraksi data (Judul, Waktu, Kategori) dari input teks bebas (bahasa natural) menggunakan teknologi AI.
*   Menyediakan antarmuka (dashboard) yang mulus untuk memanajemen catatan yang telah dirapikan oleh AI.
*   Menciptakan alur orientasi (*onboarding*) yang minim friksi melalui verifikasi bot WhatsApp.

## 3. Target Users
*   **Mahasiswa & Profesional Muda:** Individu dengan mobilitas tinggi dan jadwal padat yang membutuhkan cara cepat untuk mencatat tenggat waktu tugas atau *meeting*.
*   **Pengguna Aktif WhatsApp:** Orang-orang yang menjadikan WhatsApp sebagai pusat komunikasi utama mereka dan enggan mengunduh atau membuka aplikasi produktivitas yang rumit.

## 4. User Stories
*   Sebagai pengguna, saya ingin mengirim pesan seperti "Ingatin besok meeting jam 2" ke bot WhatsApp, sehingga saya tidak perlu repot mengatur alarm secara manual di aplikasi lain.
*   Sebagai pengguna, saya ingin AI secara otomatis mengategorikan catatan saya (misal: Pekerjaan, Belanja, Ide), sehingga dasbor saya tetap rapi dan terorganisir.
*   Sebagai pengguna, saya ingin menerima notifikasi balasan di WhatsApp tepat pada waktu tenggat yang sudah saya tentukan.
*   Sebagai pengguna, saya ingin melihat, mengedit, atau menghapus daftar pengingat saya melalui antarmuka *mobile/web* yang intuitif.
*   Sebagai pengguna baru, saya ingin menghubungkan nomor WhatsApp saya dengan akun dasbor menggunakan kode unik yang mudah disalin, agar data saya aman dan tersinkronisasi.

## 5. Functional Requirements
*   **Autentikasi & Binding Akun:** 
    *   Sistem pendaftaran/login via dasbor web/aplikasi.
    *   Sistem *generator* kode unik (*Unique Code*) berbatas waktu (misal: 10 menit) untuk sinkronisasi akun.
*   **Integrasi WhatsApp Bot:** 
    *   Bot mampu menerima pesan teks masuk dan membalas pesan secara otomatis.
*   **Pemrosesan AI & Ekstraksi Data (NLP):**
    *   Sistem harus mengirimkan pesan pengguna ke API LLM (OpenAI/Gemini) beserta instruksi (*prompt*) untuk mengekstrak entitas: `Task_Name`, `Date`, `Time`, dan `Category`.
*   **Manajemen Memori (Context):**
    *   Sistem menyimpan memori jangka pendek (*short-term context*) dari 5 percakapan terakhir per pengguna agar AI dapat merespons perubahan jadwal secara luwes.
*   **Sistem Penjadwalan (Cron/Scheduler):**
    *   Sistem memeriksa basis data setiap menit untuk mencari pengingat dengan status `pending` yang waktunya sama dengan waktu saat ini, lalu memicu pengiriman pesan via bot WhatsApp.
*   **Operasi CRUD Dasbor:**
    *   Endpoint API untuk *Create, Read, Update, Delete* data catatan oleh pengguna dari sisi antarmuka (*frontend*).

## 6. Non-Functional Requirements
*   **Tech Stack Utama:** Pengembangan *frontend* dan *backend* akan dibangun sepenuhnya menggunakan **JavaScript** untuk menjaga konsistensi ekosistem kode dan mempercepat siklus iterasi.
*   **Reliabilitas Bot:** Layanan bot WhatsApp (menggunakan Baileys) harus diisolasi dalam *service* tersendiri yang mampu melakukan *auto-restart* jika koneksi *WebSocket* terputus dari server Meta.
*   **Infrastruktur & Deployment:** Sistem harus dikemas dalam kontainer menggunakan **Docker**, didistribusikan melalui *reverse proxy* **Nginx**, dan dilengkapi dengan metrik pemantauan kesehatan server (seperti menggunakan **Prometheus**) untuk menjamin *uptime* 24/7.
*   **Performa Waktu Respons:** Waktu tunda (*latency*) dari saat pengguna mengirim pesan WhatsApp hingga bot membalas (termasuk pemrosesan AI) tidak boleh melebihi 3-5 detik.

## 7. Scope
**In-Scope (Fase MVP):**
*   Pendaftaran akun dan sinkronisasi bot WhatsApp via kode unik.
*   Integrasi bot WhatsApp *unofficial* (Baileys) untuk menerima dan mengirim pesan.
*   Integrasi API AI untuk pemrosesan *Natural Language* menjadi format JSON terstruktur.
*   Pembuatan antarmuka pengguna dasar (Dasbor *Mobile/Web*) untuk menampilkan daftar catatan dan pengingat.
*   *Cron job* *backend* untuk notifikasi pengingat secara *real-time*.

**Out-of-Scope (Direncanakan untuk Fase Selanjutnya):**
*   Pemrosesan input *Voice Note* (Speech-to-Text).
*   Manajemen lampiran media (gambar/dokumen) dalam pengingat.
*   Analisis sentimen atau memori jangka panjang semantik menggunakan *Vector Database*.
*   *Widget* layar beranda untuk Android/iOS.