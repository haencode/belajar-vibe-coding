# Belajar Vibe Coding — Backend

Fondasi project backend menggunakan **Bun**, **ElysiaJS**, **Drizzle ORM**, dan **MySQL**.

## Prasyarat
- [Bun](https://bun.sh/) (v1.x+)
- Server **MySQL** yang aktif

## Struktur Direktori
```text
├── drizzle/               # Output file migrasi Drizzle
├── src/
│   ├── db/
│   │   ├── index.ts       # Pool koneksi MySQL & instance Drizzle ORM
│   │   └── schema.ts      # Definisi schema tabel Drizzle
│   ├── routes/
│   │   └── health.ts      # Endpoint health check
│   └── index.ts           # Entry point server ElysiaJS
├── .env.example           # Template environment variables
├── drizzle.config.ts      # Konfigurasi Drizzle Kit
└── package.json
```

## Cara Menjalankan

1. **Install dependency**:
   ```bash
   bun install
   ```

2. **Setup environment**:
   Salin `.env.example` menjadi `.env` lalu sesuaikan `PORT` dan `DATABASE_URL`:
   ```bash
   cp .env.example .env
   ```

3. **Sinkronisasi schema database**:
   - Generate file migrasi:
     ```bash
     bun run db:generate
     ```
   - Jalankan migrasi ke MySQL:
     ```bash
     bun run db:migrate
     ```
   - Atau push schema langsung saat development:
     ```bash
     bun run db:push
     ```

4. **Jalankan server**:
   - Mode development (auto-reload):
     ```bash
     bun run dev
     ```
   - Mode production:
     ```bash
     bun run start
     ```

## Endpoint Tersedia
- `GET /` — Status dasar aplikasi
- `GET /health` — Health check aplikasi dan koneksi database MySQL
