# Inisialisasi Project Backend dengan Bun, ElysiaJS, Drizzle ORM, dan MySQL

## Tujuan
Membuat fondasi project backend baru di folder repository ini menggunakan runtime **Bun** dengan web framework **ElysiaJS**, **Drizzle ORM**, dan database **MySQL**.

---

## Tech Stack & Dependency
- **Runtime & Package Manager**: Bun
- **Web Framework**: ElysiaJS (`elysia`)
- **ORM & Migration**: Drizzle ORM (`drizzle-orm`) dan Drizzle Kit (`drizzle-kit`)
- **Database Driver**: MySQL (`mysql2` atau driver MySQL lain yang kompatibel dengan Drizzle & Bun)

---

## Rencana Implementasi (High-Level)

### 1. Inisialisasi Project & Konfigurasi Git
- Inisialisasi project Bun di root folder saat ini tanpa mengganggu file/folder yang sudah ada (seperti `.git` dan `prompt.txt`).
- Pastikan konfigurasi TypeScript (`tsconfig.json`) sesuai untuk Bun & ElysiaJS.
- Siapkan `.gitignore` agar `node_modules`, `.env`, log, dan hasil build tidak ikut ter-commit.

### 2. Instalasi Dependency & Setup Script
- Pasang dependency utama: `elysia`, `drizzle-orm`, dan driver MySQL.
- Pasang dev dependency yang dibutuhkan, seperti `drizzle-kit` (dan type definitions jika diperlukan).
- Tambahkan script standar di `package.json`:
  - Menjalankan server dalam mode development (watch/hot reload) dan production.
  - Perintah Drizzle untuk generate migrasi, menjalankan migrasi / push schema, dan membuka Drizzle Studio.

### 3. Struktur Direktori
Susun struktur folder secara bersih dan modular agar mudah dikembangkan, misalnya memisahkan:
- Entry point aplikasi & setup server ElysiaJS.
- Konfigurasi koneksi database dan definisi schema/tabel Drizzle.
- Direktori output migrasi Drizzle.
- Folder routes/modules untuk endpoint API.

### 4. Konfigurasi Environment & Koneksi MySQL
- Buat template `.env.example` berisi variabel konfigurasi server (seperti `PORT`) dan koneksi MySQL (seperti `DATABASE_URL` atau kredensial host, port, user, password, nama database).
- Implementasikan inisialisasi koneksi MySQL yang terhubung ke instance Drizzle ORM.

### 5. Konfigurasi Drizzle & Schema Awal
- Buat file konfigurasi Drizzle (`drizzle.config.ts`) yang menghubungkan lokasi schema, folder migrasi, dialect `mysql`, dan kredensial dari environment variable.
- Buat satu file schema awal (contoh tabel sederhana) sebagai baseline untuk memverifikasi proses generate/push schema ke MySQL.

### 6. Setup Server ElysiaJS & Health Check
- Buat server dasar menggunakan ElysiaJS yang membaca port dari environment variable.
- Tambahkan endpoint health check sederhana (misalnya `GET /` atau `GET /health`) untuk memastikan server berjalan dan dapat merespons request dengan baik (opsional: sertakan pengecekan koneksi database).

### 7. Dokumentasi Dasar
- Buat atau perbarui `README.md` secara ringkas yang menjelaskan:
  - Prasyarat (Bun & MySQL).
  - Cara setup environment (`.env`).
  - Cara instalasi dependency, push/migrasi schema, dan menjalankan server.

---

## Kriteria Selesai (Acceptance Criteria)
- [ ] Project berhasil diinisialisasi menggunakan Bun di root folder.
- [ ] Dependency `elysia`, `drizzle-orm`, `drizzle-kit`, dan driver MySQL terpasang dan tercatat di `package.json`.
- [ ] Struktur folder modular dan rapi.
- [ ] Konfigurasi `.env.example` dan `.gitignore` sudah tersedia.
- [ ] `drizzle.config.ts` dan koneksi Drizzle ke MySQL siap digunakan.
- [ ] Server ElysiaJS dapat dijalankan tanpa error dan endpoint health check merespons dengan benar.
- [ ] Dokumentasi dasar cara menjalankan project tersedia.
