# CloudPioneer — Aplikasi Front-end (Tugas 12 PaaS)

Aplikasi front-end React + Vite yang dibuat untuk memenuhi Tugas 12 mata kuliah
Komputasi Awam dan Terdistribusi. Aplikasi memiliki 2 halaman:

- `/` (Beranda) — halaman utama + fitur.
- `/team` (Profil Anggota) — **wajib**: memuat seluruh profil anggota kelompok beserta peran.

## Teknologi
- React 18 + React Router 6
- Vite 5 (build tool)
- CSS murni (tanpa framework) — desain responsif, tema gelap dengan gradien.

## Struktur
```
app/
├── index.html
├── package.json
├── vercel.json          # konfigurasi deploy Vercel (SPA rewrite)
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── components/ (Navbar, Footer)
    ├── data/members.js   # <-- UBAH nama & NIM anggota di sini
    └── pages/ (Home, Team)
```

## Menjalankan lokal
```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil produksi di folder dist/
```

## Mengganti data anggota
Edit `src/data/members.js`. Ganti `name` dan `nim` (saat ini placeholder),
peran (`role`) sudah dibagikan. Tambah/hapus objek untuk menyesuaikan jumlah anggota.

## Deploy ke Vercel
Lihat `PANDUAN-DEPLOY.md` di folder utama.