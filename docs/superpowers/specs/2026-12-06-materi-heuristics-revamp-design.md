# Materi 10 Heuristik Nielsen di HeuriLab

**Spesifikasi desain · 6 Desember 2026 · Revisi 2**

**Lingkup** Halaman Materi, modal teori di Materi dan Arena, serta isi sepuluh prinsip di `heurilab-web`.

**Status** Rancangan untuk ditinjau. Daftar uji di bagian 8 berlaku untuk implementasi berikutnya.

## 1. Hasil belajar dan batas perubahan

Setelah membaca satu prinsip, mahasiswa IMK dapat menyebutkan dampaknya bagi pengguna, menunjukkan bukti di layar, dan menjelaskan mengapa satu rancangan lebih membantu. Saat demo, dosen dapat menelusuri hubungan antara prinsip, contoh, dan latihan tanpa meninggalkan alur belajar.

Pertahankan identitas neo-brutalism HeuriLab dari kartu hingga contoh terkecil. Mahasiswa yang membuka kartu #03 harus langsung mengenali ikon, warna, dan nomor yang sama di kedua tampilan modal. Gunakan gaya bahasa yang akrab, sopan, dan tepat secara konsep.

**Yang tetap berlaku**

- Grid Materi tetap satu kolom, dua kolom mulai `sm`, dan lima kolom mulai `lg`. Saat semua prinsip tampil pada desktop, susunannya tetap 5 × 2. Pertahankan filter, status, persentase, urutan, dan tombol kartu.
- Pertahankan judul resmi berbahasa Inggris, nomor dua digit, kode, `missionCode`, `isFocus`, dan `quizType`. Hanya lima bidang teks pada bagian 3 yang ditulis ulang di `HEURISTICS_DATA`.
- Pertahankan soal, petunjuk, penilaian, nyawa, XP, badge, penyimpanan progres, ekspor penelitian, serta logika `useGameSession.js`. Contoh memakai data fiktif lokal tanpa permintaan jaringan, akun, atau pencatatan jawaban.
- Pertahankan perilaku waktu Arena. Ketika penghitung aktif, waktu membaca teori tetap masuk ke `timeSpentSeconds`. Jangan memulai ulang, menghentikan, atau menambahkan penghitung saat modal dibuka. Hasil pengukuran mencakup waktu membaca dan mengerjakan soal.

## 2. Pilihan desain dan alur belajar

| Pendekatan | Manfaat | Konsekuensi |
| --- | --- | --- |
| **Kartu catatan dengan dua tampilan dalam satu modal (dipilih)** | Ringkasan langsung terbaca. Contoh punya ruang sendiri dan Arena tetap terpasang. | Perlu satu klik untuk melihat contoh dan aturan kembali yang konsisten. |
| Ringkasan dan contoh dalam satu halaman panjang | Seluruh isi terlihat saat menggulir. | Pada HP, dua contoh memperpanjang jarak ke tindakan berikutnya. |
| Dua tab permanen | Pengguna mudah berpindah berulang kali. | Deretan tab bersaing dengan pemilih 01–10 di Arena dan menyita tinggi layar. |

**Urutan utama** Buka kartu → baca ringkasan → lihat contoh visual → bandingkan hasil → kembali ke ringkasan → coba simulasi terkait. Mahasiswa yang sudah siap boleh langsung mencoba simulasi dari ringkasan.

### Pintu masuk

| Asal | Prinsip saat dibuka | Pilihan 01–10 | Coba simulasi terkait |
| --- | --- | --- | --- |
| Materi | Nomor kartu yang dipilih | Tersembunyi | Tampil di Ringkasan, meneruskan `missionCode` ke alur latihan yang ada |
| Arena latihan | Nomor dari misi aktif | Tersembunyi jika nomor tersedia | Tersembunyi |
| Arena tantangan | Selalu #01 sebagai titik awal netral | Tampil di kedua tampilan | Tersembunyi |

Jika nomor belum tersedia di Arena latihan, gunakan direktori netral yang sama seperti saat nilai awal kosong. Di tantangan, semua nomor mendapat bobot visual yang sama kecuali nomor yang sedang dibaca. Jangan memilih, menandai, atau mengurutkan berdasarkan jawaban misi aktif.

### Anatomi dan perilaku modal

1. **Kepala modal** memuat ikon, nomor, judul lengkap, dan tombol × berlabel aksesibel “Tutup materi”. Hapus label jenis simulasi. Jumlah soal tetap di kartu. Tempatkan pemilih nomor setelah judul jika direktori aktif.
2. **Ringkasan** menampilkan satu kalimat inti pada bidang krem dengan garis tepi tinta, penjelasan singkat, lalu “Yang perlu dicek di layar”. Gunakan ikon centang dan daftar biasa agar poin terbaca sebagai panduan. Letakkan tombol “Lihat contoh visual” setelah daftar. Footer memuat “Tutup” dan, jika diizinkan, “Coba simulasi terkait”.
3. **Contoh visual** mempertahankan kepala dan nomor. Awali isi dengan “Kembali ke ringkasan”, judul skenario, dan satu kalimat tugas. Tampilkan “Pelanggaran” di kiri dan “Penerapan tepat” di kanan. Setiap panel berisi label berikon, miniatur, lalu penjelasan akibatnya. Footer memuat “Tutup” serta “Ulangi contoh” hanya untuk empat demo interaktif.
4. **Saat berpindah** ke contoh, gulir isi ke atas dan fokuskan judul skenario. Saat kembali, pulihkan posisi ringkasan dan fokus ke tombol “Lihat contoh visual”. Saat memilih nomor lain, tampilkan ringkasan prinsip baru dari atas, kosongkan status demo lama, dan pertahankan fokus pada nomor yang dipilih. Memilih ulang nomor aktif tidak mengubah tampilan.
5. **Saat menutup** lewat ×, “Tutup”, Escape, atau klik langsung pada latar, tutup seluruh modal dan kembalikan fokus ke pemicu. Klik di dalam panel tidak menutupnya. Pembukaan berikutnya selalu dimulai dari Ringkasan sesuai tabel, termasuk jika nomor sama. Saat memulai latihan, tutup modal dan lanjutkan navigasi yang ada satu kali.

## 3. Pedoman penulisan dan contoh lengkap

Gunakan bahasa Indonesia sehari-hari yang layak dipresentasikan. Sapa pembaca dengan “kamu” saat mengajak mencoba. Pakai istilah yang terlihat di contoh, jelaskan akibatnya, dan hindari pembuka berulang seperti “Sistem harus selalu…”. Variasikan jumlah poin sesuai kebutuhan. Jangan menjanjikan satu pola desain berlaku untuk semua situasi.

| Bidang | Aturan penerimaan |
| --- | --- |
| `shortSummary` | Satu kalimat konkret untuk kartu dan pembuka modal. Target awal 45–70 karakter. Uji hasilnya pada kartu tiga baris di lebar tersempit dan pendekkan jika terpotong. |
| `theoryExplanation` | Dua atau tiga kalimat yang menghubungkan situasi, keraguan pengguna, dan manfaat prinsip. Hindari mengulang ringkasan. |
| `uiIndicators` | Dua sampai empat pertanyaan singkat yang dapat dijawab lewat pengamatan layar atau satu tindakan. |
| `badExample` | Satu kalimat yang menjelaskan kesulitan pada miniatur pertama. |
| `goodExample` | Satu kalimat yang menjelaskan perubahan dan manfaatnya pada tugas yang sama. |

**Contoh naskah #01 · Visibility of System Status**

- **Ringkasan** “Tunjukkan apakah suatu tindakan masih diproses atau sudah selesai.”
- **Penjelasan** “Kamu sudah menekan Kirim, tetapi tampilan percakapan tetap sama. Tanpa tanda bahwa pesan sedang diproses, kamu bisa mengirimnya dua kali.”
- **Yang perlu dicek di layar**
  - “Apa yang langsung berubah setelah kamu menekan Kirim?”
  - “Bisakah kamu membedakan pesan yang masih dikirim dari yang sudah terkirim?”
- **Pelanggaran** “Percakapan tidak berubah, jadi kamu ragu apakah pesan sudah dikirim.”
- **Penerapan tepat** “Status di bawah pesan menunjukkan kapan pengiriman selesai.”

Gunakan ringkasan umum yang sama pada kartu dan pembuka modal. Tempatkan detail skenario di penjelasan dan contoh.

### Draf ringkasan kartu #02–#10

| Prinsip | Kalimat pembuka |
| --- | --- |
| #02 · Match Between System and the Real World | Pakai istilah dan satuan yang akrab bagi pengguna. |
| #03 · User Control and Freedom | Beri pengguna cara untuk keluar atau membatalkan tindakan. |
| #04 · Consistency and Standards | Gunakan tanda yang sama untuk fungsi yang sama. |
| #05 · Error Prevention | Cegah pilihan yang keliru sebelum pengguna melanjutkan. |
| #06 · Recognition Rather than Recall | Tampilkan pilihan agar pengguna tak perlu mengingat semuanya. |
| #07 · Flexibility and Efficiency of Use | Sediakan jalan pintas untuk tugas yang sering diulang. |
| #08 · Aesthetic and Minimalist Design | Tonjolkan informasi yang dibutuhkan untuk tugas saat ini. |
| #09 · Help Users Recognize, Diagnose, and Recover from Errors | Jelaskan apa yang salah dan cara memperbaikinya. |
| #10 · Help and Documentation | Sediakan panduan yang mudah ditemukan saat dibutuhkan. |

## 4. Sepuluh skenario yang akan dibuat

Setiap pasangan memakai tugas, data, ukuran huruf, dan bingkai yang sama. Ubah hanya bagian yang menjelaskan prinsip. Kolom terakhir merangkum pelajaran yang perlu muncul pada keterangan. Label kontrol di bawah merupakan acuan naskah.

| No. dan fokus | Tugas pengguna | Pelanggaran | Penerapan tepat dan pelajaran |
| --- | --- | --- | --- |
| **01 · Status sistem** | Kirim “Aku sudah sampai” di percakapan. | Setelah Kirim ditekan, layar diam sampai pesan muncul. | Gelembung pesan langsung muncul dengan “Mengirim…” lalu “Terkirim”. Pengguna tahu tindakannya diterima. |
| **02 · Kesesuaian dengan dunia nyata** | Atur suhu ruang ke 24 °C. | Pengatur suhu menampilkan skala internal 0–100 tanpa satuan. | Skala memakai derajat Celsius seperti termostat. Pengguna dapat memilih suhu tanpa mengonversi angka. |
| **03 · Kendali pengguna** | Pindahkan lagu ke awal antrean lalu batalkan. | Urutan langsung berubah dan pengguna harus menyusunnya kembali secara manual. | “Urungkan” mengembalikan urutan semula dalam satu langkah. |
| **04 · Konsistensi dan standar** | Temukan episode tersimpan di dua layar podcast. | Ikon penanda di beranda berubah menjadi bintang di halaman serial untuk fungsi yang sama. | Ikon penanda dan maknanya tetap sama di kedua layar sehingga fungsi mudah dikenali. |
| **05 · Pencegahan kesalahan** | Pilih dua kursi bioskop untuk dua penonton. | Kursi A2 yang telah dipilih dapat ditambahkan lagi sebagai tiket kedua. | Memilih A2 lagi membatalkan pilihan itu. Hanya dua kursi berbeda yang dapat memenuhi pesanan. |
| **06 · Mengenali pilihan** | Buka kembali buku yang baru dibaca. | Pencarian meminta judul lengkap dari ingatan. | Bagian “Terakhir dibaca” memperlihatkan sampul dan judul sehingga pembaca dapat mengenali bukunya. |
| **07 · Efisiensi penggunaan** | Tandai beberapa surat sebagai sudah dibaca. | Setiap surat harus dibuka dan ditandai sendiri. | Pengguna dapat menandai satu surat atau memilih beberapa sekaligus. Jalur cepat tersedia bagi pengguna rutin. |
| **08 · Desain minimalis** | Cari peron dan jam berangkat di tiket kereta. | Kode pemesanan, tanggal cetak, rincian tarif, peron, dan jam diberi penekanan yang sama. | Jam dan peron paling menonjol. Informasi sekunder tetap tersedia di “Rincian tiket”. |
| **09 · Pemulihan kesalahan** | Gunakan voucher dengan spasi yang tidak sengaja tersalin. | Setelah diajukan, muncul “Voucher gagal” tanpa petunjuk. | Pesan menunjukkan letak spasi dan menyediakan “Hapus spasi”, lalu pengguna dapat mencoba lagi tanpa mengetik ulang. |
| **10 · Bantuan dan dokumentasi** | Aktifkan teks terjemahan pada pemutar video. | Bantuan hanya mendefinisikan fitur tanpa menjelaskan cara memakainya. | Panduan di dekat pemutar memberi urutan “Buka Setelan → pilih Teks → pilih bahasa”. Pengguna dapat mengikuti langkahnya langsung. |

### Perilaku empat demo

Gunakan satu tombol pemicu bersama di atas pasangan agar kedua hasil mudah dibandingkan. Pada HP, tampilkan ringkasan hasil kedua sisi di dekat pemicu melalui satu area status. Kontrol pemulihan hanya ada pada sisi yang menyediakannya. “Ulangi contoh” mengembalikan kedua panel ke keadaan awal tanpa menutup modal.

| No. | Keadaan awal dan aksi | Hasil yang dapat diuji |
| --- | --- | --- |
| 01 | Pesan siap. Tekan “Kirim”. | Kiri diam, kanan segera menampilkan “Mengirim…”. Setelah sekitar 1,5 detik keduanya menampilkan pesan, kanan menampilkan “Terkirim”. Cegah pengiriman berulang selama proses dan bersihkan jeda saat keluar. |
| 03 | Antrean A, B, C. Tekan “Pindahkan C ke awal”. | Keduanya menjadi C, A, B. “Urungkan” di kanan mengembalikan A, B, C. Kiri tetap C, A, B. |
| 05 | A2 sudah dipilih satu kali. Tekan “Pilih A2 lagi”. | Kiri mencatat A2 dua kali. Kanan menghapus A2 dari pilihan dan menampilkan “0 dari 2 kursi dipilih”. Tampilkan kedua denah dan daftar kursi agar perbedaan terlihat. |
| 09 | Kode “HEMAT 10” sudah terisi. Tekan “Gunakan voucher”. | Kedua sisi menolak input. Di kanan, “Hapus spasi” menghasilkan “HEMAT10”. “Coba lagi” menampilkan “Voucher diterapkan”. Kiri tetap menampilkan kegagalan umum. |

Untuk #02, #04, #06, #07, #08, dan #10, gunakan ilustrasi HTML statis dengan label “Ilustrasi”. Elemen tiruan tidak menerima fokus, efek hover, atau kursor klik. Seluruh demo tetap bisa dipahami lewat keterangannya.

### Pemisahan materi dari soal

Bank soal saat rancangan ini disusun memuat 26 misi. Periksa kembali data aktual sebelum rilis. Kesamaan prinsip memang diperlukan. Hindari menyalin kombinasi tugas, elemen bermasalah, teks opsi, dan pola perbaikan yang mengungkap jawaban tertentu.

- Bandingkan setiap pasangan dengan `title`, `instruction`, `reasonOptions`, petunjuk, dan `designRecommendation` seluruh misi. Periksa juga indikator serta penjelasannya. Mengganti nama aplikasi saja belum cukup.
- Contoh #05 sengaja memakai pilihan kursi ganda. Keranjang belanja, kalender tiket, penghapusan permanen, dan transfer dana sudah dipakai di soal. Bedakan #05 yang mencegah pilihan keliru dari #09 yang membantu setelah pengajuan gagal.
- Gunakan data contoh mandiri. Komponen contoh hanya menerima prinsip dan isi materi. Jangan membaca misi aktif, jawaban, penanda elemen, atau opsi alasan untuk menyusun contoh.
- Sebelum menerima satu skenario, minta peninjau menyebutkan konsep yang dipelajari dan memeriksa apakah contoh mengarahkan langsung ke satu pilihan jawaban. Jika ya, ganti situasi atau mekanisme interaksinya dan ulangi pemeriksaan.

## 5. Sistem visual neo-brutalism HeuriLab

Acuan utama adalah `src/style.css`, kartu di `src/views/MateriView.vue`, dan tombol Teori di `src/views/ArenaView.vue`. Pertahankan karakter tegas lewat garis luar, bidang warna datar, tipografi tebal, dan bayangan keras. Beri teks penjelasan cukup ruang putih.

| Unsur | Aturan desain |
| --- | --- |
| Dasar | Latar krem `#FFF9EE`, permukaan putih `#FFFFFF`, tinta dan garis utama `#1E1B2E`, teks sekunder `#656178` pada bidang terang. Gunakan token tema yang ada. Variabel `--hl-border` berwarna terang, jadi gunakan `border-hl-border` atau warna tinta untuk garis utama. |
| Bentuk | Bingkai modal `rounded-3xl`, kartu dan panel `rounded-2xl`, wadah ikon `rounded-xl`, tombol dan nomor berbentuk pil mengikuti HeuriLab. Garis utama 2 px. Hindari menumpuk kotak dan bayangan pada tiap paragraf. |
| Bayangan | Kartu mempertahankan offset 4 × 4 px sesuai prinsip. Modal 6 × 6 px sesuai prinsip. Tombol utama 2 × 2 px warna tinta. Seluruhnya tanpa blur. Hindari gradien, efek kaca di panel, dan bayangan lembut berlapis. |
| Tipografi | Plus Jakarta Sans. Judul modal 20–24 px bobot 800, judul bagian 16 px bobot 800, isi 14–16 px dengan tinggi baris sekitar 1,5, label 12–14 px tebal. Angka memakai `tabular-nums`. Judul modal selalu utuh. |
| Kepala modal | Warna prinsip memenuhi bidang kepala. Ikon Lucide dan nomor dalam wadah putih bergaris tinta. Gunakan judul bertinta gelap. Jika kontras kurang, tempatkan judul pada bidang putih. Sisakan ruang tetap untuk ×. |
| Aksi | “Lihat contoh visual” memakai kuning `#FFD43B` dengan tinta gelap. “Coba simulasi terkait” mempertahankan biru `#38BDF8`. “Tutup”, “Kembali”, dan “Ulangi” memakai permukaan putih. Nomor aktif memiliki garis tebal, isian aksen, dan status programatis. |
| Perbandingan | Label “Pelanggaran” memakai ikon peringatan, koral `#FF6B6B` dan latar muda `#FFE4E6`. “Penerapan tepat” memakai ikon centang, mint `#20D49B` dan latar `#D1FAE5`. Biarkan isi miniatur berwarna netral agar perbedaan fungsi terlihat. |
| Gerak | Pertahankan transisi modal sekitar 160–200 ms. Tombol terangkat 1–2 px saat ditunjuk dan turun saat ditekan. Hormati preferensi pengurangan gerak dengan meniadakan perpindahan dan skala. |

### Palet yang diwarisi dari kartu

Simpan nilai berikut satu kali di `src/data/heuristicThemes.js`. Pakai kunci string dua digit untuk seluruh prinsip, termasuk `"10"`. Pertahankan warna ikon kartu yang ada. Pisahkan warna teks judul modal dari warna ikon.

| No. | Aksen | Ikon Lucide | No. | Aksen | Ikon Lucide |
| --- | --- | --- | --- | --- | --- |
| 01 | `#32B5F6` | BarChart3 | 06 | `#FF9D6E` | Eye |
| 02 | `#FFC83D` | Globe | 07 | `#76CE37` | Gauge |
| 03 | `#FF7BC3` | RotateCcw | 08 | `#FF6B6B` | Sparkles |
| 04 | `#20D49B` | Equal | 09 | `#38BDF8` | LifeBuoy |
| 05 | `#8B6BFF` | ShieldAlert | 10 | `#FBBF24` | HelpCircle |

Warna prinsip menunjukkan identitas. Label dan ikon menyatakan hasil perbandingan. Periksa khusus #04 dan #08 karena aksennya juga dipakai pada label hasil. Pastikan arti kedua panel tetap terbaca dalam tampilan monokrom.

Khusus #05, tinta `#1E1B2E` pada ungu `#8B6BFF` menghasilkan rasio kontras sekitar 4,51∶1. Pertahankan kedua warna pada opasitas penuh. Tempatkan teks sekunder di permukaan putih. Periksa kembali jika ada lapisan warna tambahan.

## 6. Ukuran layar, fokus, dan aksesibilitas

- **Desktop** Gunakan satu modal dengan lebar maksimum 48 rem untuk kedua tampilan agar bingkai tidak meloncat. Beri jarak dalam 24 px dan sela panel 16 px. Saat lebar isi tersedia setidaknya 36 rem, tampilkan kedua contoh sejajar dengan bagian atas miniatur segaris.
- **HP dan layar pendek** Sisakan tepi layar 12–16 px termasuk ruang untuk bayangan. Gunakan tinggi maksimum sekitar 90dvh, jarak dalam 16 px dan satu kolom saat isi kurang dari 36 rem. Urutan bacanya selalu pelanggaran lalu perbaikan. Izinkan nomor dan tombol membungkus. Hindari gulir horizontal dan area gulir bersarang.
- **Ruang baca** Pakai satu area gulir vertikal untuk isi. Bila kepala, direktori, dan footer menyisakan ruang baca terlalu sempit, masukkan direktori dan footer ke alur gulir yang sama. Pada layar terpendek, izinkan seluruh panel bergulir agar semua kontrol tetap terjangkau. Kunci gulir halaman di belakang dan pulihkan saat keluar.
- **Papan ketik** Pertahankan `role="dialog"`, `aria-modal="true"`, dan judul terhubung lewat `aria-labelledby`. Saat dibuka, fokuskan judul dengan `tabindex="-1"`. Tab dan Shift+Tab berputar di modal. Latar tidak menerima fokus atau tindakan. Escape menutup modal dari kedua tampilan. Gunakan tombol HTML asli, `aria-pressed` pada pemilih nomor, dan tanda fokus yang tampak di setiap latar.
- **Keterbacaan** Targetkan kontras teks biasa minimal 4,5∶1, teks besar dan penanda kontrol 3∶1. Target sentuh tombol modal sedikitnya 44 × 44 px. Ikon dekoratif disembunyikan dari pembaca layar. Umumkan perubahan hasil demo sekali melalui `aria-live="polite"`. Jangan membacakan penghitung waktu tiap detik.

## 7. Pembagian tanggung jawab dan urutan pengerjaan

Semua jalur berikut relatif terhadap `heurilab-web/src/`. Pertahankan Vue, Tailwind, Lucide, dan Motion yang sudah digunakan. Tidak diperlukan rute, pustaka, atau layanan baru.

| Urutan | Berkas | Hasil yang harus tersedia sebelum lanjut |
| --- | --- | --- |
| 1 | `data/missionsData.js` | Tinjau naskah 10 prinsip dan pasangan contoh terhadap bank soal. Perubahan data dibatasi pada lima bidang di bagian 3. |
| 2 | `data/heuristicThemes.js` dan `views/MateriView.vue` | Pindahkan palet dan fungsi pencarian tema. Pertahankan `iconBg`, `bar`, `shadow`, dan `icon`. Tambahkan nilai aksen untuk kepala serta bayangan modal. Bandingkan kartu sebelum dan sesudah ekstraksi. |
| 3 | `components/common/TheoryDetailModal.vue` | Kelola tampilan, nomor aktif, fokus, gulir, dan penutupan. Pertahankan properti `isOpen`, `initialHeuristicNumber`, `allowLaunchSimulation` dan event `close`, `start-mission`. Render satu dialog melalui Teleport. |
| 4 | `components/common/HeuristicVisualExample.vue` | Gunakan bingkai perbandingan bersama, enam ilustrasi, dan empat demo lokal. Ambil keterangan dari `badExample` dan `goodExample`. Pasang ulang contoh saat nomor berganti dan lepaskan saat kembali atau menutup. Bersihkan seluruh jeda dan status lokal. |
| 5 | `views/ArenaView.vue` dan `views/MateriView.vue` | Uji ketiga pintu masuk menggunakan kontrak yang ada. Perubahan logika Arena tidak diperlukan. Catat hasil pemeriksaan bagian 8. |

Gunakan kelas Tailwind lengkap yang tertulis statis atau variabel CSS seperti `--principle-accent` untuk warna dinamis. Hindari merangkai nama kelas dari potongan nilai saat aplikasi berjalan. Detail pemisahan komponen kecil dan penamaan fungsi lokal diserahkan kepada pengembang selama perilaku dan tampilan di atas terpenuhi.

## 8. Kriteria penerimaan

Centang setelah implementasi benar-benar diuji. Simpan hasil build, tangkapan layar perwakilan, dan catatan masalah yang ditemukan saat pengujian.

### Materi dan konsistensi visual

- [ ] Seluruh 10 prinsip memiliki lima bidang lengkap, 2–4 indikator, satu pasangan contoh yang menjelaskan konsep yang sama, dan hasil pemeriksaan terhadap bank soal. Data misi dan identitas prinsip tetap utuh.
- [ ] Bandingkan kartu sebelum dan sesudah pada 1024 dan 1440 px. Periksa filter semua, belum selesai, dan selesai. Ikon, warna, progres, urutan, serta jumlah kolom tetap sama. Ringkasan muat tiga baris tanpa kehilangan inti.
- [ ] Periksa 10 prinsip × 2 tampilan. Nomor, judul, ikon, warna kepala, dan bayangan cocok dengan kartu. Ambil bukti untuk #04 dan #08 (warna status), #05 (kontras), serta #09 (judul panjang).
- [ ] Pada 320 × 568, 390 × 844, 844 × 390, 768 × 1024, dan 1440 × 900, cek judul, pemilih, dua panel, dan footer. Ulangi pada pembesaran 200%. Seluruh isi dan kontrol dapat dijangkau tanpa gulir horizontal.

### Interaksi, Arena, dan aksesibilitas

- [ ] Dari Materi, buka #09 → contoh → kembali → mulai simulasi. Pastikan latihan memakai kode milik #09 dan hanya satu navigasi terjadi. Tutup dari contoh lalu buka ulang kartu yang sama untuk memastikan Ringkasan tampil dari awal.
- [ ] Dari latihan, buka Teori setelah mengubah isi simulasi. Pastikan prinsip sesuai, tanpa tombol mulai simulasi. Tutup dan periksa misi, isian, pilihan, serta progres tetap sama.
- [ ] Dari tantangan dengan soal selain #01, buka Teori → #03 → contoh → #10. Pastikan awal #01, semua nomor tersedia, lalu ringkasan #10 muncul dari atas. Tutup dan buka ulang. Tidak ada tanda yang menunjukkan jawaban misi.
- [ ] Saat timer aktif, catat waktu, buka teori selama sekitar 5 detik, lalu tutup. Waktu bertambah sesuai durasi tanpa reset atau percepatan. Membaca materi dan mencoba demo tidak mengubah nyawa, skor, XP, atau jumlah jawaban.
- [ ] Jalankan keempat demo hingga selesai dan ulangi. Tinggalkan #01 saat “Mengirim…” masih aktif, lalu buka prinsip lain. Tidak boleh ada perubahan terlambat pada tampilan baru. Enam ilustrasi statis tidak menambah pemberhentian Tab.
- [ ] Uji Tab, Shift+Tab, Enter, Spasi, Escape, ×, tombol Tutup, dan klik latar. Periksa fokus awal, batas fokus, pemulihan fokus, penguncian gulir, label pembaca layar, kontras, dan preferensi pengurangan gerak.
- [ ] Jalankan `npm run build` dari `heurilab-web`. Periksa hasil produksi lewat `npm run preview`, termasuk warna dan bayangan seluruh tema. Tidak ada kesalahan konsol baru saat membuka, berpindah, mengulang, atau menutup modal.

**Batas selesai** Revisi antarmuka siap didemokan setelah seluruh pemeriksaan di atas lulus. Untuk uji pemahaman singkat, minta seorang mahasiswa menjelaskan perbedaan #05 dan #09 dengan contoh lain. Catat jika ia masih tertukar antara mencegah kesalahan dan membantu pemulihan.
