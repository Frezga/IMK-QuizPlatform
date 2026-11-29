# Dokumen Konsep Gamifikasi & Spesifikasi Handoff — HeuriLab

**Mata Kuliah:** Interaksi Manusia dan Komputer (IMK) — Kelompok 5  
**Nama Platform:** **HeuriLab** (*Platform Pembelajaran Usability Heuristics Berbasis Simulasi UI Mikro-Interaktif dan Gamifikasi*)  
**Peran Dokumen:** Spesifikasi Lengkap Konsep & Gamifikasi sebagai Panduan Implementasi **Tim Backend** dan **Tim UI/UX**  
**Referensi Utama:** Sobrino-Duque et al. (2022), *Evaluating a gamification proposal for learning usability heuristics: Heureka*, International Journal of Human-Computer Studies, 161, 102774.

---

## 1. Ringkasan Eksekutif & Rasional Empiris

**HeuriLab** dirancang untuk mengatasi kelemahan pembelajaran 10 Usability Heuristics Jakob Nielsen secara konvensional maupun kuis gambar diam (*Heureka*). Berdasarkan temuan empiris Sobrino-Duque et al. (2022):
- Heuristik visual statis seperti `#8 Aesthetic and Minimalist Design` mudah dijawab (**85,45%** benar, rata-rata **144,96 detik**).
- Heuristik berbasis alur interaksi seperti `#6 Recognition Rather than Recall` (**55,35%** benar) dan `#5 Error Prevention` (**64,28%** benar, waktu terlama **168,98 detik**) sulit dipahami hanya melalui gambar diam.
- Pengacakan murni membuat beberapa prinsip terlewatkan dalam satu sesi, dan ketiadaan fitur sosial membatasi motivasi belajar jangka panjang.

Oleh karena itu, **HeuriLab** mengusung tiga pilar utama:
1. **Simulasi UI Mikro-Interaktif Dua Tahap (`Interactive Bug Hunt`):** Mahasiswa mencoba langsung komponen antarmuka cacat pada **Mode 1 (*Mode Coba Interaksi*)** sebelum menandai elemen bermasalah dan memilih alasan pada **Mode 2 (*Mode Tandai Elemen*)**.
2. **Cakupan Merata & Gamifikasi Adaptif:** Setiap sesi terdiri dari **10 Misi** (mewakili seluruh 10 Usability Heuristics secara merata), dilengkapi **3 Nyawa Adaptif**, **Timer 90 detik (`Mode Belajar` jika waktu habis)**, **Mastery % per Heuristik**, **6 Badges Pencapaian**, dan **Rekomendasi Latihan Adaptif**.
3. **Keterlibatan Sosial & Logging Riset IMK:** Fitur **Peer-Reasoning + Upvote**, **Leaderboard Kelas IMK**, serta pencatatan telemetri riset (*time-on-task*, *completion rate*, *wrong clicks*, *hint usage*, serta dukungan *group_type* dan ekspor CSV/JSON siap SPSS).

---

## 2. Landasan Teori & Pemetaan Gamicards

### 2.1 Pemetaan Gamicards (Ferro et al., 2014)

| Dimensi Gamicards | Spesifikasi pada HeuriLab |
| :--- | :--- |
| **Player Profile** | Mahasiswa S1 Informatika/Sistem Informasi peserta mata kuliah IMK. Tipologi motivasi dominan: *Achiever* (mengejar penguasaan 100% & badges), *Explorer* (menguji komponen di Mode 1), dan *Socializer/Competitor* (berargumen di Peer-Reasoning & Leaderboard). |
| **Context** | Aplikasi web responsif berbasis browser untuk belajar mandiri selama satu semester (*micro-learning* 10 misi ≈ 10–15 menit/sesi). |
| **Core Challenge** | Menguji komponen UI hidup tanpa bocoran kategori (`Kategori: ???`), menemukan elemen pemicu cacat desain, dan memilih alasan pelanggaran yang tepat dengan batas 3 nyawa serta timer bonus 90 detik. |
| **Aesthetics & Tone** | Laboratorium eksperimen UI yang bersih, fokus, dan analitis (*"BELAJAR · COBA · PAHAMI"*), selaras dengan prinsip `#8 Aesthetic and Minimalist Design`. |

### 2.2 Pemetaan *Self-Determination Theory* (SDT)
- **Autonomy:** Bebas memilih kartu materi 01–10 di Home; bebas mengeksplorasi komponen dan menekan `Reset Simulasi` di Mode 1; bebas dari hukuman reset total saat 0 nyawa; bebas menyusun analisis sendiri di *Peer-Reasoning*.
- **Competence:** Umpan balik instan diagnostik (`#X` + penjelasan), gerbang pemulihan *Review Ringkasan Teori* saat gagal, *Mastery %* per heuristik (0–100%), status kartu (`✓ Selesai` / `○ Dalam Progres`), **6 Badges**, dan rekomendasi adaptif *"Latihan berikutnya"*.
- **Relatedness:** Menulis dan membaca argumen *Peer-Reasoning* rekan sekelas, memberi/menerima *upvote*, dan berkompetisi sehat di *Leaderboard Kelas IMK*.

### 2.3 Mekanisme *Operant Conditioning*

| Jenis Kondisioning | Pemicu Perilaku | Konsekuensi di HeuriLab | Tujuan Pedagogis |
| :--- | :--- | :--- | :--- |
| **Positive Reinforcement** | Menandai elemen + alasan tepat, menjawab cepat, menjaga streak, menulis *Peer-Reasoning*, dan menerima *upvote*. | **+100 Poin** dasar, **Bonus Kecepatan** (maks +40), **Bonus Streak** (+10 s.d. +50), **+25 Poin** Peer-Reasoning, **+5 Poin** per Upvote, dan **Badge**. | Memperkuat analisis UI yang teliti, cepat, dan reflektif. |
| **Negative Reinforcement** | Meninjau ulang ringkasan teori saat gagal dan menuntaskan skenario di heuristik lemah (#5 & #6). | Hilangnya status `○ Dalam Progres`, menurunnya prioritas remedi, dan terbukanya akses *Ulangi Misi* setelah meninjau teori. | Mendorong perbaikan pada kelemahan konsep tanpa rasa terhukum permanen. |
| **Corrective Response-Cost** | Salah klik elemen / salah alasan, timer `00:00`, atau 3 nyawa habis (`0 ♥`). | **-1 Nyawa** + petunjuk korektif; jika timer habis hanya **kehilangan Bonus Kecepatan** (*Mode Belajar*); jika 3 nyawa habis **skor misi = 0** dan wajib **Review Ringkasan Teori** (tanpa reset ke Misi 1). | Mencegah tebak-tebakan asal (*trial-and-error*) sambil menjaga motivasi belajar. |

### 2.4 Matriks *Goal–Question–Metric* (GQM)
- **G1 (Pemahaman Praktis 10 Heuristik, fokus #5 & #6):** Diukur melalui akurasi per heuristik (%), rata-rata `Mastery %`, dan penurunan kesalahan pada percobaan ulang pasca-*Review Ringkasan Teori*.
- **G2 (Motivasi & Keterlibatan Sosial):** Diukur melalui *Session Completion Rate* (10/10 misi), rasio pengisian *Peer-Reasoning*, jumlah *upvote*, dan pembukaan *6 Badges*.
- **G3 (Usability & Kemudahan Belajar Sistem):** Diukur melalui *Task Completion Rate*, *Time-on-Task* (ms), frekuensi `Reset Simulasi`, serta skor eksternal **SUS / UEQ / TAM**.

---

## 3. Rincian Lengkap Mekanika Gamifikasi

### 3.1 Core Gameplay Loop (1 Sesi = 10 Misi)
1. **Home Page:** Membaca ringkasan 10 heuristik (status `✓ Selesai` jika teori sudah dibaca, `○ Dalam Progres` jika belum) dan menekan `Mulai Misi: Kasus Interaktif`.
2. **Mode 1 — *Mode Coba Interaksi*:** Pengguna membaca banner `MISI ANDA`, menguji langsung komponen simulasi (*wajib minimal 1 interaksi bermakna* sebelum dapat mengonfirmasi di Mode 2), dan dapat menekan `↺ Reset Simulasi`.
3. **Mode 2 — *Mode Tandai Elemen*:** Pengguna mengklik elemen UI pemicu masalah $\rightarrow$ memilih 1 dari 3 opsi *Quick Choices* $\rightarrow$ menekan `Tandai & Konfirmasi Pelanggaran`.
4. **Evaluasi Jawaban & *Peer-Reasoning*:** Jika benar, modal menampilkan `+100 Poin` (+ bonus), mengungkap `#X Nama Heuristik`, penjelasan konsep, input **Peer-Reasoning (20–280 karakter, +25 Poin)**, dan daftar alasan rekan untuk di-*upvote*.

### 3.2 Aturan Poin, Nyawa Adaptif, Timer, Mastery %, dan Badges
- **Sistem Poin:**
  - **Poin Dasar:** `+100 Poin` (hanya pada penyelesaian pertama tiap skenario; replay misi yang sudah lulus = `+0 Poin` leaderboard agar anti-farming).
  - **Bonus Kecepatan:** `floor((time_remaining_sec / 90) * 40)` (maks `+40 Poin`). **Hangus (`+0`)** jika timer `00:00` atau user membuka `Lihat Ringkasan Teori` di tengah misi.
  - **Bonus Streak:** Aktif bila benar di percobaan ke-1 (`attempt_number == 1`) secara beruntun: `min((new_streak - 1) * 10, 50)` (`+10` pada streak 2, `+20` pada streak 3, ..., maks `+50`).
  - **Bonus Peer-Reasoning:** `+25 Poin` (20–280 karakter, lolos cek anti-spam, 1x per skenario) + `+5 Poin` per *upvote* diterima (maks `+50 Poin/hari`).
- **Sistem 3 Nyawa Adaptif (`♥ ♥ ♥` — Reset Setiap Pindah Soal Baru):**
  - Setiap kali pemain memulai atau berpindah ke soal/misi baru (`Misi 1/10` s.d. `10/10`), nyawa **selalu diisi ulang menjadi `3 ♥`** (*per-mission lives*, bukan 1 set nyawa untuk seluruh sesi).
  - Salah elemen atau salah alasan mengurangi `1 ♥` disertai umpan balik korektif spesifik (membedakan *elemen salah* vs *elemen benar tetapi alasan kurang tepat*).
  - Jika nyawa mencapai `0 ♥` pada suatu misi: **Skor misi = 0**, streak reset ke `0`, **TIDAK reset ke Misi 1**. Sistem menampilkan modal wajib **Review Ringkasan Teori** (tombol `Ulangi Misi` baru aktif setelah teori ditinjau), atau pengguna dapat memilih lanjut ke soal berikutnya (dengan `3 ♥` baru).
- **Timer Misi (`01:30` / 90 detik):**
  - Saat timer menyentuh `00:00`, misi **tidak gagal** dan nyawa **tidak berkurang**; indikator berubah menjadi **`00:00 · Mode Belajar`**. Bonus kecepatan hangus (`+0`), tetapi user tetap bisa menyelesaikan misi untuk `+100 Poin` dasar dan kenaikan `Mastery %`.
- **Mastery % per Heuristik (`0%–100%`):**
  - Dihitung dari rasio skor skenario unik pada heuristik $h$: `1.00` (lulus dengan $\ge 2$ nyawa sisa), `0.80` (lulus dengan `1 ♥` sisa), `0.40` (lulus setelah sempat gagal `0 ♥` dan mengulang pasca-review), `0.00` (belum lulus).
  - Untuk `#5` dan `#6` (5 skenario), bobot per skenario = `20%` (sehingga 2 skenario = `40%`, 1 skenario = `20%`, persis seperti wireframe Page Progress).
- **Rekomendasi Adaptif (*"Latihan berikutnya"*):**
  - Memilih heuristik dengan `Mastery %` terendah, dikalikan bobot prioritas empiris (`weight = 3` untuk `#5` & `#6`, `1` untuk lainnya) + penalti `+50` jika sudah pernah dicoba tetapi masih `< 60%`.
- **Leaderboard Kelas IMK & Aturan Fair-Play:**
  - **Cakupan & Kolom:** Menampilkan peringkat satu semester/kelas (`Peringkat`, `Nama mahasiswa`, `Kuasai %`, `Total poin`), Top 5/Top N beserta baris tersorot milik pengguna (`"Anda · Anda di sini"`).
  - **Urutan & Tie-Breaker:** Primer berdasarkan **Total Poin tertinggi**; *tie-breaker* ke-1 **rata-rata `Kuasai %`**; *tie-breaker* ke-2 **jumlah Badge terbuka**; *tie-breaker* ke-3 **total waktu jawaban benar tercepat**.
  - **Anti-Farming & Isolasi Grup:** Poin leaderboard hanya naik dari penyelesaian pertama tiap skenario (`+100` + bonus kecepatan/streak), `Peer-Reasoning` (`+25`), dan `Upvote` diterima (`+5`, maks `+50/hari`); *replay* soal yang sudah lulus bernilai `+0 Poin`. Jika memakai kelompok Kontrol vs Eksperimen, leaderboard difilter menurut `group_type`.
- **Katalog 6 Badges Pencapaian:**
  1. **UX Inspector:** Lulus minimal 5 misi berbeda dengan interaksi aktif Mode 1.
  2. **Error Preventer:** Mencapai `Mastery % >= 80%` pada `#5 Error Prevention`.
  3. **Top Reviewer:** Menulis minimal 3 *Peer-Reasoning* valid dan menerima minimal 5 *upvote* dari rekan.
  4. **Recall Breaker:** Mencapai `Mastery % >= 80%` pada `#6 Recognition Rather than Recall`.
  5. **Sharp Precision:** Meraih streak akurasi $\ge 5$ misi berturut-turut di percobaan ke-1 tanpa kehilangan nyawa.
  6. **Full-Spectrum Auditor:** Menuntaskan 1 sesi penuh (`10/10` misi lulus) dan membaca seluruh `10/10` ringkasan teori.

---

## 4. Ringkasan Bank Skenario Interaktif (26 Skenario)

| Heuristik | Jumlah Skenario | Daftar Kasus Simulasi |
| :--- | :---: | :--- |
| **#1 Visibility of System Status** | 2 | 1.1 Unggah Tugas Tanpa Indikator Progres; 1.2 Checkout Pembayaran Tanpa Perubahan Status |
| **#2 Match Between System & Real World** | 2 | 2.1 Pesan Aplikasi Berjargon Database (`SQLSTATE`); 2.2 Ikon Metafora Arah Terbalik & Format Epoch |
| **#3 User Control and Freedom** | 2 | 3.1 Modal Edit Profil Tanpa Tombol Batal/Tutup; 3.2 Hapus Catatan Kuliah Tanpa Fitur Undo |
| **#4 Consistency and Standards** | 2 | 4.1 Pertukaran Warna & Posisi Tombol Antar Kartu; 4.2 Istilah Berbeda untuk Aksi Sama & Ikon `🔍` Menyimpang |
| **#5 Error Prevention** *(Fokus Week 1)* | **5** | 5.1 Keranjang Belanja: Hapus Item Tanpa Konfirmasi; 5.2 Form Daftar: Format Email Salah Tanpa Validasi; 5.3 Mobile Banking: Transfer Tanpa Konfirmasi Nama/Rekening; 5.4 Cloud Drive: Timpa File Tanpa Peringatan; 5.5 Pemesanan Hotel: Tanggal Check-out < Check-in |
| **#6 Recognition Rather than Recall** *(Fokus Week 1)* | **5** | 6.1 Navigasi: Ikon Tanpa Label Teks; 6.2 E-Commerce: Tanpa Riwayat Pencarian; 6.3 LMS: Harus Hafal Kode Mata Kuliah; 6.4 Mobile Banking: Tanpa Daftar Rekening Tersimpan/Terakhir; 6.5 Food Delivery: Tanpa Favorit & Riwayat Pesanan |
| **#7 Flexibility and Efficiency of Use** | 2 | 7.1 To-Do List Tanpa Shortcut `Enter` & Bulk Action; 7.2 Dashboard Laporan Tanpa Filter Preset |
| **#8 Aesthetic and Minimalist Design** | 2 | 8.1 Kartu Produk Penuh Badge Dekoratif & Metadata Internal; 8.2 Form Login Tertutup Widget Promosi |
| **#9 Help Users Recognize, Diagnose & Recover from Errors** | 2 | 9.1 Pesan Error Samar (`ERR_422`) Tanpa Penunjuk Kolom/Solusi; 9.2 Halaman `404 Not Found` Buntu |
| **#10 Help and Documentation** | 2 | 10.1 Istilah Teknis Tanpa Tooltip `(?)` & Link Bantuan ke ToS; 10.2 Pusat Bantuan Tanpa Pencarian & Struktur |

*(Rincian lengkap skenario Mode 1, elemen target Mode 2, 3 opsi Quick-Choice, dan umpan balik korektif masing-masing dari 26 skenario tercantum lengkap pada dokumen formal `Konsep_Gamifikasi_HeuriLab_Kelompok5.docx`.)*

---

## 5. Ringkasan Kontrak Teknis Backend & UI/UX

### 5.1 Entitas Database Inti (10 Tabel)
`users`, `heuristics`, `user_heuristic_progress`, `missions`, `mission_sessions`, `attempt_logs`, `peer_reasonings`, `peer_upvotes`, `badges` / `user_badges`, dan `research_telemetry_events`.

### 5.2 Endpoint REST API Utama (`/api/v1`)
- **Auth & Profil:** `POST /auth/onboarding`, `PATCH /users/me/preferences`
- **Materi & Teori:** `GET /heuristics`, `GET /heuristics/:id`, `POST /heuristics/:id/read`
- **Sesi & Simulasi:** `POST /sessions` (`full_10` / `adaptive_single`), `POST /sessions/:id/attempt`, `POST /sessions/:id/retry` (dilindungi `409 THEORY_REVIEW_REQUIRED`), `POST /sessions/:id/advance` (lanjut misi + reset nyawa ke `3 ♥`), `POST /sessions/:id/telemetry`
- **Peer-Reasoning:** `GET /missions/:id/reasonings` (`403` jika belum lulus), `POST /missions/:id/reasonings`, `POST /reasonings/:id/upvote`
- **Progress & Riset IMK:** `GET /progress/me`, `GET /leaderboard`, `POST /research/sus-completed`, `GET /admin/export/research?format=csv&scope=participants|attempts|events`

### 5.3 Ketentuan Kritis UI/UX & Aksesibilitas
1. **Anti-Spoiler di Arena:** `correct_element_id`, `correct_reason_id`, dan `heuristic_id` tidak dikirim ke frontend saat sesi dimulai (`Kategori: ???`). Box `[CATATAN PROTOTIPE]` pada wireframe Week 1 **tidak boleh tampil statis**, melainkan menjadi log netral hasil aksi pengguna di Mode 1.
2. **Interaction Gating:** Tombol `Tandai & Konfirmasi Pelanggaran` tetap `disabled` hingga user melakukan minimal 1 interaksi di Mode 1 dan memilih 1 elemen + 1 alasan radio di Mode 2.
3. **Aksesibilitas WCAG 2.1 AA:** Seluruh elemen interaktif Mode 2 mendukung navigasi keyboard (`Tab`, `Enter`/`Space`, `Esc`), `aria-live="polite"` untuk status poin/nyawa/mode, serta target sentuh minimal `44x44px` di perangkat mobile.
