# TaskFlow Backend

TaskFlow Backend adalah layanan REST API untuk mengelola tugas mahasiswa. Backend ini dikembangkan sebagai bagian dari **BAB 10 – Implementasi REST API + PostgreSQL + ORM (Prisma)**. API menyediakan operasi CRUD tugas dengan NestJS dan menyimpan data menggunakan PostgreSQL melalui Prisma ORM.

## Teknologi yang Digunakan

| Teknologi | Fungsi |
|---|---|
| NestJS | Framework Node.js untuk menyusun aplikasi backend dan endpoint REST. |
| TypeScript | Bahasa pemrograman bertipe yang digunakan untuk implementasi backend. |
| PostgreSQL | Database relasional untuk menyimpan data tugas. |
| Prisma ORM 6.19.0 | ORM yang menghubungkan kode aplikasi dengan PostgreSQL dan menjalankan operasi database. |
| `class-validator` | Validasi data request melalui decorator pada DTO. |
| REST Client | Ekstensi Visual Studio Code untuk mengirim request HTTP yang ditulis di `api-test.http`. |

## Struktur Folder

Berikut struktur backend yang relevan dengan implementasi:

```text
taskflow-backend/
├── prisma/
│   ├── migrations/
│   │   ├── 20261207092213_init/
│   │   │   └── migration.sql
│   │   └── migration_lock.toml
│   └── schema.prisma
├── src/
│   ├── prisma/
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts
│   ├── tasks/
│   │   ├── dto/
│   │   │   ├── create-task.dto.ts
│   │   │   └── update-task.dto.ts
│   │   ├── entities/
│   │   │   └── task.entity.ts
│   │   ├── tasks.controller.ts
│   │   ├── tasks.module.ts
│   │   ├── tasks.service.ts
│   │   ├── tasks.controller.spec.ts
│   │   └── tasks.service.spec.ts
│   ├── app.controller.ts
│   ├── app.controller.spec.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   └── main.ts
├── test/
├── api-test.http
├── tasks.http
├── .env
├── package.json
├── package-lock.json
└── README.md
```

Tidak ditemukan file `.env.example`. File `.env` lokal memang tersedia di proyek, tetapi isinya tidak dicantumkan di dokumentasi agar kredensial tetap terlindungi.

## Persyaratan Sistem

- Node.js dan npm. Versi minimum tidak ditetapkan pada `package.json`; gunakan versi yang kompatibel dengan NestJS dan TypeScript pada proyek.
- PostgreSQL yang berjalan dan dapat diakses.
- Visual Studio Code dengan ekstensi **REST Client** jika ingin menguji request melalui `api-test.http`.
- Dependensi proyek, yang dapat dipasang menggunakan `npm install`.

Versi dependensi utama di `package.json`: NestJS `^12.0.1`, TypeScript `^6.0.2`, Prisma dan `@prisma/client` `6.19.0`, serta `class-validator` `^0.15.1`.

## Instalasi dan Konfigurasi

1. Clone repository dan masuk ke direktori backend:

   ```bash
   git clone https://github.com/Riyan315/TaskFLow_RiyanHidayatTaufik.git
   cd TaskFLow_RiyanHidayatTaufik/taskflow-backend
   ```

2. Pasang dependensi:

   ```bash
   npm install
   ```

3. Buat database PostgreSQL bernama `taskflow_db`. Contoh melalui `psql`:

   ```sql
   CREATE DATABASE taskflow_db;
   ```

4. Buat atau perbarui file `.env` di root `taskflow-backend` dengan URL database berikut. Ganti `YOUR_PASSWORD` dengan password PostgreSQL lokal Anda; jangan masukkan kredensial nyata ke dokumentasi atau repository:

   ```env
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/taskflow_db?schema=public"
   ```

5. Pastikan `DATABASE_URL` tersedia pada environment proses server. Kode aplikasi tidak memuat `.env` secara eksplisit (misalnya melalui `@nestjs/config` atau `dotenv`), sehingga Prisma CLI dapat menggunakan `.env`, tetapi server perlu menerima variabel tersebut dari environment. Contoh untuk PowerShell pada terminal yang sama:

   ```powershell
   $env:DATABASE_URL = "postgresql://postgres:YOUR_PASSWORD@localhost:5432/taskflow_db?schema=public"
   ```

6. Generate Prisma Client dan terapkan migrasi:

   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

7. Jalankan backend:

   ```bash
   npm run start:dev
   ```

Server mendengarkan pada port dari environment `PORT`, atau `3000` jika variabel tersebut tidak diatur. Endpoint di dokumentasi ini menggunakan `http://localhost:3000`.

## Database dan Prisma ORM

Prisma ORM menyediakan akses bertipe dari aplikasi ke database. Pada proyek ini, Prisma Client digunakan untuk operasi baca, tambah, ubah, dan hapus pada PostgreSQL.

`prisma/schema.prisma` menentukan provider PostgreSQL, sumber `DATABASE_URL`, generator Prisma Client, dan model `Task`. Migrasi awal pada `prisma/migrations/20261207092213_init/` membuat tabel `"Task"` dengan kolom sesuai model.

| Field | Tipe Prisma | Keterangan |
|---|---|---|
| `id` | `Int` | Primary key, bertambah otomatis (`autoincrement`). |
| `title` | `String` | Judul tugas, disimpan sebagai teks dan wajib ada di database. |
| `subject` | `String` | Nama mata kuliah, disimpan sebagai teks dan wajib ada di database. |
| `deadline` | `DateTime` | Tanggal dan waktu tenggat, wajib ada di database. |
| `priority` | `String` | Nilai prioritas tugas. DTO membatasi nilai request ke `Rendah`, `Sedang`, atau `Tinggi`. |
| `completed` | `Boolean` | Status penyelesaian, default database `false`. |

Migrasi mencatat perubahan struktur database sehingga skema PostgreSQL dapat diselaraskan dengan model Prisma. Perintah `npx prisma migrate dev` menerapkan migrasi yang tersedia saat pengembangan.

## REST API

### Autentikasi dan akses tugas

`POST /auth/register` menerima `email` dan `password` (minimal 8 karakter) dan membuat akun dengan password bcrypt. `POST /auth/login` menerima field yang sama dan mengembalikan `accessToken` JWT. `JWT_SECRET` harus tersedia pada environment proses backend; jangan menyimpan atau membagikan nilainya di repository.

Semua endpoint `/tasks` memerlukan header `Authorization: Bearer <accessToken>`. Backend memeriksa JWT, mengambil `userId` dari token, dan membatasi daftar, baca, ubah, serta hapus tugas ke pemiliknya. Pemeriksaan judul duplikat juga hanya berlaku dalam akun yang sama. Data lama dengan `userId` kosong tetap berada di database, tetapi tidak muncul pada akun baru. Tidak ada schema atau data yang di-reset oleh perubahan ini.

Helmet menambahkan HTTP security headers. CORS menerima origin dari `FRONTEND_URL`, dengan default `http://localhost:5173` untuk Vite lokal. Atur `FRONTEND_URL` untuk origin frontend lain.

Token disimpan di `sessionStorage` frontend, dikirim hanya sebagai Bearer header, dan dihapus saat logout atau saat API mengembalikan 401. `sessionStorage` membatasi persistensi ke sesi tab, tetapi masih dapat dibaca JavaScript same-origin; gunakan HTTPS dan pertahankan perlindungan terhadap XSS. Untuk produksi dengan perlindungan lebih kuat, pertimbangkan migrasi ke cookie `HttpOnly`/`SameSite` beserta perlindungan CSRF. Logout menghapus token dari browser; karena access token adalah JWT stateless, token yang sebelumnya disalin tetap berlaku sampai kedaluwarsa (satu hari).

Semua endpoint tugas menggunakan awalan `/tasks`. ID pada parameter URL harus berupa bilangan bulat. Deadline dikirim sebagai string tanggal yang valid; respons mengembalikan deadline dalam format ISO.

| Method | Endpoint | Fungsi |
|---|---|---|
| `POST` | `/tasks` | Membuat tugas baru. |
| `GET` | `/tasks` | Mengambil seluruh tugas. |
| `GET` | `/tasks/:id` | Mengambil tugas berdasarkan ID. |
| `PATCH` | `/tasks/:id` | Memperbarui satu atau lebih field tugas. |
| `DELETE` | `/tasks/:id` | Menghapus tugas. |

### Membuat tugas

`POST /tasks` menerima `title`, `subject`, `deadline`, dan `priority`. Backend menetapkan `completed` ke `false` ketika tugas dibuat.

Request:

```http
POST http://localhost:3000/tasks
Content-Type: application/json

{
  "title": "Belajar Prisma ORM",
  "subject": "Pemrograman Web",
  "deadline": "2026-12-15T00:00:00.000Z",
  "priority": "Tinggi"
}
```

Contoh response sukses:

```json
{
  "id": 1,
  "title": "Belajar Prisma ORM",
  "subject": "Pemrograman Web",
  "deadline": "2026-12-15T00:00:00.000Z",
  "priority": "Tinggi",
  "completed": false
}
```

### Mengambil seluruh tugas

`GET /tasks` tidak memerlukan parameter atau request body. Response berupa array tugas; apabila belum ada data, hasilnya array kosong.

Request:

```http
GET http://localhost:3000/tasks
```

Contoh response:

```json
[
  {
    "id": 1,
    "title": "Belajar Prisma ORM",
    "subject": "Pemrograman Web",
    "deadline": "2026-12-15T00:00:00.000Z",
    "priority": "Tinggi",
    "completed": false
  }
]
```

### Mengambil tugas berdasarkan ID

`GET /tasks/:id` memerlukan ID bilangan bulat pada URL dan tidak menerima request body.

Request:

```http
GET http://localhost:3000/tasks/1
```

Response sukses berupa satu objek tugas dengan bentuk field yang sama seperti objek di response daftar tugas.

### Memperbarui tugas

`PATCH /tasks/:id` memerlukan ID bilangan bulat. Body dapat berisi sebagian field `title`, `subject`, `deadline`, dan `priority`; `completed` juga dapat diperbarui sebagai boolean.

Request:

```http
PATCH http://localhost:3000/tasks/1
Content-Type: application/json

{
  "completed": true
}
```

Response sukses berupa objek tugas yang telah diperbarui.

### Menghapus tugas

`DELETE /tasks/:id` memerlukan ID bilangan bulat dan tidak menerima request body.

Request:

```http
DELETE http://localhost:3000/tasks/1
```

Response sukses:

```json
{
  "message": "Tugas \"Belajar Prisma ORM\" berhasil dihapus"
}
```

## Validasi dan Penanganan Error

Validasi request dilakukan dengan DTO dan global `ValidationPipe`. Pipe dikonfigurasi untuk mengubah tipe yang sesuai, menolak properti yang tidak dikenal, dan menghapus properti yang tidak termasuk DTO.

- `title` wajib berupa string, tidak boleh kosong, dan maksimal 100 karakter.
- `subject` wajib berupa string dan tidak boleh kosong.
- `deadline` wajib berupa string tanggal yang valid.
- `priority` wajib bernilai `Rendah`, `Sedang`, atau `Tinggi`.
- `completed` pada request pembaruan bersifat opsional dan, jika diberikan, harus berupa boolean.
- Body `POST` menerima field yang didefinisikan pada DTO pembuatan; `completed` tidak termasuk field tersebut dan ditolak sebagai properti yang tidak dikenal.
- ID URL dikonversi menggunakan `ParseIntPipe`; ID yang bukan bilangan bulat ditolak.

Penanganan yang tersedia pada implementasi:

| Kondisi | Penanganan |
|---|---|
| Tugas dengan ID yang diminta tidak ditemukan | `NotFoundException` dengan pesan bahwa tugas dengan ID tersebut tidak ditemukan. |
| Membuat tugas dengan judul yang sudah digunakan (pemeriksaan tidak peka huruf besar/kecil) | `ConflictException` dengan pesan `Tugas dengan judul tersebut sudah ada`. |
| Request tidak memenuhi validasi DTO atau parameter ID bukan bilangan bulat | Ditolak oleh `ValidationPipe` atau `ParseIntPipe` NestJS. |

Pemeriksaan duplikasi judul dilakukan saat pembuatan tugas.

## Pengujian REST API dengan REST Client

1. Buka folder `taskflow-backend` di Visual Studio Code.
2. Pasang ekstensi **REST Client** jika belum tersedia.
3. Buka `api-test.http`.
4. Pastikan backend berjalan dan `DATABASE_URL` telah tersedia untuk proses server.
5. Klik **Send Request** yang muncul di atas request untuk menjalankannya dan melihat response.

File `api-test.http` berisi contoh request untuk kelima operasi. Di bawah ini adalah contoh yang dapat digunakan; gunakan ID tugas yang tersedia di database untuk request berdasarkan ID, pembaruan, dan penghapusan.

```http
### POST - Membuat tugas
POST http://localhost:3000/tasks
Content-Type: application/json

{
  "title": "Belajar Prisma ORM",
  "subject": "Pemrograman Web",
  "deadline": "2026-12-15T00:00:00.000Z",
  "priority": "Tinggi"
}

### GET - Mengambil seluruh tugas
GET http://localhost:3000/tasks

### GET - Mengambil tugas berdasarkan ID
GET http://localhost:3000/tasks/1

### PATCH - Mengubah tugas
PATCH http://localhost:3000/tasks/1
Content-Type: application/json

{
  "completed": true
}

### DELETE - Menghapus tugas
DELETE http://localhost:3000/tasks/1
```

## Persistensi Data

Operasi pada `TasksService` menggunakan Prisma Client untuk membaca dan menulis data ke PostgreSQL. Data disimpan dalam tabel database, bukan hanya dalam array sementara di memori aplikasi. Karena itu, data yang sudah berhasil disimpan berada di database dan tetap tersedia ketika server NestJS dihentikan lalu dijalankan kembali, selama database dan konfigurasi koneksinya tetap tersedia.

## Perintah Proyek

Jalankan perintah berikut dari root `taskflow-backend`:

| Perintah | Fungsi |
|---|---|
| `npm install` | Memasang dependensi proyek. |
| `npx prisma generate` | Menghasilkan Prisma Client dari `schema.prisma`. |
| `npx prisma migrate dev` | Menerapkan migrasi database untuk pengembangan. |
| `npm run start:dev` | Menjalankan server NestJS dalam mode watch. |
| `npm run build` | Membangun aplikasi NestJS. |
| `npm test` | Menjalankan unit test dengan Vitest. |
| `npm run test:e2e` | Menjalankan test end-to-end dengan konfigurasi Vitest e2e. |

## Hasil Implementasi

Backend ini mengintegrasikan NestJS dengan PostgreSQL melalui Prisma ORM, menyediakan endpoint CRUD untuk tugas, menerapkan validasi request melalui DTO, serta menyediakan file REST Client untuk pengujian endpoint. Struktur database dan migrasi awal tersedia di direktori `prisma/`.

Dokumentasi ini merangkum implementasi yang ditemukan pada kode. Pengujian langsung terhadap database PostgreSQL dan verifikasi persistensi setelah restart tidak dilakukan sebagai bagian dari penyusunan README.
