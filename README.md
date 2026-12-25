# YOWSTORES Roblox Checker

Web app untuk:
- Mencari akun Roblox berdasarkan username.
- Membandingkan komunitas berdasarkan Group ID.
- Menampilkan komunitas yang belum diikuti masing-masing akun.
- Mengekspor daftar komunitas tiap akun dan hasil perbandingan ke JSON.
- Membuka dan membaca file JSON hasil ekspor.

## Jalankan lokal
1. Install Node.js 18 atau lebih baru.
2. Buka terminal di folder project.
3. Jalankan `npm install`.
4. Jalankan `npm start`.
5. Buka `http://localhost:3000`.

## Deploy ke Render
1. Upload seluruh isi folder ini ke repository GitHub.
2. Di Render pilih **New +** > **Blueprint**.
3. Hubungkan repository tersebut. Render akan membaca `render.yaml`.
4. Tunggu proses deploy selesai, lalu buka URL Render yang diberikan.

## Bentuk JSON
Ekspor per akun memuat `userId`, `username`, `displayName`, `fetchedAt`, dan array `groups`.
Setiap komunitas memuat `groupId`, `name`, `description`, `memberCount`, `isVerified`, `role`, dan `roleId`.

## Catatan
- Menggunakan endpoint publik Roblox Users API dan Groups API.
- Tidak meminta password, cookie, atau login Roblox.
- Hanya membaca komunitas yang terlihat melalui API publik; bukan mengundang atau join otomatis.
- Roblox dapat menerapkan rate limit atau mengubah kebijakan API. Jika gagal, tunggu lalu coba lagi.



## Fitur tanggal bergabung (opsional)
Fitur selisih hari bergabung menggunakan Roblox Open Cloud `ListGroupMemberships` dan field `createTime`. Untuk mengaktifkannya:
1. Buat Roblox Open Cloud API Key di Creator Dashboard.
2. Berikan izin/permission membaca group memberships untuk komunitas yang ingin diperiksa, sesuai opsi yang tersedia di dashboard Roblox.
3. Di Render, buka service > **Environment** > **Add Environment Variable**.
4. Tambahkan `ROBLOX_API_KEY` sebagai key dan API key sebagai value. Jangan pernah menaruh API key di kode frontend atau membagikannya.
5. Simpan perubahan dan redeploy service.

Catatan penting:
- Fitur ini hanya bekerja jika Open Cloud mengizinkan pembacaan membership untuk komunitas tersebut.
- Komunitas yang menyembunyikan member list dari non-member dapat mengembalikan 403.
- Jika tidak ada API key atau akses ditolak, fitur perbandingan komunitas utama tetap berfungsi; tanggal hanya ditandai tidak tersedia.
- Selisih hari dihitung dari `createTime` Roblox, bukan perkiraan.
