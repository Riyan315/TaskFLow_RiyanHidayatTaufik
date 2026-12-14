# React + Vite

## TaskFlow

Frontend TaskFlow menggunakan React dan Vite. Dashboard memakai API NestJS untuk autentikasi dan CRUD tugas.

Jalankan `npm install`, lalu `npm run dev`. Secara default frontend mengakses backend di `http://localhost:3000`. Jika backend memakai alamat lain, isi `VITE_API_URL` (base URL tanpa akhiran `/tasks`) pada environment Vite sebelum menjalankannya.

Pengguna harus mendaftar atau masuk sebelum dashboard dapat dibuka. Access token disimpan di `sessionStorage` untuk sesi tab saat ini, dikirim sebagai `Authorization: Bearer` untuk operasi tugas, dan dihapus saat logout. `sessionStorage` masih dapat dibaca JavaScript same-origin; gunakan HTTPS dan pertahankan perlindungan terhadap XSS. Token browser tidak dapat dicabut oleh endpoint logout saat ini; token JWT tetap valid hingga kedaluwarsa.

Validasi frontend: `npm run build` dan `npm run lint`.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
