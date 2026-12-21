# Deploy GECREATIV Studio OS ke Railway

Panduan ini memakai Railway Free plan: hosting Node.js + volume penyimpanan untuk SQLite. Login, data tim, dan integrasi tetap berfungsi.

## Yang perlu diketahui

- Railway Free plan memakai kredit pemakaian bulanan. Cek jumlah kredit di dashboard Railway karena bisa berubah.
- Service gratis tidur setelah beberapa menit tanpa akses. Akses pertama bisa lambat sekitar 30–60 detik.
- Volume Railway menyimpan file SQLite di `/data`. Data tetap ada saat service tidur atau redeploy.
- Free plan memberi volume sampai 0,5 GB. Cukup untuk data aplikasi dan ekspor JSON.
- GitHub Pages tidak cocok untuk mode ini karena tidak bisa menjalankan Node.js.

## File yang sudah disiapkan

- `Dockerfile` — image Node 24 untuk aplikasi.
- `.dockerignore` — mengecualikan file yang tidak perlu dari image.
- `railway.json` — konfigurasi build dan health check.
- `package.json` — script start.
- `server/.env.production.example` — contoh variabel lingkungan.

## 1. Upload ke GitHub

Di folder proyek, jalankan:

```bash
git init
git add Dockerfile .dockerignore railway.json package.json DEPLOY-RAILWAY.md server gecreativ-os
git commit -m "Deploy GECREATIV Studio OS ke Railway"
git branch -M main
git remote add origin https://github.com/USERNAME/gecreativ-os.git
git push -u origin main
```

Ganti `USERNAME` dengan username GitHub Anda. Buat dulu repo kosong bernama `gecreativ-os` di GitHub.

## 2. Buat project di Railway

1. Buka https://railway.com dan login.
2. Klik **New Project → Deploy from GitHub repo**.
3. Pilih repo `gecreativ-os`.
4. Railway membaca `Dockerfile` dan mulai build. Tunggu sampai status **Active**.
5. Buka service, lalu **Settings → Volumes → Add Volume**.
6. Isi mount path: `/data`.
7. Buka tab **Variables**, lalu tambahkan:

```env
NODE_ENV=production
HOST=0.0.0.0
DATABASE_PATH=/data/gecreativ.sqlite
CEO_NAME=Raka Pratama
CEO_EMAIL=gadriecreative@gmail.com
CEO_PASSWORD=KataSandiKuatAnda
```

Catatan:
- `PORT` tidak perlu diisi. Railway mengisi otomatis.
- `CEO_EMAIL` dan `CEO_PASSWORD` dipakai untuk membuat akun CEO pertama.
- Saat login pertama, aplikasi meminta ganti kata sandi sementara.

## 3. Buka aplikasi

1. Buka **Settings → Networking → Generate Domain**.
2. Railway memberi alamat seperti `https://gecreativ-os-production.up.railway.app`.
3. Buka alamat itu, lalu cek `https://alamat-anda/api/health`. Hasilnya harus `{"ok":true,...}`.
4. Login dengan akun CEO, ganti kata sandi, lalu undang tim lewat menu **Tim**.

## 4. Domain sendiri nanti

1. Di Railway, buka **Settings → Networking → Custom Domain**.
2. Masukkan domain, misalnya `app.namaagency.com`.
3. Di registrar domain, tambahkan record DNS yang ditampilkan Railway (biasanya `CNAME` ke alamat Railway).
4. Tunggu sertifikat HTTPS aktif.
5. Tambahkan variabel:

```env
APP_ORIGIN=https://app.namaagency.com
GOOGLE_REDIRECT_URI=https://app.namaagency.com/api/oauth/google-drive/callback
GOOGLE_LOGIN_REDIRECT_URI=https://app.namaagency.com/api/oauth/google/callback
```

6. Kalau memakai login Google atau Google Drive, daftarkan redirect URI baru di Google Cloud Console.

## 5. Update aplikasi

Setelah mengubah kode, commit dan push ke GitHub. Railway build ulang otomatis. Volume `/data` tetap terpasang, jadi data tidak hilang.

## 6. Backup data

- Menu **Pengaturan → Data & backup → Ekspor data** mengunduh file JSON.
- File SQLite ada di volume `/data/gecreativ.sqlite`.
- Lakukan ekspor berkala sebelum update besar.

## Uji lokal dengan Docker (opsional)

```bash
docker build -t gecreativ-os .
docker run --rm -p 3000:3000 \
  -v gecreativ-data:/data \
  -e HOST=0.0.0.0 \
  -e DATABASE_PATH=/data/gecreativ.sqlite \
  -e CEO_EMAIL=gadriecreative@gmail.com \
  -e CEO_PASSWORD=rahasia123 \
  gecreativ-os
```

Buka `http://127.0.0.1:3000`.

## Masalah umum

- **502 atau connection refused**: pastikan variabel `HOST=0.0.0.0` ada.
- **Data hilang setelah deploy**: pastikan volume terpasang di `/data` dan `DATABASE_PATH=/data/gecreativ.sqlite`.
- **Login Google gagal**: `GOOGLE_LOGIN_REDIRECT_URI` harus sama persis dengan redirect URI di Google Cloud Console.
- **Aplikasi lambat dibuka**: service sedang bangun dari mode tidur. Tunggu lalu muat ulang.
- **Kredit habis**: service berhenti sementara sampai siklus bulan berikutnya. Volume tetap aman.
