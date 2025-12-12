# Panduan Deploy ke GitHub & Vercel

Berikut adalah cara menyimpan kode Anda ke GitHub dan membuat website online menggunakan Vercel (Hosting terbaik untuk Next.js).

## 1. Persiapan GitHub
1.  Buka [GitHub.com](https://github.com) dan login.
2.  Buat **Repository Baru** (Klik tombol `+` di pojok kanan atas > **New repository**).
3.  Beri nama (contoh: `inhilcargo-web`).
4.  Pilih **Public** atau **Private** (terserah Anda).
5.  **JANGAN** centang "Add a README", "Add .gitignore", dll (biarkan kosong).
6.  Klik **Create repository**.

## 2. Upload Kode dari Terminal
Kembali ke terminal VS Code Anda, pastikan masih di folder `inhilcargo`.

1.  **Stop server** jika sedang jalan (Tekan `Ctrl + C`).
2.  Jalankan perintah berikut satu per satu:

```powershell
# 1. Inisialisasi Git (jika belum)
git init

# 2. Tambahkan semua file
git add .

# 3. Simpan perubahan (Commit)
git commit -m "Upload pertama website inhilcargo"

# 4. Hubungkan ke GitHub (Ganti URL dengan URL repository Anda dari langkah 1)
# Contoh: git remote add origin https://github.com/USERNAME/inhilcargo-web.git
git remote add origin https://github.com/USERNAME/NAMA-REPO-ANDA.git

# 5. Push (Upload)
git push -u origin main
```
*Catatan: Jika diminta login, ikuti petunjuk di layar.*

## 3. Deploy Gratis ke Vercel (Agar bisa diakses semua orang)
Cara termudah agar website Next.js online adalah lewat Vercel (Gratis).

1.  Buka [Vercel.com](https://vercel.com) dan login dengan akun GitHub Anda.
2.  Klik **Add New...** > **Project**.
3.  Pilih repository `inhilcargo-web` yang baru saja Anda upload.
4.  Klik **Import**.
5.  Klik **Deploy**.
6.  Tunggu sebentar, dan website Anda akan online dengan link seperti `inhilcargo-web.vercel.app`.

## Alternatif: GitHub Pages
Jika wajib menggunakan GitHub Pages (sedikit lebih rumit untuk Next.js App Router):
1.  Buka file `next.config.mjs`.
2.  Ubah isinya menjadi:
    ```javascript
    /** @type {import('next').NextConfig} */
    const nextConfig = {
      output: 'export',  // Wajib untuk GitHub Pages
      images: { unoptimized: true } // Wajib karena GitHub Pages tidak support optimasi gambar Next.js
    };
    export default nextConfig;
    ```
3.  Jalankan `npm run build`.
4.  Folder `out` yang muncul adalah yang harus di-upload ke GitHub Pages.

> **Rekomendasi**: Gunakan **Vercel** karena lebih mudah, otomatis update saat Anda push ke GitHub, dan fitur Next.js berjalan 100%.
