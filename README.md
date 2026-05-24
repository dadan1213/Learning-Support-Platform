# Learning Support Platform

Aplikasi belajar full-stack berbasis React dan Express yang menggabungkan materi belajar
dengan project-based learning dari GitHub.

## Fitur Utama

- Registrasi dan login berbasis JWT.
- Login GitHub OAuth dengan verifikasi `state`.
- Discovery repository GitHub berdasarkan bahasa atau pencarian.
- Detail repository dan GitHub Issues terbuka sebagai learning tasks.
- Halaman repository publik pengguna setelah akun GitHub dihubungkan.
- Dashboard materi, video, dan progres pembelajaran.

## Struktur

```text
server/  Express API, MongoDB, JWT, GitHub API/OAuth
web/     React + Vite web application
shared/  Layanan bersama yang disiapkan untuk klien lain
```

## Menjalankan Aplikasi

Prasyarat: Node.js 18+ dan MongoDB yang aktif.

1. Salin nilai pada `server/.env.example` ke `server/.env`, lalu isi `JWT_SECRET`
   dan kredensial GitHub OAuth.
2. Salin nilai pada `web/.env.example` ke `web/.env.local`, lalu isi client ID
   GitHub yang sama.
3. Jalankan backend:

```bash
cd server
npm install
npm run dev
```

4. Pada terminal lain, jalankan frontend:

```bash
cd web
npm install
npm run dev
```

Frontend berjalan di `http://localhost:5173` dan API menggunakan
`http://localhost:5000/api` secara default.

## Konfigurasi GitHub OAuth

Buat GitHub OAuth App dengan konfigurasi pengembangan berikut:

```text
Homepage URL:               http://localhost:5173
Authorization callback URL: http://localhost:5173/auth/github/callback
```

Masukkan `Client ID` ke frontend dan backend. Masukkan `Client Secret` hanya ke
`server/.env`. Aplikasi meminta izin `read:user` dan `user:email`; repository
yang ditampilkan untuk pembelajaran adalah repository publik.

`GITHUB_TOKEN` pada server bersifat opsional dan dapat dipakai untuk menaikkan
batas request discovery publik ke GitHub API.

## Endpoint API

```text
POST /api/auth/register
POST /api/auth/login
POST /api/auth/github/callback
GET  /api/auth/github/profile                  (JWT required)
GET  /api/auth/github/trending/:language
GET  /api/auth/github/search?q=react
GET  /api/auth/github/repo/:owner/:name
GET  /api/auth/github/repo/:owner/:name/issues
GET  /api/materials                            (JWT required)
GET  /api/health
```

## Pemeriksaan Kode

```bash
cd server && npm run check
cd web && npm run lint
cd web && npm run build
```
