# TaskFLow_RiyanHidayatTaufik
# TaskFlow – Student Task Management

TaskFlow adalah aplikasi manajemen tugas mahasiswa berbasis web yang dirancang untuk membantu mahasiswa mengelola tugas kuliah, memantau deadline, menentukan prioritas, dan melihat progres penyelesaian tugas.

##  Teknologi yang Digunakan

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- NestJS
- TypeScript
- Class Validator
- REST API
- In-memory Array (penyimpanan sementara)

##  Fitur Aplikasi

- Dashboard untuk melihat ringkasan tugas.
- Menambahkan tugas baru.
- Mengedit informasi tugas.
- Mengubah status tugas menjadi selesai.
- Menghapus tugas.
- Melihat daftar tugas berdasarkan deadline.
- Menentukan tingkat prioritas tugas.
- Kalender tugas.
- Halaman tugas yang telah selesai.

##  Struktur Proyek

```text
TaskFlow/
│
├── taskflow-frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── taskApi.js
│   │   ├── components/
│   │   ├── views/
│   │   └── App.jsx
│   └── package.json
│
├── taskflow-backend/
│   ├── src/
│   │   ├── tasks/
│   │   │   ├── dto/
│   │   │   ├── entities/
│   │   │   ├── tasks.controller.ts
│   │   │   ├── tasks.service.ts
│   │   │   └── tasks.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
│
└── README.md
```

##  Cara Menjalankan Aplikasi

Pastikan Node.js dan npm sudah terinstal.

### 1. Menjalankan Backend

Buka terminal dan masuk ke folder backend:

```bash
cd taskflow-backend
```

Install dependencies:

```bash
npm install
```

Jalankan server:

```bash
npm run start:dev
```

Backend berjalan pada:

```text
http://localhost:3000
```

### 2. Menjalankan Frontend

Buka terminal baru dan masuk ke folder frontend:

```bash
cd taskflow-frontend
```

Install dependencies:

```bash
npm install
```

Jalankan aplikasi:

```bash
npm run dev
```

Buka alamat frontend yang ditampilkan Vite, biasanya:

```text
http://localhost:5173
```

## 🔌 API Endpoints

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/tasks` | Mengambil semua tugas |
| GET | `/tasks/:id` | Mengambil tugas berdasarkan ID |
| POST | `/tasks` | Menambahkan tugas |
| PATCH | `/tasks/:id` | Memperbarui tugas |
| DELETE | `/tasks/:id` | Menghapus tugas |

### Contoh Request POST

```json
{
  "title": "Membuat Backend TaskFlow",
  "subject": "Pemrograman Web",
  "deadline": "2026-11-30",
  "priority": "Tinggi"
}
```

### Contoh Response

```json
{
  "id": 1,
  "title": "Membuat Backend TaskFlow",
  "subject": "Pemrograman Web",
  "deadline": "2026-11-30",
  "priority": "Tinggi",
  "completed": false
}
```

##  Validasi dan Error Handling

Backend menggunakan DTO dan `class-validator` untuk memvalidasi data yang diterima.

Beberapa aturan validasi:
- Judul tugas wajib diisi.
- Judul tugas maksimal 100 karakter.
- Mata kuliah wajib diisi.
- Deadline harus berupa tanggal yang valid.
- Prioritas harus berupa Rendah, Sedang, atau Tinggi.

Skenario error yang ditangani:
- HTTP 400 – Bad Request: data yang dikirim tidak valid.
- HTTP 404 – Not Found: tugas dengan ID yang diminta tidak ditemukan.
- HTTP 409 – Conflict: judul tugas sudah digunakan.

##  Penyimpanan Data

Saat ini backend menggunakan in-memory array sebagai media penyimpanan data sementara. Data akan kembali kosong ketika server backend dihentikan atau direstart.

##  Pengujian API

Pengujian endpoint dilakukan menggunakan REST Client pada Visual Studio Code dengan file `tasks.http`.

Pengujian meliputi:
- Create Task
- Read Tasks
- Update Task
- Delete Task
- Validasi input tidak valid
- Penanganan data yang tidak ditemukan

---

**TaskFlow – Manage Your Tasks, Organize Your Future.**
