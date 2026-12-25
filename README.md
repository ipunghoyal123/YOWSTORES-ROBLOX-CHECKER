# YOWSTORES ROBLOX CHECKER — Vercel edition

Aplikasi untuk membandingkan daftar komunitas dua username Roblox, melihat komunitas yang belum diikuti, dan mengekspor data ke JSON.

## Fitur
- Resolve username menjadi Roblox User ID.
- Ambil daftar komunitas dan role melalui Roblox Groups API.
- Bandingkan berdasarkan Group ID.
- Ekspor JSON per akun dan hasil perbandingan.
- Opsional: tanggal membership dan selisih hari melalui Roblox Open Cloud `createTime`.
- Tidak meminta password, cookie, atau login Roblox.

## Deploy ke Vercel dari GitHub
1. Pastikan isi project berada langsung di root repository: `server.js`, `package.json`, dan folder `public/`.
2. Buka https://vercel.com/new lalu login dengan akun Vercel.
3. Pilih **Import Git Repository** dan pilih repository `yowstores-roblox-checker`.
4. Pada konfigurasi project, biarkan Framework Preset terdeteksi otomatis sebagai Express/Other sesuai deteksi Vercel. Root Directory harus `./`.
5. Tidak perlu Build Command atau Output Directory khusus. Vercel mendeteksi aplikasi Express dari `server.js` dan dependency `express`.
6. Klik **Deploy**. Setelah selesai, buka domain `.vercel.app` yang diberikan.
7. Tes endpoint `https://NAMA-PROJECT.vercel.app/health` dan pastikan respons JSON berisi `ok: true`.

## Mengaktifkan tanggal bergabung (opsional)
Tanggal bergabung hanya tersedia jika Roblox Open Cloud memberikan akses membership untuk akun dan komunitas yang diminta.
1. Buat API key di https://create.roblox.com/credentials.
2. Konfigurasikan izin Open Cloud untuk membaca Group Memberships sesuai scope yang tersedia pada Creator Dashboard. API key harus memiliki akses ke resource komunitas yang ingin diperiksa.
3. Di Vercel buka **Project > Settings > Environment Variables**.
4. Tambahkan nama `ROBLOX_API_KEY`, isi dengan API key Roblox, dan aktifkan untuk Production (serta Preview bila diperlukan).
5. Klik Save, lalu buka **Deployments** dan lakukan **Redeploy** deployment Production terbaru.
6. Jangan pernah memasukkan API key ke file frontend, repository GitHub, atau membagikannya di chat.

Catatan: endpoint wildcard `groups/-/memberships` menggunakan filter `user in ['users/USER_ID']`. Roblox dapat menolak akses pada komunitas tertentu, misalnya karena pengaturan visibilitas membership. Jika akses ditolak, fitur perbandingan komunitas utama tetap tersedia, tetapi tanggal bergabung akan ditampilkan sebagai tidak tersedia.

## Struktur project
- `server.js` — Express API dan server.
- `package.json` — dependency dan konfigurasi Node.js.
- `public/index.html` — tampilan website.

## Catatan Vercel Hobby
Hobby gratis ditujukan untuk penggunaan personal/non-komersial. Jika website digunakan sebagai layanan bisnis atau aktivitas komersial YOWSTORES, periksa ketentuan Vercel dan gunakan paket yang sesuai. Batas pemakaian gratis juga berlaku.
