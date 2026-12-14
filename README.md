# TaskFlow

TaskFlow adalah aplikasi manajemen tugas berbasis web yang membantu pengguna mengelola tugas perkuliahan, menentukan prioritas, dan memantau penyelesaian tugas.

## Teknologi yang Digunakan

### Frontend
- React
- Vite
- JavaScript

### Backend
- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT (JSON Web Token)
- bcrypt
- Helmet

## Fitur Aplikasi

- Registrasi akun pengguna.
- Login dan autentikasi menggunakan JWT.
- Password disimpan dalam bentuk hash menggunakan bcrypt.
- Dashboard untuk menampilkan daftar tugas.
- Menambahkan, mengubah, dan menghapus tugas.
- Pengelolaan tugas berdasarkan akun pengguna.
- Proteksi endpoint menggunakan JWT Guard.
- Security headers menggunakan Helmet.

## Struktur Proyek

```text
TaskFLow_RiyanHidayatTaufik/
├── taskflow-frontend/
│   └── src/
├── taskflow-backend/
│   ├── prisma/
│   └── src/
└── README.md
```

## Persyaratan

- Node.js
- npm
- PostgreSQL

## Cara Menjalankan Backend

Masuk ke folder backend:

```bash
cd taskflow-backend
npm install
```

Buat file `.env` berdasarkan konfigurasi lokal:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/taskflow_db"
JWT_SECRET="GANTI_DENGAN_SECRET_RANDOM"
FRONTEND_URL="http://localhost:5173"
```

Jalankan migrasi database dan aplikasi:

```bash
npx prisma migrate dev
npx prisma generate
npm run start:dev
```

Backend berjalan pada:

`http://localhost:3000`

## Cara Menjalankan Frontend

Buka terminal baru:

```bash
cd taskflow-frontend
npm install
npm run dev
```

Frontend berjalan pada:

`http://localhost:5173`

## Endpoint Autentikasi

| Method | Endpoint | Keterangan |
|---|---|---|
| POST | `/auth/register` | Registrasi pengguna |
| POST | `/auth/login` | Login pengguna |

Endpoint `/tasks` memerlukan autentikasi JWT melalui header:

```http
Authorization: Bearer <accessToken>
```

## Keamanan

- Password pengguna di-hash menggunakan bcrypt.
- Autentikasi menggunakan JWT.
- Endpoint tugas dilindungi JWT Guard.
- Akses data tugas dibatasi berdasarkan identitas pengguna.
- Helmet digunakan untuk menambahkan HTTP security headers.
- Prisma ORM digunakan untuk mengakses database melalui query terstruktur.

## Repository

GitHub: https://github.com/Riyan315/TaskFLow_RiyanHidayatTaufik
