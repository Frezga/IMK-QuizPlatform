# Materi HeuriLab Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development or superpowers:executing-plans. Steps use checkbox syntax for tracking.

**Goal** Mahasiswa dapat membaca 10 prinsip, membandingkan contoh, lalu melanjutkan latihan dengan progres tetap utuh.

**Architecture** Materi dan Arena memakai satu dialog dengan dua tampilan. Palet bersama menyelaraskan kartu dan dialog. Semua interaksi contoh bersifat lokal.

**Tech Stack** Vue 3, Tailwind, Lucide, Vite, Node dan Playwright untuk pengujian.

**Spec** [Desain revisi 2](../specs/2026-12-06-materi-heuristics-revamp-design.md)

## Global Constraints

Semua jalur aplikasi relatif terhadap `heurilab-web`. Pertahankan kontrak dialog, grid 1/2/5 kolom, data misi, timer, penilaian dan dependensi. Ikuti tabel visual dan kriteria bagian 5–8.

## Review Focus

1. Kartu tersempit tetap memuat kalimat lengkap.
2. Keluar saat pengiriman berlangsung tidak meninggalkan perubahan terlambat.
3. Pergantian nomor di direktori menghapus keadaan demo.
4. Fokus dan posisi baca pulih setelah kembali atau menutup.
5. Layar pendek dan pembesaran tetap memberi akses ke footer.

### 1. Naskah dan palet

- [x] Uji keadaan awal dengan `node --test tests/materi.test.js`. Tuntut 10 tema, 2–4 indikator dan kesesuaian skenario, lalu pastikan pengujian gagal sebelum revisi.
- [x] Ubah lima bidang teks `src/data/missionsData.js`. Bandingkan bidang lain dan 26 misi dengan versi awal.
- [x] Pindahkan `getCardTheme(number)` dan palet dari `src/views/MateriView.vue` ke `src/data/heuristicThemes.js`. Tambahkan `accent` berupa warna heksadesimal.
- [x] Jalankan kembali uji Node, cek panjang kartu pada 1024 px dan simpan perubahan.

### 2. Perbandingan

- [x] Pastikan tombol “Lihat contoh visual” belum tersedia di versi lama.
- [x] Buat `src/components/common/HeuristicVisualExample.vue` dengan prop `heuristic` berupa objek materi. Ekspos `reset()` dan `focusTitle()`, emit `back` dan kelola tombol ulang di footer dialog induk. Implementasikan tabel bagian 4.
- [x] Uji hasil #01, #03, #05, #09, pengulangan, keluar saat mengirim, dan enam ilustrasi tanpa fokus tiruan. Simpan perubahan.

### 3. Dialog dan verifikasi

- [x] Di `src/components/common/TheoryDetailModal.vue`, gunakan dialog native, dua tampilan, tema aktif dan kontrak lama. Uji Escape, Tab, kembali, ganti nomor, buka ulang dan navigasi.
- [x] Jalankan `npm run build` dan `npm run preview`. Uji Materi pada ukuran bagian 8 serta integrasi Arena latihan dan tantangan, termasuk layar pendek, fokus, waktu dan progres. Simpan bukti visual dan hasil uji.
- [x] Periksa diff, koreksi regresi, jalankan kembali pengujian dan simpan hasil final.

## Hasil verifikasi · 6 Desember 2026

- Build Vite lulus. Dua uji Node lulus. Perbandingan dengan `ea8c98e` memastikan 26 misi dan metadata 10 prinsip identik.
- Chromium melalui Playwright menguji hasil produksi dalam sesi tamu lokal. Kombinasi 10 prinsip × 2 tampilan × 7 ukuran layar lulus pemeriksaan lebar. Ukuran yang dipakai adalah 320 × 568, 390 × 844, 512 × 384, 768 × 1024, 844 × 390, 1024 × 768 dan 1440 × 900. Ringkasan kartu muat pada semua ukuran. Filter diuji dengan progres kosong.
- Empat demo dapat diulang dan enam ilustrasi tidak memiliki tombol tiruan yang menerima fokus. Uji papan ketik meliputi Tab, Shift+Tab, Enter, Spasi dan Escape. Pada layar 320 × 568, posisi gulir sebelum dan sesudah kembali sama, yaitu 320 px. Mode pengurangan gerak meniadakan animasi modal.
- Dari #09, tombol simulasi membuka latihan H9_01 dan isian email tetap ada setelah mencoba demo voucher. Di tantangan, berpindah dari pengiriman pesan yang masih berjalan ke #03 lalu #10 berhasil. Waktu naik dari 00∶05 ke 00∶10 dan direktori kembali ke #01 setelah dibuka ulang.
- Peninjauan menghasilkan perbaikan pada token kuning, fokus judul saat pembukaan dan ikon sampul #06. Dialog native mengisolasi konten latar. Footer tetap berada di induk agar tombol latihan dan ulang mengikuti satu aturan tampilan.
- Bukti visual tersedia untuk [ringkasan](../../../qa-materi/summary.png), [HP](../../../qa-materi/mobile.png), [#04](../../../qa-materi/prinsip-4.png), [#05](../../../qa-materi/prinsip-5.png), [#06](../../../qa-materi/demo.png), [#08](../../../qa-materi/prinsip-8.png) dan [#09](../../../qa-materi/prinsip-9.png).

**Batas verifikasi** Pengujian memakai Chromium dengan sumber lokal dan font cadangan jika font eksternal tidak tersedia. Lebar 512 px menyimulasikan ruang baca pada pembesaran 200% dari 1024 px. Zoom browser sesungguhnya, pembaca layar fisik, akun dengan progres tersimpan, dan uji pemahaman bersama mahasiswa belum diuji.
