/**
 * Dataset terstruktur untuk 10 Usability Heuristics Jakob Nielsen,
 * Katalog Lencana Pencapaian, Daftar Misi Simulasi Interaktif, dan Data Contoh Leaderboard.
 *
 * Semua misi bersifat interactive — tidak ada misi static (BlueprintPreview) lagi.
 */

export const HEURISTICS_DATA = [
  {
    id: 1,
    number: "01",
    code: "H1",
    missionCode: "H1_01",
    title: "Visibility of System Status",
    shortSummary:
      "Sistem harus selalu memberi tahu pengguna apa yang sedang terjadi secara jelas dan tepat waktu.",
    isFocus: false,
    quizType: "interactive",
    theoryExplanation:
      "Desain antarmuka wajib memberikan umpan balik yang sesuai dan cepat terhadap setiap aksi pengguna. Tanpa kejelasan status proses, pengguna akan ragu apakah klik mereka berhasil, memicu klik berulang, atau meninggalkan halaman.",
    uiIndicators: [
      "Indikator progres saat proses unggah, sinkronisasi, atau pembayaran berjalan",
      'Status tombol berubah jelas (misal: "Menyimpan..." lalu "Tersimpan")',
      "Penanda lokasi aktif di menu navigasi atau langkah checkout",
    ],
    badExample:
      'Mengklik tombol "Kirim Berkas" tanpa perubahan visual apa pun selama 8 detik.',
    goodExample:
      'Menampilkan bilah progres persentase, status "Mengunggah 65%", dan tombol nonaktif sementara.',
  },
  {
    id: 2,
    number: "02",
    code: "H2",
    missionCode: "H2_01",
    title: "Match Between System and the Real World",
    shortSummary:
      "Gunakan bahasa, istilah, dan konsep yang akrab dengan pengguna, bukan jargon teknis sistem.",
    isFocus: false,
    quizType: "interactive",
    theoryExplanation:
      "Sistem seharusnya berbicara dalam bahasa pengguna sehari-hari dan mengikuti konvensi dunia nyata. Penggunaan kode galat internal, istilah basis data, atau metafora yang asing meningkatkan beban kognitif pengguna.",
    uiIndicators: [
      "Label tombol dan pesan status memakai istilah manusiawi yang mudah dipahami",
      "Urutan informasi mengikuti kebiasaan logis pengguna di dunia nyata",
      "Ikon merepresentasikan objek atau tindakan yang familier secara universal",
    ],
    badExample:
      'Pesan error "ERR_SQL_FK_CONSTRAINT_23503 pada entitas inv_hdr".',
    goodExample:
      'Pesan jelas: "Data pesanan belum bisa dihapus karena masih terhubung dengan tagihan aktif".',
  },
  {
    id: 3,
    number: "03",
    code: "H3",
    missionCode: "H3_01",
    title: "User Control and Freedom",
    shortSummary:
      'Sediakan "pintu keluar darurat" yang jelas agar pengguna dapat membatalkan atau keluar dari aksi.',
    isFocus: false,
    quizType: "interactive",
    theoryExplanation:
      "Pengguna sering menekan menu atau memulai alur secara tidak sengaja. Antarmuka yang baik selalu menyediakan tombol Batal, Tutup, Kembali, atau Undo yang mudah dijangkau tanpa memaksa pengguna melalui proses berbelit.",
    uiIndicators: [
      "Modal atau form langkah panjang memiliki tombol Batal/Tutup yang terlihat jelas",
      "Tersedia mekanisme Undo setelah tindakan perubahan cepat seperti arsip atau hapus sementara",
      "Pengguna bisa kembali ke langkah sebelumnya tanpa kehilangan seluruh isian",
    ],
    badExample:
      'Form multi-langkah yang mengunci navigasi dan tidak memiliki tombol "Batal" atau "Kembali".',
    goodExample:
      'Menyediakan tombol "Batal" di samping aksi utama serta notifikasi "Urungkan (Undo)" selama 5 detik.',
  },
  {
    id: 4,
    number: "04",
    code: "H4",
    missionCode: "H4_01",
    title: "Consistency and Standards",
    shortSummary:
      "Pertahankan konsistensi kata, pola tata letak, dan perilaku antarmuka di seluruh halaman.",
    isFocus: false,
    quizType: "interactive",
    theoryExplanation:
      "Pengguna tidak seharusnya menebak apakah istilah atau tombol yang berbeda memiliki arti yang sama. Ikuti konvensi platform dan jaga konsistensi posisi aksi primer/sekunder di seluruh sistem.",
    uiIndicators: [
      'Istilah aksi yang sama menggunakan kata yang seragam (misal selalu "Simpan", bukan berganti "Rekam"/"Apply")',
      "Posisi tombol konfirmasi dan batal konsisten di setiap dialog",
      "Gaya visual tombol primer, sekunder, dan destruktif mengikuti aturan yang sama",
    ],
    badExample:
      "Di satu halaman tombol utama di kanan berwarna gelap, di halaman lain bertukar posisi dan arti.",
    goodExample:
      'Seluruh dialog menempatkan tombol sekunder "Batal" di kiri dan aksi utama di kanan secara konsisten.',
  },
  {
    id: 5,
    number: "05",
    code: "H5",
    missionCode: "H5_01",
    title: "Error Prevention",
    shortSummary:
      "Cegah kesalahan fatal sebelum terjadi melalui konfirmasi tindakan destruktif dan batasan jelas.",
    isFocus: false,
    quizType: "interactive",
    theoryExplanation:
      "Lebih baik mencegah kesalahan sejak awal daripada sekadar menampilkan pesan galat setelah masalah terjadi. Hilangkan kondisi rawan salah klik (slips) atau minta konfirmasi eksplisit sebelum aksi permanen dijalankan.",
    uiIndicators: [
      "Dialog konfirmasi sebelum menghapus item, akun, atau membatalkan transaksi penting",
      "Menonaktifkan tanggal atau pilihan yang tidak valid sebelum pengguna mengirim form",
      "Membedakan tombol aksi aman dan aksi destruktif secara jelas",
    ],
    badExample:
      'Mengklik "Hapus Item" pada keranjang belanja langsung menghapus barang secara permanen tanpa konfirmasi.',
    goodExample:
      'Menampilkan dialog konfirmasi "Yakin ingin menghapus item ini?" dengan tombol "Batal" dan "Hapus".',
  },
  {
    id: 6,
    number: "06",
    code: "H6",
    missionCode: "H6_01",
    title: "Recognition Rather than Recall",
    shortSummary:
      "Kurangi beban memori pengguna dengan membuat opsi, label, dan instruksi terlihat langsung.",
    isFocus: false,
    quizType: "interactive",
    theoryExplanation:
      "Pengguna lebih mudah mengenali elemen yang terlihat di layar daripada mengingat arti ikon abstrak atau format perintah dari satu layar ke layar lain. Sertakan label teks, petunjuk terlihat, dan riwayat konteks.",
    uiIndicators: [
      "Ikon tindakan kompleks disertai label teks atau tooltip informatif yang jelas",
      "Format input yang diharapkan terlihat (contoh placeholder atau helper text permanen)",
      "Riwayat pencarian atau daftar pilihan muncul otomatis saat dibutuhkan",
    ],
    badExample:
      "Bilah navigasi workspace hanya berisi 6 ikon geometris abstrak tanpa label dan tanpa tooltip.",
    goodExample:
      "Setiap tombol aksi utama menampilkan ikon disertai label kata kerja singkat atau label yang jelas.",
  },
  {
    id: 7,
    number: "07",
    code: "H7",
    missionCode: "H7_01",
    title: "Flexibility and Efficiency of Use",
    shortSummary:
      "Sediakan jalan pintas atau percepatan alur bagi pengguna mahir tanpa membingungkan pemula.",
    isFocus: false,
    quizType: "interactive",
    theoryExplanation:
      "Sistem yang baik melayani pengguna baru dengan panduan jelas sekaligus memberi akselerator (seperti pintasan keyboard, aksi massal, atau preset cepat) bagi pengguna yang sudah sering berinteraksi.",
    uiIndicators: [
      "Tersedia pintasan keyboard (misal Ctrl+K untuk pencarian cepat) atau aksi massal pada tabel",
      "Pengguna mahir bisa memilih banyak item sekaligus daripada mengulang aksi satu per satu",
      "Opsi filter cepat atau template berulang tersedia tanpa mengganggu tata letak utama",
    ],
    badExample:
      "Mengharuskan admin menyetujui 50 pengajuan dengan membuka halaman detail satu per satu.",
    goodExample:
      'Menyediakan kotak centang pilih semua dan tombol "Setujui Terpilih" serta pintasan keyboard.',
  },
  {
    id: 8,
    number: "08",
    code: "H8",
    missionCode: "H8_01",
    title: "Aesthetic and Minimalist Design",
    shortSummary:
      "Hindari informasi dan elemen visual berlebihan yang bersaing dengan konten utama pengguna.",
    isFocus: false,
    quizType: "interactive",
    theoryExplanation:
      "Setiap unit informasi tambahan di layar akan bersaing dengan informasi yang relevan dan menurunkan visibilitasnya. Fokus pada hierarki visual yang bersih dan tampilkan hanya data yang dibutuhkan saat itu.",
    uiIndicators: [
      "Kartu dan tabel menampilkan metadata inti yang mendukung keputusan utama pengguna",
      "Ruang kosong (whitespace) cukup untuk memisahkan kelompok informasi secara tenang",
      "Tidak ada banner promosi berulang atau dekorasi yang menutupi alur tugas",
    ],
    badExample:
      "Halaman konfirmasi transfer penuh dengan 6 banner promo, ticker berita, dan statistik tidak relevan.",
    goodExample:
      "Menampilkan ringkasan nominal, penerima, biaya admin, dan tombol konfirmasi secara rapi.",
  },
  {
    id: 9,
    number: "09",
    code: "H9",
    missionCode: "H9_01",
    title: "Help Users Recognize, Diagnose, and Recover from Errors",
    shortSummary:
      "Pesan galat harus dijelaskan dalam bahasa sederhana, menunjukkan masalah, dan memberi solusi.",
    isFocus: false,
    quizType: "interactive",
    theoryExplanation:
      'Saat kesalahan tetap terjadi, pesan error tidak boleh samar seperti "Terjadi kesalahan". Tunjukkan secara presisi field mana yang bermasalah dan langkah konkret untuk memperbaikinya.',
    uiIndicators: [
      "Pesan galat muncul tepat di dekat elemen yang bermasalah, bukan hanya di sudut layar",
      "Menyebutkan penyebab spesifik dan cara memperbaiki input",
      "Input pengguna yang sudah benar tidak dihapus seluruhnya saat validasi gagal",
    ],
    badExample:
      'Menampilkan banner umum "Input tidak valid!" di atas form panjang tanpa menandai field yang salah.',
    goodExample:
      'Menyorot field Kata Sandi dengan pesan: "Minimal 8 karakter dengan kombinasi huruf dan angka".',
  },
  {
    id: 10,
    number: "10",
    code: "H10",
    missionCode: "H10_01",
    title: "Help and Documentation",
    shortSummary:
      "Bantuan yang relevan harus mudah dicari, ringkas, dan fokus pada langkah tugas pengguna.",
    isFocus: false,
    quizType: "interactive",
    theoryExplanation:
      "Meskipun sistem ideal mudah dipakai tanpa manual tebal, pengguna tetap membutuhkan bantuan kontekstual untuk fitur kompleks. Dokumentasi harus ringkas, dapat dicari, dan langsung menjelaskan langkah tindakan.",
    uiIndicators: [
      "Ikon atau tautan bantuan kontekstual tersedia di fitur teknis (seperti impor CSV atau formula)",
      "Panduan disusun berdasar langkah tugas pengguna, bukan glosarium abstrak",
      "Contoh format atau template siap pakai dapat diakses langsung dari halaman terkait",
    ],
    badExample:
      "Fitur impor data massal tanpa contoh format kolom dan tautan bantuan mengarah ke beranda kosong.",
    goodExample:
      'Menyediakan panel "Panduan Format CSV", daftar kolom wajib, dan tombol unduh contoh template.',
  },
];

export const BADGES_CATALOG = [
  {
    id: "inspektur_pemula",
    name: "Rookie Inspector",
    description: "Menyelesaikan 1 soal pertama dengan benar.",
    unlockHint: "Jawab 1 soal pertama dengan benar",
    icon: "SearchCheck",
    colorBg: "bg-[#DDF3FF]",
    colorAccent: "bg-[#32B5F6]",
    checkUnlocked: ({ completedCodes }) => completedCodes.length >= 1,
  },
  {
    id: "error_preventer",
    name: "Error Preventer",
    description:
      "Menjawab benar soal Error Prevention (#05) pada percobaan pertama.",
    unlockHint: "Jawab benar soal #05 pada percobaan ke-1",
    icon: "ShieldAlert",
    colorBg: "bg-[#EAE6FD]",
    colorAccent: "bg-[#7C5CFF]",
    checkUnlocked: ({ logs }) =>
      logs.some(
        (log) =>
          log.is_correct &&
          String(log.heuristic_code || "").startsWith("H5_") &&
          log.attempts === 1,
      ),
  },
  {
    id: "sharp_mind",
    name: "Sharp Mind",
    description:
      "Menjawab benar soal Recognition Rather than Recall (#06) pada percobaan pertama.",
    unlockHint: "Jawab benar soal #06 pada percobaan ke-1",
    icon: "Brain",
    colorBg: "bg-[#FFE8DC]",
    colorAccent: "bg-[#FF9D6E]",
    checkUnlocked: ({ logs }) =>
      logs.some(
        (log) =>
          log.is_correct &&
          String(log.heuristic_code || "").startsWith("H6_") &&
          log.attempts === 1,
      ),
  },
  {
    id: "mata_elang",
    name: "Eagle Eye",
    description:
      "Menyelesaikan 1 soal dengan benar dalam waktu kurang dari 30 detik.",
    unlockHint: "Jawab benar 1 soal dalam waktu < 30 detik",
    icon: "Zap",
    colorBg: "bg-[#FEF3C7]",
    colorAccent: "bg-[#FFD43B]",
    checkUnlocked: ({ logs }) =>
      logs.some((log) => log.is_correct && log.time_spent_seconds < 30),
  },
  {
    id: "ux_inspector",
    name: "UX Inspector",
    description: "Menuntaskan 1 sesi tantangan penuh (10/10 soal selesai).",
    unlockHint: "Tuntaskan seluruh 10/10 soal Mode Tantangan",
    icon: "Award",
    colorBg: "bg-[#D8F8EC]",
    colorAccent: "bg-[#20D49B]",
    checkUnlocked: ({ isChallengeComplete }) => Boolean(isChallengeComplete),
  },
  {
    id: "tanpa_celah",
    name: "Flawless Run",
    description:
      "Menuntaskan sesi tantangan penuh (10/10 soal) dengan 3 nyawa utuh.",
    unlockHint: "Tuntaskan 10/10 soal Tantangan tanpa kehilangan nyawa",
    icon: "Crown",
    colorBg: "bg-[#FCE7F3]",
    colorAccent: "bg-[#FF7BC3]",
    checkUnlocked: ({ isChallengeComplete, remainingLives }) =>
      Boolean(isChallengeComplete) && remainingLives === 3,
  },
];

/**
 * Daftar seluruh Misi Simulasi Interaktif (semua heuristik #01–#10).
 * Semua misi menggunakan komponen Vue interaktif tersendiri.
 */
export const INTERACTIVE_MISSIONS = [
  {
    missionCode: "H5_01",
    heuristicNumber: "05",
    heuristicTitle: "Error Prevention",
    quizType: "interactive",
    componentKey: "EpCartCheckout",
    title: "Keranjang Belanja E-Commerce",
    instruction:
      "Simulasikan proses berbelanja di toko ini: ubah jumlah barang, coba kode promo, hapus salah satu produk, atau lanjutkan ke pembayaran. Setelah mencoba alurnya, masuk ke Mode Tandai Elemen dan tandai bagian yang paling bermasalah.",
    correctElementId: "delete-item-btn",
    correctReasonId: "r_h5_no_confirm",
    reasonOptions: [
      {
        id: "r_h5_no_confirm",
        label:
          "Menghapus item secara permanen tanpa modal konfirmasi atau opsi batal (Undo).",
      },
      {
        id: "r_h5_color_contrast",
        label:
          "Teks harga setiap produk ditampilkan dengan warna putih pudar sehingga menyatu dengan kartu latar.",
      },
      {
        id: "r_h5_missing_search",
        label:
          "Tombol pengatur jumlah barang (- / +) terkunci pada angka 1 dan tidak dapat diubah.",
      },
    ],
    wrongElementHint:
      "Perhatikan elemen aksi yang langsung menghilangkan data belanja Kamu secara permanen hanya dengan satu kali klik.",
    wrongReasonHint:
      "Elemen yang Kamu tandai sudah tepat, namun fokuslah pada risiko hilangnya data akibat ketiadaan pencegahan salah klik.",
    violatedTheory:
      "Error Prevention (#05) menuntut sistem mencegah kesalahan fatal sebelum terjadi. Menghapus item bernilai dari keranjang belanja secara instan tanpa dialog konfirmasi atau opsi Undo sangat berisiko saat pengguna tidak sengaja menekan tombol hapus.",
    designRecommendation:
      'Tambahkan modal konfirmasi sebelum menghapus (misalnya: "Yakin ingin menghapus Headphone Wireless dari keranjang?" dengan tombol Batal dan Hapus), atau sediakan toast notifikasi "Item dihapus · Urungkan" selama beberapa detik.',
  },
  {
    missionCode: "H5_02",
    heuristicNumber: "05",
    heuristicTitle: "Error Prevention",
    quizType: "interactive",
    componentKey: "EpFlightBooking",
    title: "Pemesanan Tiket Pesawat Pulang-Pergi",
    instruction:
      "Cobalah cari tiket pesawat pulang-pergi di SkyPass Travel dengan mengatur rute, jadwal penerbangan, jumlah penumpang, dan opsi bagasi. Amati hasil interaksinya, lalu tandai komponen antarmuka yang bermasalah.",
    correctElementId: "date-picker-group",
    correctReasonId: "r_h5_invalid_date",
    reasonOptions: [
      {
        id: "r_h5_invalid_date",
        label:
          "Pemilih tanggal tidak menonaktifkan tanggal pulang yang lebih awal dari tanggal berangkat sehingga jadwal invalid tetap terkirim.",
      },
      {
        id: "r_h5_swap_icon",
        label:
          "Tombol tukar rute kota asal dan tujuan tidak dapat diklik atau diubah oleh pengguna.",
      },
      {
        id: "r_h5_baggage_price",
        label:
          "Jumlah penumpang dewasa dikunci tetap pada 1 orang tanpa tombol tambah atau kurang.",
      },
    ],
    wrongElementHint:
      "Periksa bagian pemilihan jadwal perjalanan yang membiarkan pengguna memilih tanggal kepulangan lebih awal daripada tanggal berangkat.",
    wrongReasonHint:
      "Elemen kalender sudah tepat. Fokus pada ketiadaan pembatas/validasi input sebelum pengguna menekan tombol pencarian.",
    violatedTheory:
      "Error Prevention (#05) menekankan penerapan constraints (batasan antarmuka) agar pengguna tidak mungkin memilih input yang mustahil secara logis, seperti tanggal pulang sebelum tanggal berangkat atau tanggal masa lampau.",
    designRecommendation:
      "Atur atribut batas minimum (min) pada pemilih tanggal pulang sesuai tanggal berangkat yang dipilih, dan nonaktifkan tanggal sebelum hari ini.",
  },
  {
    missionCode: "H5_03",
    heuristicNumber: "05",
    heuristicTitle: "Error Prevention",
    quizType: "interactive",
    componentKey: "EpCloudDeploy",
    title: "Konsol Infrastruktur Database Cloud",
    instruction:
      "Kamu sedang mengelola server produksi di VeloCloud Console. Coba eksplorasi pergantian environment, pengaturan backup, serta tombol kontrol layanan di panel bawah, lalu tandai elemen yang memiliki cacat desain paling berisiko.",
    correctElementId: "danger-wipe-btn",
    correctReasonId: "r_h5_one_click_wipe",
    reasonOptions: [
      {
        id: "r_h5_one_click_wipe",
        label:
          "Aksi destruktif penghapusan database produksi langsung berjalan dalam 1 klik tanpa dialog konfirmasi ketik ulang nama cluster.",
      },
      {
        id: "r_h5_dark_theme",
        label:
          "Panel metrik server menyembunyikan informasi total baris data dan status layanan cluster.",
      },
      {
        id: "r_h5_missing_logo",
        label:
          'Tombol "Restart Service" berada di halaman terpisah dan tidak tampil di panel aksi ini.',
      },
    ],
    wrongElementHint:
      "Perhatikan tombol berbahaya di panel aksi bawah yang langsung melenyapkan ratusan ribu baris data produksi dalam sekejap.",
    wrongReasonHint:
      "Tombol target sudah benar. Pilih alasan mengenai tidak adanya pengaman ganda pada tindakan permanen berisiko tinggi.",
    violatedTheory:
      "Error Prevention (#05) mewajibkan proteksi ekstra sebelum aksi destruktif permanen dijalankan, apalagi bila diletakkan bersebelahan dengan tombol operasional rutin seperti Restart.",
    designRecommendation:
      'Jauhkan tombol destruktif ke bagian Danger Zone terpisah dan wajibkan konfirmasi eksplisit (misalnya mengetik nama database "prod-primary-db") sebelum penghapusan dieksekusi.',
  },
  {
    missionCode: "H5_04",
    heuristicNumber: "05",
    heuristicTitle: "Error Prevention",
    quizType: "interactive",
    componentKey: "EpBankTransfer",
    title: "Formulir Transfer Dana Internet Banking",
    instruction:
      "Cobalah lakukan transfer dana di portal SakuBank: pilih rekening tujuan, isi atau periksa nominal transfer serta catatan transaksi, lalu proses pengiriman. Temukan bagian antarmuka yang bermasalah pada Mode Tandai Elemen.",
    correctElementId: "instant-transfer-btn",
    correctReasonId: "r_h5_no_review_limit",
    reasonOptions: [
      {
        id: "r_h5_no_review_limit",
        label:
          "Mengirim dana secara permanen dalam 1 klik tanpa halaman tinjau konfirmasi penerima maupun pencegahan nominal melebihi saldo.",
      },
      {
        id: "r_h5_green_card",
        label:
          "Kartu rekening utama menyembunyikan nominal saldo tersedia dari pengguna.",
      },
      {
        id: "r_h5_three_recipients",
        label:
          "Daftar rekening tujuan tidak menyertakan nama bank dan nomor rekening penerima.",
      },
    ],
    wrongElementHint:
      "Amati tombol eksekusi transaksi yang langsung memotong saldo hingga minus tanpa langkah verifikasi apa pun.",
    wrongReasonHint:
      "Tombol kirim sudah benar. Identifikasi bahaya utama saat transaksi uang langsung diproses tanpa layar konfirmasi.",
    violatedTheory:
      "Pada sistem finansial berisiko tinggi, Error Prevention (#05) menuntut adanya langkah peninjauan ulang (review screen), format pemisah ribuan yang jelas, serta pemblokiran tombol kirim jika saldo tidak mencukupi.",
    designRecommendation:
      "Nonaktifkan tombol kirim saat nominal melebihi saldo, format angka dengan pemisah titik ribuan otomatis, dan tampilkan modal ringkasan konfirmasi + verifikasi PIN sebelum dana dikirim.",
  },
  {
    missionCode: "H5_05",
    heuristicNumber: "05",
    heuristicTitle: "Error Prevention",
    quizType: "interactive",
    componentKey: "EpEmailComposer",
    title: "Pengiriman Email Massal Berlampiran",
    instruction:
      "Tinjau draf email pada MailBox Pro beserta penerima, isi pesan, dan status lampirannya, lalu coba kirimkan pesan tersebut. Setelah melihat hasilnya, tandai komponen yang bermasalah.",
    correctElementId: "send-mail-btn",
    correctReasonId: "r_h5_missing_attach",
    reasonOptions: [
      {
        id: "r_h5_missing_attach",
        label:
          'Sistem langsung mengirim email ke 45 orang tanpa peringatan lupa lampiran padahal teks menyebut kata "Terlampir" dan tanpa opsi Undo Send.',
      },
      {
        id: "r_h5_no_cc_field",
        label:
          "Kolom penerima hanya ditujukan untuk satu alamat email pribadi dan tidak menunjukkan jumlah penerima.",
      },
      {
        id: "r_h5_toolbar_icons",
        label:
          "Judul subjek email dikosongkan dan dikunci sehingga tidak dapat disunting oleh pengguna.",
      },
    ],
    wrongElementHint:
      "Periksa tombol aksi utama yang langsung menyebarkan email keliru kepada 45 penerima tanpa penjagaan.",
    wrongReasonHint:
      "Tombol kirim sudah tepat. Fokus pada absennya deteksi lampiran yang terlupa dan jeda pembatalan.",
    violatedTheory:
      "Error Prevention (#05) membantu mengantisipasi kelupaan manusiawi (slips), seperti mengirim pesan yang menjanjikan lampiran namun berkasnya belum diunggah, serta mencegah salah kirim massal.",
    designRecommendation:
      'Deteksi kata kunci seperti "terlampir/lampiran" saat 0 berkas terunggah dan tampilkan dialog pengingat, serta berikan jeda "Urungkan Pengiriman (Undo)" selama 5–10 detik.',
  },
  {
    missionCode: "H6_01",
    heuristicNumber: "06",
    heuristicTitle: "Recognition Rather than Recall",
    quizType: "interactive",
    componentKey: "RrIconNav",
    title: "Bilah Alat Workspace Dokumen",
    instruction:
      "Eksplorasi ruang kerja editor DocsCraft di bawah ini: coba gunakan pencarian, tombol simpan, dan tombol kontrol di bagian atas. Tandai elemen antarmuka yang menurut Kamu melanggar prinsip desain.",
    correctElementId: "icon-only-toolbar",
    correctReasonId: "r_h6_abstract_icons",
    reasonOptions: [
      {
        id: "r_h6_abstract_icons",
        label:
          "Deretan ikon abstrak ditampilkan tanpa label teks maupun tooltip sehingga pengguna harus menebak fungsinya.",
      },
      {
        id: "r_h6_slow_loading",
        label:
          'Tombol "Simpan Draf" dan kolom pencarian dokumen tidak memiliki label maupun teks petunjuk.',
      },
      {
        id: "r_h6_no_shortcut",
        label:
          "Judul dokumen dan jumlah kolaborator online disembunyikan dari bilah atas workspace.",
      },
    ],
    wrongElementHint:
      "Amati kelompok tombol kontrol di bilah alat atas yang hanya mengandalkan simbol tanpa penjelasan teks.",
    wrongReasonHint:
      "Elemen toolbar benar, tetapi identifikasi alasan utama mengapa pengguna kesulitan mengenali fungsi tombol-tombol tersebut.",
    violatedTheory:
      "Recognition Rather than Recall (#06) menekankan bahwa pengguna seharusnya mengenali fungsi langsung dari tampilan yang terlihat, bukan dipaksa mengingat arti ikon abstrak dari pengalaman sebelumnya.",
    designRecommendation:
      "Sertakan label teks singkat di samping ikon utama atau tampilkan tooltip deskriptif saat kursor diarahkan agar fungsi setiap alat langsung dikenali.",
  },
  {
    missionCode: "H6_02",
    heuristicNumber: "06",
    heuristicTitle: "Recognition Rather than Recall",
    quizType: "interactive",
    componentKey: "RrPasswordForm",
    title: "Formulir Keamanan Kata Sandi",
    instruction:
      "Cobalah selesaikan proses pendaftaran akun baru di portal VaultAuth dengan mengisi formulir dan menekan tombol daftar. Perhatikan respons yang muncul, lalu tandai bagian formulir yang bermasalah.",
    correctElementId: "password-field-group",
    correctReasonId: "r_h6_hidden_rules",
    reasonOptions: [
      {
        id: "r_h6_hidden_rules",
        label:
          "Daftar syarat kata sandi disembunyikan dari layar sehingga pengguna harus menebak aturan panjang, huruf besar, dan simbol saat mengisi.",
      },
      {
        id: "r_h6_role_dropdown",
        label:
          "Kolom Divisi / Peran memaksa pengguna mengetik nama divisi secara manual tanpa dropdown pilihan.",
      },
      {
        id: "r_h6_left_sidebar",
        label:
          "Kolom Nama Lengkap dan Kata Sandi sama-sama menghilangkan label judul di atas kotak input.",
      },
    ],
    wrongElementHint:
      "Cari kolom isian yang aturannya baru ketahuan setelah pengisian gagal, bukannya ditampilkan secara langsung di dekat kolom.",
    wrongReasonHint:
      "Kolom kata sandi sudah tepat. Pilih alasan mengapa menyembunyikan aturan membuat pengguna harus mengandalkan ingatan.",
    violatedTheory:
      "Recognition Rather than Recall (#06) menyarankan agar instruksi dan kriteria format selalu terlihat di antarmuka secara langsung (visible checklist), sehingga pengguna tidak perlu menghafal atau menebak syarat tersembunyi.",
    designRecommendation:
      "Tampilkan daftar kriteria kata sandi secara persisten di bawah kolom input (misalnya indikator centang langsung untuk min. 10 karakter, huruf kapital, dan simbol).",
  },
  {
    missionCode: "H6_03",
    heuristicNumber: "06",
    heuristicTitle: "Recognition Rather than Recall",
    quizType: "interactive",
    componentKey: "RrAnalyticsFilter",
    title: "Filter Kueri Dashboard Analitik",
    instruction:
      'Gunakan dasbor PulseMetrics untuk menyaring daftar transaksi (misalnya mencari transaksi berstatus "Lunas" atau wilayah "Jakarta"), mengubah rentang tanggal, atau mengekspor laporan. Tandai elemen yang paling bermasalah.',
    correctElementId: "command-filter-input",
    correctReasonId: "r_h6_syntax_recall",
    reasonOptions: [
      {
        id: "r_h6_syntax_recall",
        label:
          "Filter memaksa pengguna menghafal kode sintaks kueri teks tanpa menyediakan chip kategori, dropdown, atau saran otomatis.",
      },
      {
        id: "r_h6_kpi_three_cols",
        label:
          "Pilihan rentang waktu (7D, 30D, 90D) mengharuskan pengguna mengetik angka hari secara manual.",
      },
      {
        id: "r_h6_table_borders",
        label:
          "Tabel transaksi menghilangkan kolom Status (Lunas/Tertunda) dan Wilayah.",
      },
    ],
    wrongElementHint:
      "Perhatikan kotak pencarian/filter tepat di atas tabel yang menolak kata biasa dan tidak memberi daftar opsi untuk dipilih.",
    wrongReasonHint:
      "Komponen filter sudah benar. Fokus pada mengapa memaksa pengguna menghafal sintaks melanggar Recognition Rather than Recall.",
    violatedTheory:
      "Recognition Rather than Recall (#06) menegaskan bahwa memilih dari daftar opsi atau filter visual yang terlihat jauh lebih ringan secara kognitif daripada mengetik sintaks perintah dari ingatan.",
    designRecommendation:
      'Sediakan tombol chip filter cepat ("Status: Lunas / Tertunda", "Wilayah") dan daftar saran otomatis (autocomplete) ketika kotak filter diklik.',
  },
  {
    missionCode: "H6_04",
    heuristicNumber: "06",
    heuristicTitle: "Recognition Rather than Recall",
    quizType: "interactive",
    componentKey: "RrPhotoStudio",
    title: "Panel Efek Studio Editor Foto",
    instruction:
      "Cobalah edit tampilan gambar di PixelCanvas Studio menggunakan kontrol zoom, rasio kanvas, dan panel pengaturan yang tersedia. Setelah mencoba, tandai area antarmuka yang bermasalah.",
    correctElementId: "cryptic-sliders-panel",
    correctReasonId: "r_h6_cryptic_codes",
    reasonOptions: [
      {
        id: "r_h6_cryptic_codes",
        label:
          "Preset dan slider hanya memakai kode abstrak (P-01..P-04, LUM, CHR) tanpa nama efek yang jelas atau pratinjau visual.",
      },
      {
        id: "r_h6_canvas_aspect",
        label:
          'Pemilih rasio aspek memakai kode angka biner abstrak tanpa penjelasan "Persegi" atau "Layar Lebar".',
      },
      {
        id: "r_h6_zoom_buttons",
        label:
          "Kontrol zoom kanvas tidak tersedia sehingga pengguna tidak dapat memilih tingkat perbesaran (50%, 100%, Fit).",
      },
    ],
    wrongElementHint:
      "Cari panel kontrol yang menggunakan kode huruf/angka abstrak sehingga Kamu harus mencoba satu per satu atau menghafal fungsinya.",
    wrongReasonHint:
      "Panel kontrol sudah tepat. Pilih alasan tentang penggunaan kode dan singkatan internal yang memaksa pengguna mengingat arti tiap kontrol.",
    violatedTheory:
      "Recognition Rather than Recall (#06) meminta label alat dan preset menggambarkan efeknya secara langsung—baik melalui nama bahasa manusia maupun thumbnail pratinjau—bukan kode arbitrer.",
    designRecommendation:
      'Ganti kode "P-01..P-04" dengan thumbnail pratinjau dan nama deskriptif (mis. "Hitam Putih", "Hangat Retro"), serta tulis label lengkap "Kecerahan" dan "Saturasi".',
  },
  {
    missionCode: "H6_05",
    heuristicNumber: "06",
    heuristicTitle: "Recognition Rather than Recall",
    quizType: "interactive",
    componentKey: "RrWizardCheckout",
    title: "Alur Klaim Garansi Dua Langkah",
    instruction:
      "Jalankan alur pengajuan klaim garansi di CareService Hub mulai dari Langkah 1 hingga mencoba mengirim formulir pada Langkah 2. Tandai bagian antarmuka yang bermasalah.",
    correctElementId: "memory-dependent-step2",
    correctReasonId: "r_h6_cross_step_recall",
    reasonOptions: [
      {
        id: "r_h6_cross_step_recall",
        label:
          "Informasi Nomor Seri dari Langkah 1 dihilangkan dan pengguna dipaksa mengetik ulang kode tersebut dari ingatan di Langkah 2.",
      },
      {
        id: "r_h6_warm_palette",
        label:
          "Pada Langkah 2, panel ringkasan perangkat dan Nomor Seri dari Langkah 1 ditampilkan lengkap di samping formulir.",
      },
      {
        id: "r_h6_issue_select",
        label:
          "Kategori keluhan pada Langkah 2 tidak memiliki dropdown pilihan sehingga pengguna harus mengetik kode kerusakan.",
      },
    ],
    wrongElementHint:
      "Masuklah ke Langkah 2 (atau aktifkan Mode Tandai Elemen) dan periksa kotak input yang menyuruh Kamu mengingat detail dari halaman sebelumnya.",
    wrongReasonHint:
      "Area formulir Langkah 2 sudah benar. Fokus pada hilangnya konteks lintas langkah yang memaksa pengguna mengandalkan ingatan.",
    violatedTheory:
      "Recognition Rather than Recall (#06) menyatakan pengguna tidak boleh dipaksa mengingat informasi dari satu layar ke layar berikutnya; konteks pilihan sebelumnya harus tetap terlihat atau terisi otomatis.",
    designRecommendation:
      "Tampilkan panel ringkasan perangkat terpilih beserta Nomor Seri secara otomatis di Langkah 2 sehingga pengguna cukup mengenali dan memverifikasinya tanpa mengetik ulang dari ingatan.",
  },
  // ── Heuristik #01 ──────────────────────────────────────────────
  {
    missionCode: "H1_01",
    heuristicNumber: "01",
    heuristicTitle: "Visibility of System Status",
    quizType: "interactive",
    componentKey: "VsVideoExport",
    title: "Export Video CutLab Studio",
    instruction:
      'Cobalah proses export video di CutLab Studio: pilih format output, ubah kualitas render, lalu tekan tombol "Mulai Export". Perhatikan respons sistem setelah tombol ditekan, kemudian tandai elemen yang bermasalah.',
    correctElementId: "export-btn",
    correctReasonId: "r_h1_no_export_progress",
    reasonOptions: [
      {
        id: "r_h1_no_export_progress",
        label:
          'Tombol Export hanya berubah menjadi teks statis "Memproses..." tanpa bilah progres (progress bar), persentase (%), atau spinner animasi yang menunjukkan kemajuan render.',
      },
      {
        id: "r_h1_format_missing",
        label:
          "Daftar format output hanya menyediakan pilihan MP4 tanpa opsi MOV maupun WebM.",
      },
      {
        id: "r_h1_no_preview",
        label:
          "Area pratinjau video menyembunyikan informasi durasi dan judul video dari pengguna.",
      },
    ],
    wrongElementHint:
      "Perhatikan elemen tombol aksi utama yang memulai proses panjang tanpa memberikan umpan balik visual progres kepada pengguna.",
    wrongReasonHint:
      "Tombol Export sudah tepat. Fokus pada ketiadaan indikator proses yang membuat pengguna bingung apakah render sudah berjalan.",
    violatedTheory:
      "Visibility of System Status (#01) mengharuskan sistem selalu memberi tahu pengguna tentang proses yang sedang berlangsung. Proses render video yang bisa memakan beberapa menit harus disertai indikator progres yang jelas.",
    designRecommendation:
      'Tampilkan progress bar dengan persentase (0%–100%), estimasi waktu tersisa, dan ubah status tombol menjadi "Merender..." dengan spinner saat proses berjalan.',
  },
  {
    missionCode: "H1_02",
    heuristicNumber: "01",
    heuristicTitle: "Visibility of System Status",
    quizType: "interactive",
    componentKey: "VsCloudSync",
    title: "Sinkronisasi File SyncVault",
    instruction:
      'Gunakan SyncVault untuk menyinkronkan file cloud: lihat informasi kapasitas penyimpanan, periksa antrian file, lalu tekan tombol "Sinkronkan Sekarang". Amati apa yang terjadi setelah klik, dan tandai elemen yang bermasalah.',
    correctElementId: "sync-now-btn",
    correctReasonId: "r_h1_instant_status",
    reasonOptions: [
      {
        id: "r_h1_instant_status",
        label:
          'Status berubah langsung ke "Tersinkronkan" tanpa indikator proses, sehingga pengguna tidak tahu apakah 340 MB file benar-benar berhasil diunggah.',
      },
      {
        id: "r_h1_no_folder",
        label:
          "Daftar antrian sinkronisasi tidak menampilkan ukuran (MB) dari masing-masing berkas yang akan diunggah.",
      },
      {
        id: "r_h1_capacity_color",
        label:
          "Informasi total kapasitas penyimpanan (100 GB) disembunyikan dari layar utama.",
      },
    ],
    wrongElementHint:
      "Perhatikan tombol yang memulai proses sinkronisasi besar — amati apa yang terjadi segera setelah Kamu menekannya.",
    wrongReasonHint:
      "Tombol sinkronisasi sudah tepat. Fokus pada perubahan status yang terlalu instan tanpa umpan balik proses yang nyata.",
    violatedTheory:
      "Visibility of System Status (#01) mewajibkan sistem memberikan umpan balik yang sesuai dalam waktu yang wajar. Perubahan status instan tanpa indikator proses pada operasi besar menyesatkan pengguna.",
    designRecommendation:
      'Tampilkan bilah progres unggah per file, persentase total, dan kecepatan transfer. Status "Tersinkronkan" hanya tampil setelah proses benar-benar selesai.',
  },
  // ── Heuristik #02 ──────────────────────────────────────────────
  {
    missionCode: "H2_01",
    heuristicNumber: "02",
    heuristicTitle: "Match Between System and the Real World",
    quizType: "interactive",
    componentKey: "MwCalendar",
    title: "Kalender Meeting TeamCal",
    instruction:
      'Gunakan TeamCal untuk menjelajahi kalender: klik tombol navigasi "Sebelumnya" dan "Berikutnya" untuk berpindah bulan, pilih tanggal yang ada acara, dan amati format waktu yang ditampilkan. Tandai elemen yang bermasalah.',
    correctElementId: "month-nav-arrows",
    correctReasonId: "r_h2_reversed_arrows",
    reasonOptions: [
      {
        id: "r_h2_reversed_arrows",
        label:
          'Tombol navigasi kalender terbalik: tombol "‹ Sebelumnya" justru memajukan bulan, sedangkan "Berikutnya ›" malah memundurkan bulan.',
      },
      {
        id: "r_h2_epoch_time",
        label:
          "Waktu acara ditampilkan dalam format angka epoch Unix yang tidak terbaca pengguna awam.",
      },
      {
        id: "r_h2_no_timezone",
        label:
          "Header hari pada grid kalender memakai singkatan bahasa Inggris (Mon, Tue, Wed) di antara teks bahasa Indonesia.",
      },
    ],
    wrongElementHint:
      "Coba klik tombol navigasi untuk berpindah bulan dan perhatikan apakah hasilnya sesuai dengan ekspektasi pengguna.",
    wrongReasonHint:
      "Tombol navigasi sudah tepat. Fokus pada perilaku yang bertentangan dengan kebiasaan dan ekspektasi pengguna di dunia nyata.",
    violatedTheory:
      "Match Between System and the Real World (#02) menuntut antarmuka mengikuti konvensi yang familier. Tombol panah kiri (‹) secara universal berarti mundur/sebelumnya, bukan maju.",
    designRecommendation:
      'Pastikan tombol "‹ Sebelumnya" benar-benar memundurkan bulan dan "Berikutnya ›" memajukan bulan, sesuai ekspektasi konvensi navigasi kalender universal.',
  },
  {
    missionCode: "H2_02",
    heuristicNumber: "02",
    heuristicTitle: "Match Between System and the Real World",
    quizType: "interactive",
    componentKey: "MwOrderTracker",
    title: "Pelacakan Paket KirimCepat Express",
    instruction:
      'Gunakan portal KirimCepat Express untuk mengecek status pengiriman paket belanja Anda: coba ganti nomor pesanan, tekan "Segarkan Status", periksa alamat tujuan, atau klik "Hubungi Kurir". Tandai elemen yang bermasalah.',
    correctElementId: "order-status-jargon-panel",
    correctReasonId: "r_h2_order_system_jargon",
    reasonOptions: [
      {
        id: "r_h2_02_st_locked",
        label:
          'Tombol "Segarkan Status" pada panel pengiriman dikunci sehingga tidak dapat diklik.',
      },
      {
        id: "r_h2_order_system_jargon",
        label:
          "Panel status pengiriman menampilkan kode internal sistem & epoch Unix (STATE_ENUM, TX_DISPATCH_HUB_03, BOOL_IN_TRANSIT, ETA_UNIX_EPOCH) yang tidak dipahami pembeli awam.",
      },
      {
        id: "r_h2_02_st_empty",
        label:
          "Panel status pengiriman tampil kosong tanpa menampilkan informasi apa pun mengenai paket.",
      },
    ],
    wrongElementHint:
      "Perhatikan kotak yang seharusnya memberi tahu pembeli di mana posisi paket mereka dan kapan paket tiba dengan bahasa sehari-hari.",
    wrongReasonHint:
      "Panel status pengiriman sudah tepat. Fokus pada penggunaan kode database dan stempel waktu teknis yang asing bagi pembeli belanja online.",
    violatedTheory:
      "Match Between System and the Real World (#02) mengharuskan antarmuka berbicara dalam bahasa pengguna sehari-hari. Untuk pembeli belanja online, istilah seperti TX_DISPATCH_HUB_03, BOOL_IN_TRANSIT, atau ETA_UNIX_EPOCH sangat membingungkan.",
    designRecommendation:
      'Ganti kode teknis dengan bahasa manusiawi yang familier, misalnya: "Paket sedang dalam perjalanan menuju Bandung", estimasi tiba "Besok, 4 Des (14:00–17:00 WIB)", dan riwayat pelacakan berurutan.',
  },
  // ── Heuristik #03 ──────────────────────────────────────────────
  {
    missionCode: "H3_01",
    heuristicNumber: "03",
    heuristicTitle: "User Control and Freedom",
    quizType: "interactive",
    componentKey: "UcTextEditor",
    title: "Modal Editor Dokumen NoteFlow",
    instruction:
      'Gunakan editor NoteFlow: coba format teks dengan toolbar, lalu klik tombol "Buat Dokumen Baru". Perhatikan modal yang muncul dan cobalah untuk keluar/membatalkan tanpa melanjutkan proses. Tandai elemen yang bermasalah.',
    correctElementId: "modal-locked-footer",
    correctReasonId: "r_h3_no_cancel_modal",
    reasonOptions: [
      {
        id: "r_h3_no_cancel_modal",
        label:
          'Footer modal hanya berisi tombol "Lanjut & Buat Dokumen" tanpa tombol Batal, Tutup, atau ikon × sehingga pengguna tidak bisa keluar dari modal.',
      },
      {
        id: "r_h3_no_autosave",
        label:
          "Editor tidak menyimpan draf secara otomatis saat pengguna meninggalkan halaman.",
      },
      {
        id: "r_h3_toolbar_limited",
        label:
          "Bilah format teks di bagian atas menggunakan latar belakang hitam pekat yang menutupi tombol editor.",
      },
    ],
    wrongElementHint:
      "Fokus pada area kontrol di bagian bawah modal yang seharusnya memberi pengguna kebebasan untuk keluar tanpa harus menyelesaikan proses.",
    wrongReasonHint:
      "Footer modal sudah tepat. Pilih alasan tentang ketiadaan tombol keluar yang menjebak pengguna di dalam alur.",
    violatedTheory:
      'User Control and Freedom (#03) menegaskan pengguna butuh "pintu keluar darurat" yang jelas. Modal tanpa tombol Batal memaksa pengguna melanjutkan proses yang mungkin tidak disengaja.',
    designRecommendation:
      'Tambahkan tombol "Batal" di kiri footer modal dan ikon × di pojok kanan atas header. Jika ada konten yang akan hilang, tampilkan konfirmasi sebelum menutup.',
  },
  {
    missionCode: "H3_02",
    heuristicNumber: "03",
    heuristicTitle: "User Control and Freedom",
    quizType: "interactive",
    componentKey: "UcPhotoGallery",
    title: "Galeri Foto FrameVault",
    instruction:
      'Jelajahi galeri foto FrameVault: suka beberapa foto, lihat jumlah koleksi, lalu coba tekan tombol "Hapus Album Permanen". Perhatikan apa yang terjadi dan apakah ada cara untuk membatalkan atau memulihkannya.',
    correctElementId: "delete-album-btn",
    correctReasonId: "r_h3_no_undo_delete",
    reasonOptions: [
      {
        id: "r_h3_no_undo_delete",
        label:
          'Tombol "Hapus Album Permanen" langsung menghapus 48 foto selamanya tanpa konfirmasi, opsi Undo, atau Recycle Bin.',
      },
      {
        id: "r_h3_no_slideshow",
        label:
          "Informasi jumlah foto di dalam album disembunyikan dari halaman utama galeri.",
      },
      {
        id: "r_h3_like_missing",
        label:
          'Tombol "Unduh Semua" dan "Hapus Album Permanen" menggunakan warna merah yang identik.',
      },
    ],
    wrongElementHint:
      "Perhatikan tombol aksi destruktif yang langsung menghilangkan seluruh koleksi foto tanpa langkah mundur.",
    wrongReasonHint:
      "Tombol hapus album sudah tepat. Fokus pada ketiadaan mekanisme pemulihan setelah tindakan permanen dilakukan.",
    violatedTheory:
      "User Control and Freedom (#03) mensyaratkan adanya mekanisme Undo atau konfirmasi untuk aksi destruktif. Menghapus 48 foto selamanya dengan satu klik tanpa pemulihan melanggar prinsip ini.",
    designRecommendation:
      'Tambahkan dialog konfirmasi dua langkah sebelum penghapusan, sediakan Recycle Bin selama 30 hari, atau minimal tampilkan notifikasi "Undo" selama 10 detik setelah penghapusan.',
  },
  // ── Heuristik #04 ──────────────────────────────────────────────
  {
    missionCode: "H4_01",
    heuristicNumber: "04",
    heuristicTitle: "Consistency and Standards",
    quizType: "interactive",
    componentKey: "CsDashboard",
    title: "Dashboard Multi-Panel InsightBoard",
    instruction:
      "Gunakan dashboard InsightBoard: perbarui data, lalu coba tombol aksi simpan pada panel kiri dan panel kanan. Tandai elemen yang tidak konsisten.",
    correctElementId: "inconsistent-action-labels",
    correctReasonId: "r_h4_different_labels",
    reasonOptions: [
      {
        id: "r_h4_different_labels",
        label:
          'Tombol untuk aksi yang sama diberi label berbeda: "Simpan Filter" di panel kiri vs "Rekam Preferensi" di panel kanan, membingungkan pengguna tentang perbedaan fungsinya.',
      },
      {
        id: "r_h4_inconsistent_add_icons",
        label:
          'Tombol "Simpan Filter" berwarna merah terang sementara tombol "Rekam Preferensi" berwarna hijau tua.',
      },
      {
        id: "r_h4_metric_color",
        label:
          "Kartu metrik menampilkan tren negatif dengan warna hijau cerah dan tren positif dengan warna merah.",
      },
    ],
    wrongElementHint:
      "Bandingkan tombol-tombol aksi di panel kiri dan kanan yang seharusnya melakukan hal yang sama tetapi menggunakan nama berbeda.",
    wrongReasonHint:
      "Pasangan tombol sudah tepat. Pilih alasan tentang perbedaan label yang membingungkan untuk aksi yang fungsinya sama.",
    violatedTheory:
      "Consistency and Standards (#04) mengharuskan kata, situasi, dan tindakan yang serupa konsisten di seluruh produk. Label tombol yang berbeda untuk aksi sama menimbulkan kebingungan.",
    designRecommendation:
      'Gunakan label seragam untuk aksi yang sama di seluruh dashboard (misalnya selalu "Simpan Preferensi" atau "Simpan Pengaturan") sehingga pengguna tidak menebak apakah kedua tombol memiliki fungsi berbeda.',
  },
  {
    missionCode: "H4_02",
    heuristicNumber: "04",
    heuristicTitle: "Consistency and Standards",
    quizType: "interactive",
    componentKey: "CsAppSettings",
    title: "Pengaturan Akun NovaPulse",
    instruction:
      "Jelajahi halaman pengaturan NovaPulse: ubah preferensi notifikasi dan mode gelap, lalu perhatikan pasangan tombol aksi di bagian bawah. Bandingkan dengan konvensi standar aplikasi dan tandai elemen yang tidak konsisten.",
    correctElementId: "inconsistent-btn-pair",
    correctReasonId: "r_h4_btn_placement",
    reasonOptions: [
      {
        id: "r_h4_btn_placement",
        label:
          'Tombol destruktif "Nonaktifkan Akun" ditempatkan di kiri dengan gaya paling mencolok (merah solid), sementara tombol "Simpan" sebagai aksi utama justru di kanan dengan gaya redup (abu-abu).',
      },
      {
        id: "r_h4_toggle_style",
        label:
          'Label pengaturan menggunakan campuran istilah bahasa Inggris seperti "Push Notification" dan "Dark Mode" sementara judul halaman berbahasa Indonesia.',
      },
      {
        id: "r_h4_no_avatar",
        label:
          'Status Verifikasi Dua Langkah pada kartu keamanan bertuliskan "Nonaktif" berwarna merah.',
      },
    ],
    wrongElementHint:
      "Fokus pada pasangan tombol di bagian paling bawah halaman dan bandingkan penempatan serta gaya visualnya dengan konvensi umum.",
    wrongReasonHint:
      "Pasangan tombol sudah tepat. Pilih alasan tentang hierarki visual yang bertolak belakang dengan standar: aksi destruktif mencolok, aksi utama terlihat sekunder.",
    violatedTheory:
      "Consistency and Standards (#04) menyatakan aksi destruktif harus ditempatkan terpisah atau diberi visual yang konsisten sebagai peringatan, bukan dijadikan tombol paling mencolok yang malah mengundang klik tidak disengaja.",
    designRecommendation:
      'Tempatkan "Simpan" sebagai tombol primer di kanan, "Batal" sebagai sekunder di kiri. Pindahkan "Nonaktifkan Akun" ke bagian "Danger Zone" yang terpisah dengan penekanan warna merah sebagai peringatan, bukan undangan.',
  },
  // ── Heuristik #07 ──────────────────────────────────────────────
  {
    missionCode: "H7_01",
    heuristicNumber: "07",
    heuristicTitle: "Flexibility and Efficiency of Use",
    quizType: "interactive",
    componentKey: "FeTaskManager",
    title: "Backlog Task SprintDesk",
    instruction:
      "Gunakan SprintDesk untuk mengelola backlog: buka detail beberapa task dengan mengklik panah, tandai satu per satu sebagai selesai, dan bayangkan Kamu harus mengelola 50 task setiap hari. Tandai elemen yang menghambat efisiensi.",
    correctElementId: "no-bulk-task-list",
    correctReasonId: "r_h7_no_bulk_task",
    reasonOptions: [
      {
        id: "r_h7_no_bulk_task",
        label:
          "Daftar task tidak menyediakan checkbox multi-select atau tombol bulk action, memaksa pengguna mahir mengubah status setiap task satu per satu secara berulang.",
      },
      {
        id: "r_h7_no_drag_drop",
        label:
          "Setiap task tidak menampilkan label prioritas (High, Medium, Low) sehingga sulit dibedakan urgensinya.",
      },
      {
        id: "r_h7_sprint_name",
        label:
          "Informasi jumlah task yang sudah selesai disembunyikan dari header sprint.",
      },
    ],
    wrongElementHint:
      "Perhatikan area daftar task dan bayangkan mengelola puluhan item — apa yang dibutuhkan pengguna berpengalaman yang tidak tersedia di sana?",
    wrongReasonHint:
      "Daftar task sudah tepat. Fokus pada ketiadaan mekanisme pemrosesan massal yang membuat pengguna mahir harus mengulang aksi yang sama berkali-kali.",
    violatedTheory:
      "Flexibility and Efficiency of Use (#07) mendorong tersedianya akselerator untuk pengguna mahir. Ketiadaan bulk action memaksa pengguna melakukan kerja repetitif yang bisa diotomasi.",
    designRecommendation:
      'Tambahkan checkbox per baris, tombol "Pilih Semua", dan dropdown "Aksi Massal" (Tandai Selesai, Ubah Prioritas, Hapus). Sertakan pintasan keyboard seperti Spacebar untuk toggle status task yang sedang difokus.',
  },
  {
    missionCode: "H7_02",
    heuristicNumber: "07",
    heuristicTitle: "Flexibility and Efficiency of Use",
    quizType: "interactive",
    componentKey: "FeReportSearch",
    title: "Filter Laporan SalesHub",
    instruction:
      "Gunakan SalesHub untuk melihat laporan penjualan: isi tanggal mulai dan akhir secara manual lalu tampilkan laporan. Bayangkan Kamu harus melihat laporan harian setiap pagi — tandai elemen yang menghambat efisiensi.",
    correctElementId: "no-preset-filter",
    correctReasonId: "r_h7_no_date_preset",
    reasonOptions: [
      {
        id: "r_h7_no_date_preset",
        label:
          'Filter periode tidak menyediakan tombol preset cepat ("Hari ini", "7 Hari", "Bulan ini") sehingga pengguna harus mengisi tanggal secara manual setiap saat.',
      },
      {
        id: "r_h7_no_chart_type",
        label:
          "Halaman laporan tidak menyediakan tombol Ekspor di bagian kanan atas.",
      },
      {
        id: "r_h7_export_formats",
        label:
          "Kolom Tanggal Mulai dan Tanggal Akhir hanya menerima ketikan teks bebas tanpa pemilih kalender.",
      },
    ],
    wrongElementHint:
      "Perhatikan area input filter tanggal dan bayangkan pengguna yang membuka laporan setiap hari — apa yang seharusnya tersedia untuk mempercepat proses ini?",
    wrongReasonHint:
      "Area filter sudah tepat. Fokus pada ketiadaan tombol preset yang mengharuskan pengisian tanggal manual berulang setiap kali.",
    violatedTheory:
      "Flexibility and Efficiency of Use (#07) mendorong tersedianya preset atau template untuk pola penggunaan yang sering berulang. Mengisi tanggal manual setiap hari adalah pekerjaan yang bisa disederhanakan.",
    designRecommendation:
      'Tambahkan tombol quick-filter: "Hari ini", "Kemarin", "7 Hari Terakhir", "Bulan ini", "Bulan lalu". Tombol-tombol ini harus mengisi otomatis kolom tanggal dan langsung menampilkan laporan.',
  },
  // ── Heuristik #08 ──────────────────────────────────────────────
  {
    missionCode: "H8_01",
    heuristicNumber: "08",
    heuristicTitle: "Aesthetic and Minimalist Design",
    quizType: "interactive",
    componentKey: "AmPortfolio",
    title: "Profil Freelancer TalentFolio",
    instruction:
      'Jelajahi profil freelancer di TalentFolio: lihat portofolio, coba tombol "Hubungi Saya", dan amati keseluruhan halaman. Tandai bagian yang membuat informasi utama sulit ditemukan karena terlalu banyak elemen.',
    correctElementId: "badge-clutter-section",
    correctReasonId: "r_h8_badge_overload",
    reasonOptions: [
      {
        id: "r_h8_badge_overload",
        label:
          "Blok pencapaian dipenuhi 8 badge dan metadata tidak relevan (ID akun, tanggal bergabung, dll) yang mengalihkan perhatian dari informasi utama dan tombol kontak.",
      },
      {
        id: "r_h8_header_gradient",
        label:
          "Nama lengkap dan bidang keahlian freelancer tidak dicantumkan pada header profil.",
      },
      {
        id: "r_h8_portfolio_size",
        label:
          'Tombol "Hubungi Saya" disembunyikan ke dalam menu tarik-turun di pojok bawah halaman.',
      },
    ],
    wrongElementHint:
      "Cari blok konten yang menampilkan banyak label, badge, dan metadata yang tidak langsung membantu klien membuat keputusan untuk menghubungi freelancer.",
    wrongReasonHint:
      "Blok badge sudah tepat. Pilih alasan tentang kelebihan informasi dekoratif yang bersaing dengan konten dan aksi utama halaman.",
    violatedTheory:
      "Aesthetic and Minimalist Design (#08) menyatakan setiap elemen tambahan bersaing dengan informasi penting. Badge internal seperti ID akun dan tanggal bergabung tidak membantu klien dan mengurangi fokus halaman.",
    designRecommendation:
      "Batasi badge yang ditampilkan pada 2-3 pencapaian paling relevan bagi klien (Rating & Proyek Selesai). Sembunyikan metadata sistem (ID, tanggal) di halaman pengaturan. Beri ruang lebih pada portofolio dan tombol kontak.",
  },
  {
    missionCode: "H8_02",
    heuristicNumber: "08",
    heuristicTitle: "Aesthetic and Minimalist Design",
    quizType: "interactive",
    componentKey: "AmLoginPage",
    title: "Halaman Login WorkBridge",
    instruction:
      "Cobalah proses masuk ke aplikasi WorkBridge: isi email dan kata sandi, lalu klik tombol Masuk. Amati keseluruhan halaman dan tandai bagian yang mengganggu fokus pada tugas utama (login).",
    correctElementId: "promo-distraction-block",
    correctReasonId: "r_h8_login_clutter",
    reasonOptions: [
      {
        id: "r_h8_login_clutter",
        label:
          "Blok promo berisi banner diskon, ticker update fitur, dan widget referral memenuhi halaman login sehingga form masuk yang seharusnya menjadi fokus utama justru terjepit di bawah.",
      },
      {
        id: "r_h8_no_sso",
        label:
          "Form login tidak menyediakan tombol ikon mata untuk melihat kata sandi yang sedang diketik.",
      },
      {
        id: "r_h8_password_toggle",
        label:
          'Kolom masuk tidak memiliki label teks "Email" dan "Kata Sandi" di atas kotak inputnya.',
      },
    ],
    wrongElementHint:
      "Cari blok konten yang mendominasi halaman namun sama sekali tidak membantu pengguna menyelesaikan tugas utama mereka (masuk ke aplikasi).",
    wrongReasonHint:
      "Blok promo dan distraksi sudah tepat. Pilih alasan tentang konten promosi yang bersaing langsung dengan tugas utama pengguna di halaman login.",
    violatedTheory:
      "Aesthetic and Minimalist Design (#08) menegaskan bahwa halaman harus bebas dari informasi yang tidak mendukung tugas utama pengguna. Halaman login seharusnya fokus pada proses autentikasi.",
    designRecommendation:
      "Singkirkan semua widget promo, banner, dan ticker dari halaman login. Jika ada informasi penting (seperti update sistem), tampilkan sebagai notifikasi kecil yang tidak menghalangi form utama.",
  },
  // ── Heuristik #09 ──────────────────────────────────────────────
  {
    missionCode: "H9_01",
    heuristicNumber: "09",
    heuristicTitle: "Help Users Recognize, Diagnose, and Recover from Errors",
    quizType: "interactive",
    componentKey: "ErLoginAuth",
    title: "Error Login SecurePass Portal",
    instruction:
      'Cobalah masuk ke SecurePass Portal dengan data yang sudah terisi. Klik tombol "Masuk" dan perhatikan pesan error yang muncul. Tandai elemen yang gagal membantu pengguna memahami dan memperbaiki masalah login.',
    correctElementId: "vague-error-banner",
    correctReasonId: "r_h9_vague_401",
    reasonOptions: [
      {
        id: "r_h9_vague_401",
        label:
          'Banner error hanya menampilkan "Autentikasi gagal. Kode: 401" tanpa menjelaskan apakah email atau kata sandi yang salah, dan tanpa langkah pemulihan konkret.',
      },
      {
        id: "r_h9_no_caps_lock",
        label:
          "Form login menghapus paksa seluruh isi kolom email setiap kali tombol Masuk ditekan.",
      },
      {
        id: "r_h9_no_remember",
        label:
          'Tautan "Lupa Kata Sandi?" sama sekali tidak tersedia di dalam kartu formulir login.',
      },
    ],
    wrongElementHint:
      "Perhatikan pesan yang muncul setelah login gagal — apakah pesannya membantu Kamu memahami apa yang salah dan langkah apa yang harus dilakukan?",
    wrongReasonHint:
      "Banner error sudah tepat. Fokus pada ketidakjelasan pesan yang hanya menampilkan kode teknis tanpa panduan pemulihan yang bisa dipahami pengguna.",
    violatedTheory:
      "Help Users Recognize, Diagnose, and Recover from Errors (#09) mewajibkan pesan error ditulis dalam bahasa sederhana, menunjukkan masalah secara spesifik, dan memberikan saran perbaikan yang dapat ditindaklanjuti.",
    designRecommendation:
      'Ganti pesan dengan: "Email atau kata sandi salah. Periksa kembali keduanya, atau gunakan tautan Lupa Kata Sandi di bawah." Sorot field yang bermasalah dengan warna merah dan panduan langsung di bawah field tersebut.',
  },
  {
    missionCode: "H9_02",
    heuristicNumber: "09",
    heuristicTitle: "Help Users Recognize, Diagnose, and Recover from Errors",
    quizType: "interactive",
    componentKey: "ErDeadEnd404",
    title: "Halaman 404 EduPath LMS",
    instruction:
      'Jelajahi daftar kursus di EduPath LMS dan klik "Desain UI Lanjutan ↗" untuk membuka kursus tersebut. Perhatikan halaman yang muncul dan tandai bagian yang membuat pengguna tidak tahu harus melakukan apa selanjutnya.',
    correctElementId: "dead-end-404-page",
    correctReasonId: "r_h9_dead_end",
    reasonOptions: [
      {
        id: "r_h9_dead_end",
        label:
          'Halaman 404 hanya menampilkan kode error dan teks generik tanpa tombol "Kembali", "Ke Beranda", saran pencarian kursus lain, atau tautan navigasi — pengguna terjebak tanpa jalan keluar.',
      },
      {
        id: "r_h9_error_illustration",
        label:
          'Halaman 404 sudah menampilkan tombol besar "Kembali ke Daftar Kursus" di bagian bawah.',
      },
      {
        id: "r_h9_error_code_color",
        label:
          'Halaman 404 tidak menampilkan kode status angka "404" maupun keterangan halaman tidak ditemukan.',
      },
    ],
    wrongElementHint:
      "Perhatikan halaman yang muncul setelah kursus tidak ditemukan — apa yang seharusnya tersedia untuk membantu pengguna melanjutkan navigasinya?",
    wrongReasonHint:
      "Halaman 404 sudah tepat. Fokus pada ketiadaan opsi pemulihan yang membuat pengguna benar-benar terjebak tanpa jalan keluar.",
    violatedTheory:
      "Help Users Recognize, Diagnose, and Recover from Errors (#09) mengharuskan sistem menyediakan jalan pemulihan. Halaman 404 buntu tanpa navigasi adalah kegagalan total dalam membantu pengguna pulih dari error.",
    designRecommendation:
      'Tambahkan: tombol "Kembali ke Beranda", link "Jelajahi Kursus Lain", kolom pencarian kursus langsung di halaman 404, dan saran kursus terkait berdasarkan URL yang dicoba diakses.',
  },
  // ── Heuristik #10 ──────────────────────────────────────────────
  {
    missionCode: "H10_01",
    heuristicNumber: "10",
    heuristicTitle: "Help and Documentation",
    quizType: "interactive",
    componentKey: "HdOnboarding",
    title: "Impor Stok StockWise",
    instruction:
      "Gunakan fitur impor stok massal di StockWise: klik ikon bantuan (?), coba unggah file, dan perhatikan apakah ada panduan format file yang tersedia. Tandai elemen yang membiarkan pengguna kebingungan tanpa dokumentasi.",
    correctElementId: "no-help-panel",
    correctReasonId: "r_h10_empty_help",
    reasonOptions: [
      {
        id: "r_h10_empty_help",
        label:
          "Panel panduan format file benar-benar kosong dan ikon tanda tanya (?) tidak berfungsi, sehingga pengguna tidak tahu format kolom yang dibutuhkan atau cara mengunduh template.",
      },
      {
        id: "r_h10_drop_area",
        label:
          "Panel Panduan Format File sudah menampilkan daftar lengkap nama kolom CSV beserta contoh 3 baris valid.",
      },
      {
        id: "r_h10_history_empty",
        label:
          'Judul fitur "Impor Stok Massal" dan keterangan singkat fungsinya tidak tercantum di halaman.',
      },
    ],
    wrongElementHint:
      "Cari elemen yang seharusnya menjadi sumber panduan dan informasi format file, namun tidak memberikan bantuan apapun kepada pengguna.",
    wrongReasonHint:
      "Panel bantuan sudah tepat. Pilih alasan tentang ketiadaan dokumentasi dan panduan yang membuat pengguna harus menebak-nebak sendiri.",
    violatedTheory:
      "Help and Documentation (#10) mewajibkan tersedianya bantuan kontekstual untuk fitur teknis. Fitur impor data tanpa dokumentasi format memaksa pengguna trial-and-error yang membuang waktu.",
    designRecommendation:
      'Isi panel panduan dengan: daftar kolom wajib (kode_produk, nama, stok, harga), contoh 3 baris CSV valid, tombol "Unduh Template CSV" yang berfungsi, dan tooltip pada ikon ? yang menjelaskan format yang diterima.',
  },
  {
    missionCode: "H10_02",
    heuristicNumber: "10",
    heuristicTitle: "Help and Documentation",
    quizType: "interactive",
    componentKey: "HdHelpCenter",
    title: "Pusat Bantuan FlowDesk",
    instruction:
      "Jelajahi pusat bantuan FlowDesk: coba temukan jawaban tentang cara mengekspor data, buka beberapa artikel, dan perhatikan bagaimana struktur dan navigasinya. Tandai elemen yang membuat pencarian informasi menjadi sulit.",
    correctElementId: "missing-search-bar",
    correctReasonId: "r_h10_no_search",
    reasonOptions: [
      {
        id: "r_h10_no_search",
        label:
          "Pusat bantuan tidak memiliki kolom pencarian sama sekali, memaksa pengguna membuka dan membaca artikel satu per satu untuk menemukan informasi yang dibutuhkan.",
      },
      {
        id: "r_h10_no_category",
        label:
          "Artikel tidak dikelompokkan dalam kategori topik sehingga sulit menemukan artikel yang relevan.",
      },
      {
        id: "r_h10_article_count",
        label:
          'Pusat bantuan tidak menyediakan tombol "Hubungi Dukungan Langsung" di bagian bawah halaman.',
      },
    ],
    wrongElementHint:
      "Bayangkan Kamu mencari cara mengekspor data dengan cepat — apa elemen navigasi utama yang seharusnya ada di halaman ini namun tidak tersedia?",
    wrongReasonHint:
      "Area header pusat bantuan sudah tepat. Fokus pada ketiadaan fitur pencarian yang memaksa pengguna melakukan navigasi manual untuk menemukan informasi.",
    violatedTheory:
      "Help and Documentation (#10) menyatakan bantuan harus mudah dicari. Pusat bantuan tanpa kolom pencarian mengharuskan pengguna membaca semua konten secara linier, bertentangan dengan prinsip pencarian berbasis tugas.",
    designRecommendation:
      "Tambahkan kolom pencarian yang menonjol di bagian atas pusat bantuan dengan saran kata kunci otomatis serta tautan artikel populer untuk akses cepat.",
  },
];

/**
 * Gabungan seluruh misi yang diurutkan berdasarkan nomor topik heuristik (01-10).
 */
export const MISSIONS_DATA = [...INTERACTIVE_MISSIONS].sort(
  (a, b) => Number(a.heuristicNumber) - Number(b.heuristicNumber),
);

/**
 * Mengambil seluruh daftar soal/simulasi milik satu topik materi tertentu (urutan lokal mulai dari 1).
 */
export function getMissionsByTopic(heuristicNumber) {
  return MISSIONS_DATA.filter(
    (m) => m.heuristicNumber === String(heuristicNumber).padStart(2, "0"),
  );
}

/**
 * Data contoh leaderboard Kelas IMK untuk melengkapi tampilan
 * ketika database Supabase masih berisi kurang dari 5 mahasiswa.
 */
export const SAMPLE_LEADERBOARD_USERS = [
  {
    id: "sample-1",
    name: "Nadia Putri",
    total_score: 1080,
    badges: [
      "inspektur_pemula",
      "error_preventer",
      "sharp_mind",
      "mata_elang",
      "ux_inspector",
    ],
    isSample: true,
  },
  {
    id: "sample-2",
    name: "Raka Pratama",
    total_score: 940,
    badges: ["inspektur_pemula", "error_preventer", "ux_inspector"],
    isSample: true,
  },
  {
    id: "sample-3",
    name: "Sinta Maharani",
    total_score: 820,
    badges: ["inspektur_pemula", "sharp_mind", "ux_inspector"],
    isSample: true,
  },
  {
    id: "sample-4",
    name: "Dimas Arya",
    total_score: 560,
    badges: ["inspektur_pemula", "mata_elang"],
    isSample: true,
  },
  {
    id: "sample-5",
    name: "Fajar Nugroho",
    total_score: 360,
    badges: ["inspektur_pemula"],
    isSample: true,
  },
];
