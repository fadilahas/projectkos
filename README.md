# Cloning To Do — PWA untuk GitHub Pages

Paket ini sudah siap langsung di-upload ke GitHub Pages agar aplikasi To Do menjadi PWA mandiri (bisa diinstal di Android & iPad).

---

## Cara Pasang di GitHub Pages (Gratis & 3 Menit Jadi)

### Langkah 1: Buat Repositori di GitHub
1. Buka [github.com](https://github.com) dan login ke akun Anda.
2. Klik tombol **+** di pojok kanan atas, lalu pilih **New repository**.
3. Beri nama repositori, misalnya: `kosku` (huruf kecil semua tanpa spasi).
4. Pastikan pilih **Public**.
5. Centang **Add a README file** (atau biarkan kosong), lalu klik **Create repository**.

### Langkah 2: Upload File Cloning To Do
1. Di halaman repositori baru Anda, klik tombol **Add file** -> **Upload files**.
2. Ekstrak file zip ini di laptop/komputer Anda.
3. Drag & drop (seret) semua file berikut ke GitHub:
   - `index.html`
   - `manifest.webmanifest`
   - `sw.js`
   - `icon-192.png`
   - `icon-512.png`
   - `apple-touch-icon.png`
   - `icon-180.png`
   - `favicon.ico`
4. Di bagian bawah, klik tombol hijau **Commit changes**.

### Langkah 3: Aktifkan GitHub Pages
1. Di repositori Anda, klik tab **Settings** (di sebelah atas, samping Insights).
2. Di menu samping kiri, klik **Pages**.
3. Pada bagian **Build and deployment**:
   - **Source**: pilih **Deploy from a branch**.
   - **Branch**: pilih `main` (atau `master`), foldernya pilih `/ (root)`.
4. Klik tombol **Save**.
5. Tunggu sekitar 1-2 menit. Refresh halaman Settings Pages, Anda akan melihat link website Anda, contohnya:
   `https://username.github.io/todoapp/`

---

## Cara Instal di Android & iPad

Setelah link GitHub Pages aktif:

### Di HP Android (Chrome)
1. Buka link tersebut di Google Chrome di HP Anda.
2. Biasanya akan langsung muncul banner **Pasang todoapp di HP-mu / Install aplikasi**.
3. Jika tidak muncul otomatis, ketuk menu titik tiga (⋮) di pojok kanan atas Chrome -> pilih **Install aplikasi** (atau **Tambahkan ke Layar Utama**).
4. Aplikasi KosKu akan muncul di daftar aplikasi HP Anda dan bisa dibuka secara offline.

### Di iPad / iPhone (Safari)
1. Buka link tersebut di **Safari**.
2. Ketuk ikon **Bagikan (Share)** (ikon kotak dengan tanda panah ke atas).
3. Gulir ke bawah dan pilih **Tambahkan ke Layar Utama (Add to Home Screen)**.
4. Beri nama lalu ketuk **Tambah**.
5. Ikon KosKu akan langsung ada di layar iPad Anda dan terbuka layar penuh tanpa address bar browser.

---

## Catatan Penting
- **Data tersimpan di perangkat Anda sendiri**, bukan di server. Jadi data tidak akan hilang selama Anda tidak menghapus data browser.
- **Pindahkan data lama**: Jika sebelumnya Anda sudah punya data di KosKu, buka aplikasi lama -> menu **Pengaturan** -> **Cadangan / Backup** -> unduh file cadangan. Lalu di aplikasi baru (GitHub Pages) -> menu **Pengaturan** -> **Restore** -> pilih file cadangan tadi.
- Aplikasi bisa dibuka **tanpa internet** setelah terpasang (karena ada service worker).
