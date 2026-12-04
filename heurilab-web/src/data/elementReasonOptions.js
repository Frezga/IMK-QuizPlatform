/**
 * Peta pilihan alasan dinamis per elemen yang ditandai pada setiap misi.
 * Setiap elemen menampilkan 3 opsi yang spesifik membahas elemen tersebut
 * sehingga tidak menimbulkan ambiguitas lintas elemen saat Mode Tandai aktif.
 */
export const ELEMENT_REASON_OPTIONS = {
  // ── H1_01: CutLab Studio (VsVideoExport.vue) ───────────────────
  H1_01: {
    'export-btn': [
      {
        id: 'r_h1_01_btn_color',
        label: 'Tombol "Mulai Export" tidak dapat diklik sama sekali sebelum pengguna mengubah resolusi ke 4K.',
      },
      {
        id: 'r_h1_no_export_progress',
        label: 'Tombol Export hanya berubah menjadi teks statis "Memproses..." tanpa bilah progres (progress bar), persentase (%), atau spinner animasi yang menunjukkan kemajuan render.',
      },
      {
        id: 'r_h1_01_btn_label',
        label: 'Label tombol "Mulai Export" terpotong dan tidak disertai ikon unduh maupun keterangan aksi.',
      },
    ],
    'project-title-pill': [
      {
        id: 'r_h1_01_proj_hidden',
        label: 'Nama berkas proyek aktif ("promo-video-final.clp") disembunyikan dari bilah atas studio.',
      },
      {
        id: 'r_h1_01_proj_jargon',
        label: 'Badge judul proyek menampilkan kode hex acak yang tidak mencerminkan nama proyek.',
      },
      {
        id: 'r_h1_01_proj_contrast',
        label: 'Teks nama proyek berwarna transparan sehingga menyatu dengan latar putih header.',
      },
    ],
    'preview-area': [
      {
        id: 'r_h1_01_prev_nodur',
        label: 'Area pratinjau video tidak menampilkan informasi durasi maupun judul proyek video.',
      },
      {
        id: 'r_h1_01_prev_promo',
        label: 'Area pratinjau dipenuhi banner iklan pop-up yang menutupi layar pemutar video.',
      },
      {
        id: 'r_h1_01_prev_noplay',
        label: 'Area pratinjau tidak memiliki ikon pemutar (Play) sebagai penanda kanvas video.',
      },
    ],
    'format-selector': [
      {
        id: 'r_h1_01_fmt_single',
        label: 'Panel Format Output hanya menyediakan satu pilihan (MP4) tanpa opsi MOV maupun WebM.',
      },
      {
        id: 'r_h1_01_fmt_locked',
        label: 'Pilihan format output terkunci permanen sehingga pengguna tidak dapat berpindah opsi.',
      },
      {
        id: 'r_h1_01_fmt_nostatus',
        label: 'Pilihan format yang sedang aktif tidak memiliki penanda visual atau warna pembeda.',
      },
    ],
    'quality-selector': [
      {
        id: 'r_h1_01_qual_code',
        label: 'Opsi kualitas render hanya ditulis dengan kode angka internal ("Q1", "Q2", "Q3") tanpa keterangan.',
      },
      {
        id: 'r_h1_01_qual_locked',
        label: 'Pengguna tidak dapat mengganti pilihan antara Draft, Standard, dan High Quality.',
      },
      {
        id: 'r_h1_01_qual_hidden',
        label: 'Daftar kualitas render disembunyikan ke dalam menu pengaturan tingkat lanjut.',
      },
    ],
  },

  // ── H1_02: SyncVault (VsCloudSync.vue) ─────────────────────────
  H1_02: {
    'sync-now-btn': [
      {
        id: 'r_h1_instant_status',
        label: 'Saat tombol ditekan, status berubah langsung ke "Tersinkronkan" tanpa indikator proses, sehingga pengguna tidak tahu apakah 340 MB file benar-benar berhasil diunggah.',
      },
      {
        id: 'r_h1_02_btn_hidden',
        label: 'Tombol "Sinkronkan Sekarang" tidak memiliki label teks dan hanya berupa ikon kecil.',
      },
      {
        id: 'r_h1_02_btn_disabled',
        label: 'Tombol "Sinkronkan Sekarang" dalam kondisi nonaktif sehingga tidak merespons klik sama sekali.',
      },
    ],
    'status-badge': [
      {
        id: 'r_h1_02_badge_no_text',
        label: 'Badge status hanya berupa titik warna kecil tanpa teks keterangan "Menunggu Sinkronisasi".',
      },
      {
        id: 'r_h1_02_badge_hidden',
        label: 'Badge status sinkronisasi ditempatkan di luar layar dan tidak tampil di header aplikasi.',
      },
      {
        id: 'r_h1_02_badge_contrast',
        label: 'Warna latar dan teks pada badge status identik sehingga tulisannya tidak terbaca.',
      },
    ],
    'storage-info-bar': [
      {
        id: 'r_h1_02_stor_nobar',
        label: 'Bilah penyimpanan hanya menampilkan angka tanpa progress bar visual kapasitas terpakai.',
      },
      {
        id: 'r_h1_02_stor_nototal',
        label: 'Kapasitas total penyimpanan (100 GB) disembunyikan dari panel informasi penyimpanan.',
      },
      {
        id: 'r_h1_02_stor_jargon',
        label: 'Ukuran penyimpanan ditampilkan dalam satuan byte mentah yang sulit dipahami pengguna.',
      },
    ],
    'file-list-panel': [
      {
        id: 'r_h1_02_file_nosize',
        label: 'Daftar antrian sinkronisasi tidak menampilkan ukuran berkas (MB) untuk tiap file.',
      },
      {
        id: 'r_h1_02_file_nostatus',
        label: 'Setiap baris berkas tidak memiliki lencana status ("Menunggu" / "Selesai").',
      },
      {
        id: 'r_h1_02_file_nocount',
        label: 'Header panel antrian tidak menyebutkan jumlah total berkas yang akan disinkronkan.',
      },
    ],
  },

  // ── H2_01: TeamCal (MwCalendar.vue) ────────────────────────────
  H2_01: {
    'month-nav-arrows': [
      {
        id: 'r_h2_01_nav_nolabel',
        label: 'Tombol navigasi bulan tidak memiliki label teks maupun ikon panah arah.',
      },
      {
        id: 'r_h2_01_nav_disabled',
        label: 'Kedua tombol panah navigasi bulan terkunci sehingga bulan kalender tidak dapat diganti.',
      },
      {
        id: 'r_h2_reversed_arrows',
        label: 'Tombol navigasi kalender terbalik: tombol "‹ Sebelumnya" justru memajukan bulan, sedangkan "Berikutnya ›" malah memundurkan bulan.',
      },
    ],
    'team-members-pill': [
      {
        id: 'r_h2_01_team_empty',
        label: 'Indikator anggota tim di pojok kanan atas tidak menampilkan jumlah anggota maupun ikon.',
      },
      {
        id: 'r_h2_01_team_code',
        label: 'Jumlah anggota tim ditulis dengan kode biner atau ID database internal yang asing.',
      },
      {
        id: 'r_h2_01_team_mismatch',
        label: 'Label indikator tim menggunakan istilah bahasa asing teknis alih-alih kata "Anggota".',
      },
    ],
    'calendar-grid': [
      {
        id: 'r_h2_01_grid_eng',
        label: 'Header nama hari pada grid kalender memakai singkatan bahasa Inggris di antara teks Indonesia.',
      },
      {
        id: 'r_h2_01_grid_nodot',
        label: 'Tanggal yang memiliki agenda rapat tidak diberi penanda titik indikator sama sekali.',
      },
      {
        id: 'r_h2_01_grid_unclickable',
        label: 'Sel tanggal pada grid kalender tidak dapat diklik untuk melihat rincian acara.',
      },
    ],
    'event-schedule-list': [
      {
        id: 'r_h2_01_ev_unix',
        label: 'Waktu acara pada daftar jadwal ditampilkan dalam format angka epoch Unix yang sulit dibaca.',
      },
      {
        id: 'r_h2_01_ev_nodate',
        label: 'Daftar jadwal bulan ini tidak mencantumkan tanggal maupun rentang jam (WIB) acara.',
      },
      {
        id: 'r_h2_01_ev_jargon',
        label: 'Judul acara pada daftar menggunakan kode angka acara tanpa nama kegiatan yang jelas.',
      },
    ],
  },

  // ── H2_02: KirimCepat Express (MwOrderTracker.vue) ─────────────
  H2_02: {
    'order-status-jargon-panel': [
      {
        id: 'r_h2_02_st_locked',
        label: 'Tombol "Segarkan Status" pada panel pengiriman dikunci sehingga tidak dapat diklik.',
      },
      {
        id: 'r_h2_order_system_jargon',
        label: 'Panel status pengiriman menampilkan kode internal sistem & epoch Unix (STATE_ENUM, TX_DISPATCH_HUB_03, BOOL_IN_TRANSIT, ETA_UNIX_EPOCH) yang tidak dipahami pembeli awam.',
      },
      {
        id: 'r_h2_02_st_empty',
        label: 'Panel status pengiriman tampil kosong tanpa menampilkan informasi apa pun mengenai paket.',
      },
    ],
    'order-items-card': [
      {
        id: 'r_h2_02_itm_noname',
        label: 'Kartu daftar barang tidak mencantumkan nama produk maupun harga pembelian.',
      },
      {
        id: 'r_h2_02_itm_jargon',
        label: 'Nama produk pada kartu pesanan diganti kode SKU biner yang tidak terbaca.',
      },
      {
        id: 'r_h2_02_itm_noqty',
        label: 'Kartu barang pesanan menyembunyikan nomor pesanan (PKG-2041) dari pembeli.',
      },
    ],
    'shipping-address-card': [
      {
        id: 'r_h2_02_addr_coords',
        label: 'Alamat pengiriman hanya menampilkan koordinat GPS mentah alih-alih nama jalan dan kota.',
      },
      {
        id: 'r_h2_02_addr_hidden',
        label: 'Kartu alamat tujuan tidak menampilkan rincian alamat lengkap maupun kode pos.',
      },
      {
        id: 'r_h2_02_addr_nolabel',
        label: 'Kartu alamat pengiriman tidak memiliki judul keterangan "Alamat Pengiriman".',
      },
    ],
    'courier-contact-btn': [
      {
        id: 'r_h2_02_cur_disabled',
        label: 'Tombol "Hubungi Kurir" terkunci dan tidak memberi respons ketika diklik.',
      },
      {
        id: 'r_h2_02_cur_jargon',
        label: 'Label tombol menggunakan perintah teknis "INIT_VOIP_SOCKET" alih-alih "Hubungi Kurir".',
      },
      {
        id: 'r_h2_02_cur_nolabel',
        label: 'Tombol bantuan kurir hanya berupa ikon telepon kecil tanpa teks penjelasan.',
      },
    ],
  },

  // ── H3_01: NoteFlow Editor (UcTextEditor.vue) ──────────────────
  H3_01: {
    'modal-locked-footer': [
      {
        id: 'r_h3_01_foot_empty',
        label: 'Footer modal kosong tanpa tombol aksi utama sama sekali.',
      },
      {
        id: 'r_h3_01_foot_swapped',
        label: 'Footer modal berisi tombol "Batal" yang justru langsung menimpa dokumen.',
      },
      {
        id: 'r_h3_no_cancel_modal',
        label: 'Footer modal hanya berisi tombol "Lanjut & Buat Dokumen" tanpa tombol Batal, Tutup, atau ikon × sehingga pengguna tidak bisa keluar dari modal.',
      },
    ],
    'editor-toolbar': [
      {
        id: 'r_h3_01_tb_dark',
        label: 'Bilah alat editor menggunakan latar belakang hitam pekat yang menutupi tombol format.',
      },
      {
        id: 'r_h3_01_tb_disabled',
        label: 'Ikon Bold, Italic, dan List pada toolbar tidak merespons ketika diklik di mode interaksi.',
      },
      {
        id: 'r_h3_01_tb_missing',
        label: 'Bilah alat editor tidak menampilkan nama aplikasi NoteFlow maupun tombol aksi dokumen.',
      },
    ],
    'toolbar-new-doc-btn': [
      {
        id: 'r_h3_01_newdoc_broken',
        label: 'Tombol "Buat Dokumen Baru" tidak membuka dialog apa pun saat diklik.',
      },
      {
        id: 'r_h3_01_newdoc_nolabel',
        label: 'Tombol "Buat Dokumen Baru" hanya berupa ikon "+" tanpa teks penjelasan.',
      },
      {
        id: 'r_h3_01_newdoc_wrongcolor',
        label: 'Tombol "Buat Dokumen Baru" menyamar menjadi teks paragraf tanpa batas tombol.',
      },
    ],
    'editor-content-area': [
      {
        id: 'r_h3_01_cont_empty',
        label: 'Area konten dokumen tidak menampilkan isi draf yang sedang dibuka.',
      },
      {
        id: 'r_h3_01_cont_dark',
        label: 'Teks draf menggunakan warna latar yang identik dengan warna tulisan sehingga tidak terbaca.',
      },
      {
        id: 'r_h3_01_cont_noauto',
        label: 'Indikator status penyimpanan otomatis draf dihilangkan dari area bawah editor.',
      },
    ],
    'modal-header-bar': [
      {
        id: 'r_h3_01_mhdr_notitle',
        label: 'Header modal tampil kosong tanpa judul keterangan proses "Buat Dokumen Baru".',
      },
      {
        id: 'r_h3_01_mhdr_contrast',
        label: 'Judul pada header modal ditulis dengan teks putih di atas latar putih.',
      },
      {
        id: 'r_h3_01_mhdr_overflow',
        label: 'Header modal terlalu tinggi hingga menutupi kotak input judul dokumen di bawahnya.',
      },
    ],
    'modal-title-input': [
      {
        id: 'r_h3_01_minp_nolabel',
        label: 'Kolom input judul dokumen tidak memiliki label "Judul Dokumen" maupun placeholder.',
      },
      {
        id: 'r_h3_01_minp_readonly',
        label: 'Kolom input judul dokumen terkunci pada mode baca-saja sehingga tidak bisa diketik.',
      },
      {
        id: 'r_h3_01_minp_hidden',
        label: 'Kotak input judul dokumen disembunyikan di balik kotak peringatan.',
      },
    ],
    'modal-warning-box': [
      {
        id: 'r_h3_01_mwarn_none',
        label: 'Modal tidak memberi tahu pengguna bahwa dokumen baru akan menimpa draf yang sedang terbuka.',
      },
      {
        id: 'r_h3_01_mwarn_noicon',
        label: 'Kotak peringatan tidak menggunakan ikon maupun warna peringatan kuning.',
      },
      {
        id: 'r_h3_01_mwarn_jargon',
        label: 'Pesan peringatan memakai kode galat sistem alih-alih penjelasan risiko penimpaan draf.',
      },
    ],
  },

  // ── H3_02: FrameVault Gallery (UcPhotoGallery.vue) ─────────────
  H3_02: {
    'delete-album-btn': [
      {
        id: 'r_h3_no_undo_delete',
        label: 'Tombol "Hapus Album Permanen" langsung menghapus 48 foto selamanya tanpa konfirmasi, opsi Undo, atau Recycle Bin.',
      },
      {
        id: 'r_h3_02_del_invisible',
        label: 'Tombol hapus album disamarkan dengan warna putih identik seperti tombol "Unduh Semua".',
      },
      {
        id: 'r_h3_02_del_broken',
        label: 'Tombol "Hapus Album Permanen" tidak menjalankan aksi apa pun ketika diklik.',
      },
    ],
    'album-info-pill': [
      {
        id: 'r_h3_02_info_nocount',
        label: 'Info album di pojok kanan atas menyembunyikan jumlah foto (48 foto) di dalam album.',
      },
      {
        id: 'r_h3_02_info_noname',
        label: 'Nama album ("Liburan Bali 2026") tidak ditampilkan pada badge info album.',
      },
      {
        id: 'r_h3_02_info_wrongicon',
        label: 'Badge info album menampilkan ikon error yang menandakan album tidak dapat dibuka.',
      },
    ],
    'photo-grid': [
      {
        id: 'r_h3_02_grid_nolike',
        label: 'Pengguna tidak dapat menyukai atau membatalkan suka pada foto di dalam grid.',
      },
      {
        id: 'r_h3_02_grid_del',
        label: 'Mengklik tombol hati pada foto langsung menghapus foto tersebut secara permanen.',
      },
      {
        id: 'r_h3_02_grid_empty',
        label: 'Grid foto album gagal menampilkan pratinjau kotak foto dan keterangan foto lainnya.',
      },
    ],
    'download-all-btn': [
      {
        id: 'r_h3_02_dl_red',
        label: 'Tombol "Unduh Semua" menggunakan warna merah destruktif yang sama persis dengan tombol hapus.',
      },
      {
        id: 'r_h3_02_dl_disabled',
        label: 'Tombol "Unduh Semua" terkunci dan tidak memberi umpan balik saat diklik.',
      },
      {
        id: 'r_h3_02_dl_nolabel',
        label: 'Tombol unduh seluruh album hanya berupa ikon panah kecil tanpa teks "Unduh Semua".',
      },
    ],
  },

  // ── H4_01: InsightBoard (CsDashboard.vue) ──────────────────────
  H4_01: {
    'inconsistent-action-labels': [
      {
        id: 'r_h4_01_act_color',
        label: 'Tombol "Save Filter" berwarna merah terang sementara tombol "Record Preferences" berwarna hijau tua.',
      },
      {
        id: 'r_h4_different_labels',
        label: 'Tombol untuk aksi yang sama diberi label berbeda: "Save Filter" di panel kiri vs "Record Preferences" di panel kanan, membingungkan pengguna tentang perbedaan fungsinya.',
      },
      {
        id: 'r_h4_01_act_disabled',
        label: 'Kedua tombol simpan pada panel kiri dan kanan tidak merespons klik sama sekali.',
      },
    ],
    'consistent-add-icons': [
      {
        id: 'r_h4_01_add_diff',
        label: 'Ikon tambah widget pada panel kiri memakai tanda tambah (+) sedangkan panel kanan memakai ikon tempat sampah.',
      },
      {
        id: 'r_h4_01_add_broken',
        label: 'Tombol ikon tambah widget (+) pada kedua panel tidak dapat ditekan di mode interaksi.',
      },
      {
        id: 'r_h4_01_add_hidden',
        label: 'Header panel menyembunyikan tombol tambah widget dari tampilan panel kanan.',
      },
    ],
    'refresh-btn': [
      {
        id: 'r_h4_01_ref_nolabel',
        label: 'Tombol "Refresh" di kanan atas tidak memiliki label teks maupun ikon penyegaran.',
      },
      {
        id: 'r_h4_01_ref_red',
        label: 'Tombol "Refresh" menggunakan gaya merah bahaya seolah-olah akan menghapus data dashboard.',
      },
      {
        id: 'r_h4_01_ref_locked',
        label: 'Tombol "Refresh" tidak merespons ketika diklik oleh pengguna.',
      },
    ],
    'metric-cards': [
      {
        id: 'r_h4_01_met_flipped',
        label: 'Kartu metrik menampilkan tren negatif dengan warna hijau cerah dan tren positif dengan warna merah.',
      },
      {
        id: 'r_h4_01_met_notrend',
        label: 'Ketiga kartu metrik KPI tidak menyertakan angka persentase perubahan tren.',
      },
      {
        id: 'r_h4_01_met_mismatch',
        label: 'Setiap kartu metrik menggunakan ukuran huruf dan susunan tata letak yang berbeda-beda.',
      },
    ],
  },

  // ── H4_02: NovaPulse (CsAppSettings.vue) ───────────────────────
  H4_02: {
    'inconsistent-btn-pair': [
      {
        id: 'r_h4_02_pair_same',
        label: 'Kedua tombol aksi bawah sama-sama diberi label "Simpan" sehingga pengguna bingung mana yang benar.',
      },
      {
        id: 'r_h4_02_pair_hidden',
        label: 'Tombol "Simpan" dihilangkan sepenuhnya dari bagian bawah halaman pengaturan.',
      },
      {
        id: 'r_h4_btn_placement',
        label: 'Tombol destruktif "Nonaktifkan Akun" ditempatkan di kiri dengan gaya paling mencolok (merah solid), sementara tombol "Simpan" sebagai aksi utama justru di kanan dengan gaya redup (abu-abu).',
      },
    ],
    'profile-card': [
      {
        id: 'r_h4_02_prof_noname',
        label: 'Kartu profil tidak menampilkan nama maupun alamat email pemilik akun.',
      },
      {
        id: 'r_h4_02_prof_noicon',
        label: 'Avatar inisial/ikon pengguna pada kartu profil hilang dan menyisakan kotak kosong.',
      },
      {
        id: 'r_h4_02_prof_jargon',
        label: 'Alamat email pengguna diganti kode ID internal yang tidak dapat dikenali.',
      },
    ],
    'settings-toggles': [
      {
        id: 'r_h4_02_tog_diff',
        label: 'Setiap baris pengaturan memakai komponen berbeda (satu checkbox, satu teks biasa) padahal fungsinya sama.',
      },
      {
        id: 'r_h4_02_tog_locked',
        label: 'Sakelar Notifikasi Push dan Mode Gelap tidak dapat digeser atau diubah statusnya.',
      },
      {
        id: 'r_h4_02_tog_nolabel',
        label: 'Daftar pengaturan sakelar tidak menyertakan deskripsi fungsi di bawah judulnya.',
      },
    ],
    'security-row': [
      {
        id: 'r_h4_02_sec_red',
        label: 'Status Verifikasi Dua Langkah bertuliskan "Aktif" namun diberi warna merah peringatan.',
      },
      {
        id: 'r_h4_02_sec_nostatus',
        label: 'Baris Verifikasi Dua Langkah tidak mencantumkan lencana status aktif maupun metode autentikatornya.',
      },
      {
        id: 'r_h4_02_sec_hidden',
        label: 'Informasi keamanan akun disembunyikan dan tidak terlihat di halaman pengaturan.',
      },
    ],
  },

  // ── H5_01: BelanjaKilat (EpCartCheckout.vue) ───────────────────
  H5_01: {
    'delete-item-btn': [
      {
        id: 'r_h5_01_del_disabled',
        label: 'Tombol "Hapus Item" terkunci dan tidak merespons saat diklik sehingga produk tidak bisa dihapus.',
      },
      {
        id: 'r_h5_no_confirm',
        label: 'Tombol "Hapus Item" langsung menghapus produk secara permanen tanpa modal konfirmasi atau opsi batal (Undo).',
      },
      {
        id: 'r_h5_01_del_nolabel',
        label: 'Tombol hapus tidak memiliki label teks maupun ikon tempat sampah yang menjelaskan fungsinya.',
      },
    ],
    'free-shipping-badge': [
      {
        id: 'r_h5_01_ship_contrast',
        label: 'Teks pada lencana Gratis Ongkir berwarna putih di atas latar putih sehingga tidak terbaca.',
      },
      {
        id: 'r_h5_01_ship_broken',
        label: 'Lencana informasi gratis ongkir seharusnya bertindak sebagai tombol hapus seluruh keranjang.',
      },
      {
        id: 'r_h5_01_ship_nolimit',
        label: 'Lencana gratis ongkir tidak mencantumkan batas maksimal potongan ongkos kirim.',
      },
    ],
    'qty-stepper-1': [
      {
        id: 'r_h5_01_qty1_locked',
        label: 'Tombol pengatur jumlah (- / +) pada Headphone Wireless ANC terkunci pada angka 1 dan tidak dapat diubah.',
      },
      {
        id: 'r_h5_01_qty1_zero',
        label: 'Mengklik tombol plus (+) justru mengurangi jumlah Headphone menjadi 0.',
      },
      {
        id: 'r_h5_01_qty1_nolabel',
        label: 'Pengatur jumlah tidak menampilkan angka kuantitas produk yang sedang dipilih.',
      },
    ],
    'qty-stepper-2': [
      {
        id: 'r_h5_01_qty2_locked',
        label: 'Tombol pengatur jumlah (- / +) pada Mouse Nirkabel Ergonomis terkunci pada angka 1 dan tidak dapat diubah.',
      },
      {
        id: 'r_h5_01_qty2_zero',
        label: 'Mengklik tombol plus (+) justru mengurangi jumlah Mouse menjadi 0.',
      },
      {
        id: 'r_h5_01_qty2_nolabel',
        label: 'Pengatur jumlah tidak menampilkan angka kuantitas produk yang sedang dipilih.',
      },
    ],
    'promo-voucher-box': [
      {
        id: 'r_h5_01_prom_noinput',
        label: 'Kotak kode promo tidak menyediakan kolom ketik maupun tombol "Pakai".',
      },
      {
        id: 'r_h5_01_prom_noclear',
        label: 'Menekan tombol "Pakai" pada kode promo langsung menyelesaikan pembayaran tanpa konfirmasi.',
      },
      {
        id: 'r_h5_01_prom_nohint',
        label: 'Kolom input kode promo tidak menampilkan placeholder contoh kode.',
      },
    ],
    'cart-total-box': [
      {
        id: 'r_h5_01_tot_nototal',
        label: 'Panel ringkasan tidak menghitung ulang total tagihan ketika jumlah barang diubah.',
      },
      {
        id: 'r_h5_01_tot_contrast',
        label: 'Angka total tagihan ditampilkan dengan warna pudar yang menyatu dengan latar kartu.',
      },
      {
        id: 'r_h5_01_tot_nocount',
        label: 'Ringkasan subtotal tidak menunjukkan jumlah total barang yang berada di keranjang.',
      },
    ],
    'checkout-submit-btn': [
      {
        id: 'r_h5_01_chk_wipe',
        label: 'Tombol "Lanjut ke Pembayaran" langsung mengosongkan seluruh keranjang belanja saat ditekan.',
      },
      {
        id: 'r_h5_01_chk_nolabel',
        label: 'Tombol pembayaran tidak memiliki teks ajakan bertindak (call-to-action) yang jelas.',
      },
      {
        id: 'r_h5_01_chk_disabled',
        label: 'Tombol "Lanjut ke Pembayaran" nonaktif meskipun terdapat produk di keranjang.',
      },
    ],
  },

  // ── H5_02: SkyPass Travel (EpFlightBooking.vue) ────────────────
  H5_02: {
    'date-picker-group': [
      {
        id: 'r_h5_02_date_locked',
        label: 'Kolom tanggal berangkat dan pulang dikunci pada mode baca-saja sehingga tidak bisa diubah.',
      },
      {
        id: 'r_h5_02_date_nolabel',
        label: 'Kedua kolom input tanggal tidak memiliki label penanda mana tanggal berangkat dan mana tanggal pulang.',
      },
      {
        id: 'r_h5_invalid_date',
        label: 'Pemilih tanggal tidak menonaktifkan tanggal pulang yang lebih awal dari tanggal berangkat sehingga jadwal invalid tetap terkirim.',
      },
    ],
    'route-swap-bar': [
      {
        id: 'r_h5_02_swap_broken',
        label: 'Tombol tukar rute kota asal dan tujuan tidak dapat diklik atau diubah oleh pengguna.',
      },
      {
        id: 'r_h5_02_swap_nocode',
        label: 'Pemilih rute tidak menampilkan nama kota maupun kode bandara (CGK / DPS).',
      },
      {
        id: 'r_h5_02_swap_nolabel',
        label: 'Tidak ada penanda "Dari" dan "Ke" untuk membedakan kota keberangkatan dan tujuan.',
      },
    ],
    'passenger-counter': [
      {
        id: 'r_h5_02_pax_locked',
        label: 'Jumlah penumpang dewasa dikunci tetap pada 1 orang tanpa tombol tambah (-) atau (+).',
      },
      {
        id: 'r_h5_02_pax_zero',
        label: 'Tombol kurang (-) memungkinkan jumlah penumpang diatur menjadi 0 atau angka negatif.',
      },
      {
        id: 'r_h5_02_pax_nolabel',
        label: 'Penghitung penumpang tidak menyebutkan jenis penumpang maupun jumlah aktif.',
      },
    ],
    'baggage-addon-toggle': [
      {
        id: 'r_h5_02_bag_locked',
        label: 'Kotak centang tambahan bagasi 20 kg terkunci sehingga tidak dapat dicentang pengguna.',
      },
      {
        id: 'r_h5_02_bag_auto',
        label: 'Opsi tambahan bagasi otomatis mencentang diri secara tersembunyi tanpa persetujuan pengguna.',
      },
      {
        id: 'r_h5_02_bag_noweight',
        label: 'Label opsi bagasi tidak menyebutkan kapasitas berat (20 kg) yang ditambahkan.',
      },
    ],
    'search-flight-cta': [
      {
        id: 'r_h5_02_cta_silent',
        label: 'Tombol "Cari Tiket Pesawat" tidak menampilkan pesan apa pun ketika jadwal invalid dicari.',
      },
      {
        id: 'r_h5_02_cta_disabled',
        label: 'Tombol "Cari Tiket Pesawat" tidak dapat ditekan sama sekali saat rute valid dipilih.',
      },
      {
        id: 'r_h5_02_cta_hidden',
        label: 'Tombol pencarian tiket disamarkan tanpa warna kontras maupun ikon pencarian.',
      },
    ],
  },

  // ── H5_03: VeloCloud Console (EpCloudDeploy.vue) ───────────────
  H5_03: {
    'danger-wipe-btn': [
      {
        id: 'r_h5_one_click_wipe',
        label: 'Aksi destruktif penghapusan database produksi langsung berjalan dalam 1 klik tanpa dialog konfirmasi ketik ulang nama cluster.',
      },
      {
        id: 'r_h5_03_wipe_disabled',
        label: 'Tombol "Wipe Database" dalam kondisi terkunci sehingga tidak merespons klik sama sekali.',
      },
      {
        id: 'r_h5_03_wipe_green',
        label: 'Tombol penghapusan database menggunakan warna hijau aman seolah aksi positif rutin.',
      },
    ],
    'env-selector-tabs': [
      {
        id: 'r_h5_03_env_locked',
        label: 'Tab pemilih environment antara Production dan Staging tidak dapat diklik berpindah.',
      },
      {
        id: 'r_h5_03_env_noactive',
        label: 'Tab Production dan Staging tidak memiliki warna pembeda untuk menunjukkan mana yang aktif.',
      },
      {
        id: 'r_h5_03_env_wipe',
        label: 'Mengklik tab Staging langsung menghapus isi database Production secara permanen.',
      },
    ],
    'metrics-log-panel': [
      {
        id: 'r_h5_03_met_hidden',
        label: 'Panel metrik server menyembunyikan informasi total baris data dan status layanan cluster.',
      },
      {
        id: 'r_h5_03_met_nosnap',
        label: 'Panel metrik tidak menampilkan informasi waktu snapshot terakhir database.',
      },
      {
        id: 'r_h5_03_met_contrast',
        label: 'Angka jumlah baris data berwarna gelap pekat sehingga tidak terbaca di tema gelap konsol.',
      },
    ],
    'auto-backup-switch': [
      {
        id: 'r_h5_03_bak_locked',
        label: 'Centang "Auto-Snapshot Harian" terkunci sehingga pengguna tidak bisa mengaktifkan atau mematikannya.',
      },
      {
        id: 'r_h5_03_bak_nolabel',
        label: 'Kotak centang backup tidak memiliki teks penjelasan jadwal backup harian.',
      },
      {
        id: 'r_h5_03_bak_wipe',
        label: 'Menonaktifkan Auto-Snapshot Harian langsung menghapus seluruh data tabel di server.',
      },
    ],
    'restart-service-btn': [
      {
        id: 'r_h5_03_rst_wipe',
        label: 'Menekan tombol "Restart Service" secara diam-diam langsung mengosongkan 128.450 baris database.',
      },
      {
        id: 'r_h5_03_rst_red',
        label: 'Tombol "Restart Service" diberi warna merah terang yang identik dengan tombol hapus permanen.',
      },
      {
        id: 'r_h5_03_rst_nolog',
        label: 'Tombol "Restart Service" tidak memperbarui log konsol maupun memberi konfirmasi status layanan.',
      },
    ],
  },

  // ── H5_04: SakuBank Web (EpBankTransfer.vue) ───────────────────
  H5_04: {
    'instant-transfer-btn': [
      {
        id: 'r_h5_04_btn_locked',
        label: 'Tombol "Transfer Sekarang" terkunci permanen sehingga transaksi valid pun tidak dapat dikirim.',
      },
      {
        id: 'r_h5_no_review_limit',
        label: 'Mengirim dana secara permanen dalam 1 klik tanpa halaman tinjau konfirmasi penerima maupun pencegahan nominal melebihi saldo.',
      },
      {
        id: 'r_h5_04_btn_nolabel',
        label: 'Tombol eksekusi transfer tidak memiliki label teks maupun ikon yang jelas.',
      },
    ],
    'balance-card': [
      {
        id: 'r_h5_04_bal_hidden',
        label: 'Kartu rekening utama menampilkan nominal saldo dalam mata uang dolar AS (USD), bukan Rupiah.',
      },
      {
        id: 'r_h5_04_bal_noacc',
        label: 'Kartu saldo tidak menyebutkan jenis rekening ("Tabungan Utama") yang sedang digunakan.',
      },
      {
        id: 'r_h5_04_bal_noupdate',
        label: 'Nominal saldo pada kartu tidak berubah setelah transaksi diproses.',
      },
    ],
    'recipient-selector': [
      {
        id: 'r_h5_04_rec_nobank',
        label: 'Daftar rekening tujuan tidak menyertakan nama bank dan nomor rekening penerima.',
      },
      {
        id: 'r_h5_04_rec_locked',
        label: 'Pengguna tidak dapat mengganti pilihan rekening tujuan dari daftar yang tersedia.',
      },
      {
        id: 'r_h5_04_rec_noactive',
        label: 'Penerima yang sedang dipilih tidak memiliki penanda highlight batas atau latar pembeda.',
      },
    ],
    'amount-input-box': [
      {
        id: 'r_h5_04_amt_readonly',
        label: 'Kolom nominal transfer terkunci dan tidak memungkinkan pengguna mengubah angka nominal.',
      },
      {
        id: 'r_h5_04_amt_nocurr',
        label: 'Kolom nominal transfer tidak mencantumkan mata uang (IDR / Rp) di dalam kotak input.',
      },
      {
        id: 'r_h5_04_amt_hidden',
        label: 'Angka nominal yang diketik disamarkan menjadi tanda bintang sehingga tidak bisa dicek.',
      },
    ],
    'transfer-note-field': [
      {
        id: 'r_h5_04_note_locked',
        label: 'Kolom catatan transaksi terkunci sehingga pengguna tidak bisa menulis berita acara.',
      },
      {
        id: 'r_h5_04_note_nolabel',
        label: 'Kolom catatan transaksi tidak memiliki label maupun keterangan sifat opsional.',
      },
      {
        id: 'r_h5_04_note_trigger',
        label: 'Mengetik di kolom berita acara langsung mengirim dana tanpa menunggu tombol Transfer.',
      },
    ],
  },

  // ── H5_05: TaskFlow Pro Workspace Settings (EpWorkspaceDelete.vue) ──
  H5_05: {
    'delete-workspace-btn': [
      {
        id: 'r_h5_05_btn_disabled',
        label: 'Tombol "Hapus Workspace Permanen" terkunci dan tidak merespons saat diklik.',
      },
      {
        id: 'r_h5_05_btn_nolabel',
        label: 'Tombol penghapusan workspace hanya berupa ikon tempat sampah kecil tanpa label teks.',
      },
      {
        id: 'r_h5_no_confirm_delete',
        label: 'Tombol "Hapus Workspace Permanen" langsung menghapus seluruh workspace beserta 28 proyek dalam 1 klik tanpa dialog konfirmasi maupun verifikasi ketik ulang nama/password.',
      },
    ],
    'workspace-info-card': [
      {
        id: 'r_h5_05_ws_locked',
        label: 'Kolom nama workspace dikunci secara permanen sehingga pemilik tidak bisa mengganti nama tim.',
      },
      {
        id: 'r_h5_05_ws_nolabel',
        label: 'Bagian informasi workspace tidak memiliki judul maupun tombol simpan perubahan.',
      },
      {
        id: 'r_h5_05_ws_delete',
        label: 'Mengedit nama workspace secara otomatis langsung menghapus seluruh proyek tim.',
      },
    ],
    'member-count-card': [
      {
        id: 'r_h5_05_mem_hidden',
        label: 'Informasi jumlah anggota dan proyek aktif disembunyikan dari halaman pengaturan.',
      },
      {
        id: 'r_h5_05_mem_contrast',
        label: 'Teks jumlah anggota berwarna putih pudar di atas latar putih sehingga tidak terbaca.',
      },
      {
        id: 'r_h5_05_mem_fake',
        label: 'Kartu anggota tidak menampilkan status paket workspace yang sedang aktif.',
      },
    ],
    'export-data-btn': [
      {
        id: 'r_h5_05_exp_hidden',
        label: 'Tombol "Ekspor Arsip Proyek" disembunyikan dan tidak dapat digunakan sebelum workspace dihapus.',
      },
      {
        id: 'r_h5_05_exp_danger',
        label: 'Tombol ekspor data diberi warna merah destruktif sehingga terlihat seperti tombol hapus.',
      },
      {
        id: 'r_h5_05_exp_broken',
        label: 'Tombol "Ekspor Arsip Proyek" langsung menghapus seluruh data proyek saat ditekan.',
      },
    ],
    'transfer-owner-card': [
      {
        id: 'r_h5_05_trf_empty',
        label: 'Dropdown pengalihan kepemilikan workspace kosong tanpa daftar admin pengganti.',
      },
      {
        id: 'r_h5_05_trf_nolabel',
        label: 'Bagian transfer kepemilikan tidak memiliki keterangan fungsi apa pun.',
      },
      {
        id: 'r_h5_05_trf_auto',
        label: 'Memilih admin lain di dropdown langsung menghapus akun pemilik lama.',
      },
    ],
  },

  // ── H6_01: DocsCraft Cloud (RrIconNav.vue) ─────────────────────
  H6_01: {
    'icon-only-toolbar': [
      {
        id: 'r_h6_abstract_icons',
        label: 'Deretan ikon abstrak ditampilkan tanpa label teks maupun tooltip sehingga pengguna harus menebak fungsinya.',
      },
      {
        id: 'r_h6_01_tb_disabled',
        label: 'Keenam tombol ikon di toolbar atas terkunci dan tidak memberi umpan balik saat diklik.',
      },
      {
        id: 'r_h6_01_tb_hidden',
        label: 'Toolbar perintah dokumen disembunyikan di menu terpisah dan tidak tampil di layar.',
      },
    ],
    'doc-title-header': [
      {
        id: 'r_h6_01_tit_hidden',
        label: 'Judul dokumen ("Spec Antarmuka v2.4") dan lokasi foldernya disembunyikan dari bilah atas.',
      },
      {
        id: 'r_h6_01_tit_code',
        label: 'Judul dokumen hanya ditulis sebagai UUID acak tanpa nama dokumen yang dapat dikenali.',
      },
      {
        id: 'r_h6_01_tit_noicon',
        label: 'Header dokumen tidak memiliki ikon penanda jenis berkas maupun keterangan waktu edit.',
      },
    ],
    'doc-search-bar': [
      {
        id: 'r_h6_01_srch_nohint',
        label: 'Kolom pencarian isi dokumen tampil kosong tanpa placeholder maupun ikon kaca pembesar.',
      },
      {
        id: 'r_h6_01_srch_syntax',
        label: 'Kolom pencarian mengharuskan pengguna mengetik sintaks regex rumit untuk mencari kata.',
      },
      {
        id: 'r_h6_01_srch_locked',
        label: 'Kolom pencarian dinonaktifkan sehingga pengguna tidak dapat mengetik kata kunci.',
      },
    ],
    'doc-collab-pill': [
      {
        id: 'r_h6_01_col_nonum',
        label: 'Indikator kolaborator hanya menampilkan titik warna tanpa angka maupun kata "Online".',
      },
      {
        id: 'r_h6_01_col_hidden',
        label: 'Status jumlah kolaborator online disembunyikan dari workspace.',
      },
      {
        id: 'r_h6_01_col_contrast',
        label: 'Teks indikator "3 Online" berwarna sama dengan latar putih sehingga tidak terbaca.',
      },
    ],
    'doc-save-btn': [
      {
        id: 'r_h6_01_sav_nolabel',
        label: 'Tombol "Simpan Draf" hanya berupa ikon abstrak tanpa label teks penjelasan.',
      },
      {
        id: 'r_h6_01_sav_broken',
        label: 'Tombol "Simpan Draf" tidak memberikan pesan konfirmasi apa pun setelah ditekan.',
      },
      {
        id: 'r_h6_01_sav_grey',
        label: 'Tombol simpan draf disamarkan tanpa latar warna tombol sehingga sulit dikenali.',
      },
    ],
    'doc-preview-canvas': [
      {
        id: 'r_h6_01_can_nolog',
        label: 'Area kanvas tidak menampilkan isi subjudul dokumen sama sekali.',
      },
      {
        id: 'r_h6_01_can_nohdr',
        label: 'Area kanvas dokumen tidak memiliki judul bagian "Isi Dokumen".',
      },
      {
        id: 'r_h6_01_can_contrast',
        label: 'Teks pada area kanvas menggunakan warna putih pudar di atas latar putih.',
      },
    ],
  },

  // ── H6_02: VaultAuth Portal (RrPasswordForm.vue) ───────────────
  H6_02: {
    'password-field-group': [
      {
        id: 'r_h6_02_pwd_noeye',
        label: 'Kolom Kata Sandi tidak menyediakan tombol ikon mata untuk mengintip sandi yang diketik.',
      },
      {
        id: 'r_h6_hidden_rules',
        label: 'Daftar syarat kata sandi disembunyikan dari layar sehingga pengguna harus menebak aturan panjang, huruf besar, dan simbol saat mengisi.',
      },
      {
        id: 'r_h6_02_pwd_nolabel',
        label: 'Kolom input kata sandi menghilangkan label "Kata Sandi" maupun placeholder.',
      },
    ],
    'fullname-field-group': [
      {
        id: 'r_h6_02_name_nolabel',
        label: 'Kolom input Nama Lengkap tidak memiliki label di atas kotak isian.',
      },
      {
        id: 'r_h6_02_name_locked',
        label: 'Kolom Nama Lengkap dikunci sehingga pengguna tidak dapat mengubah isi namanya.',
      },
      {
        id: 'r_h6_02_name_rules',
        label: 'Kolom Nama Lengkap menyembunyikan teks yang diketik menggunakan titik-titik kata sandi.',
      },
    ],
    'role-select-group': [
      {
        id: 'r_h6_02_role_manual',
        label: 'Kolom Divisi / Peran memaksa pengguna mengetik nama divisi secara manual tanpa dropdown pilihan.',
      },
      {
        id: 'r_h6_02_role_empty',
        label: 'Dropdown Divisi / Peran hanya memiliki satu pilihan tetap tanpa opsi peran lain.',
      },
      {
        id: 'r_h6_02_role_nolabel',
        label: 'Dropdown pilihan peran tidak memiliki label judul "Divisi / Peran".',
      },
    ],
    'terms-checkbox-row': [
      {
        id: 'r_h6_02_term_notext',
        label: 'Kotak centang persetujuan tidak disertai teks penjelasan Ketentuan Layanan.',
      },
      {
        id: 'r_h6_02_term_locked',
        label: 'Kotak centang ketentuan tidak dapat dicentang maupun dibatalkan centangnya.',
      },
      {
        id: 'r_h6_02_term_hidden',
        label: 'Baris persetujuan ketentuan layanan disembunyikan di luar area formulir.',
      },
    ],
    'register-submit-btn': [
      {
        id: 'r_h6_02_reg_silent',
        label: 'Tombol "Buat Akun Sekarang" gagal tanpa menampilkan pesan alasan penolakan sama sekali.',
      },
      {
        id: 'r_h6_02_reg_nolabel',
        label: 'Tombol submit formulir tidak memiliki teks label ajakan bertindak.',
      },
      {
        id: 'r_h6_02_reg_disabled',
        label: 'Tombol "Buat Akun Sekarang" nonaktif secara permanen meskipun semua kolom telah terisi.',
      },
    ],
  },

  // ── H6_03: PulseMetrics BI (RrAnalyticsFilter.vue) ─────────────
  H6_03: {
    'command-filter-input': [
      {
        id: 'r_h6_03_flt_disabled',
        label: 'Kolom filter pencarian tabel terkunci dan tidak dapat diketik oleh pengguna.',
      },
      {
        id: 'r_h6_03_flt_nobtn',
        label: 'Area filter pencarian tidak memiliki tombol "Terapkan Filter" maupun ikon pencarian.',
      },
      {
        id: 'r_h6_syntax_recall',
        label: 'Filter memaksa pengguna menghafal kode sintaks kueri teks tanpa menyediakan chip kategori, dropdown, atau saran otomatis.',
      },
    ],
    'date-range-pills': [
      {
        id: 'r_h6_03_rng_manual',
        label: 'Pilihan rentang waktu (7D, 30D, 90D) mengharuskan pengguna mengetik angka hari secara manual.',
      },
      {
        id: 'r_h6_03_rng_noactive',
        label: 'Pilihan rentang waktu yang sedang aktif tidak memiliki warna pembeda.',
      },
      {
        id: 'r_h6_03_rng_locked',
        label: 'Tombol 7D, 30D, dan 90D tidak dapat diklik untuk mengubah rentang ringkasan.',
      },
    ],
    'export-csv-btn': [
      {
        id: 'r_h6_03_exp_nolabel',
        label: 'Tombol ekspor laporan hanya berupa ikon panah tanpa label "Ekspor CSV".',
      },
      {
        id: 'r_h6_03_exp_broken',
        label: 'Tombol "Ekspor CSV" tidak memberikan pesan umpan balik saat diklik.',
      },
      {
        id: 'r_h6_03_exp_syntax',
        label: 'Menekan tombol Ekspor meminta pengguna menghafal perintah terminal untuk mengunduh berkas.',
      },
    ],
    'kpi-summary-cards': [
      {
        id: 'r_h6_03_kpi_nolabel',
        label: 'Kartu ringkasan KPI hanya menampilkan angka tanpa keterangan Volume, Total Faktur, atau Tingkat Pelunasan.',
      },
      {
        id: 'r_h6_03_kpi_noupdate',
        label: 'Label rentang waktu pada kartu Volume tidak mengikuti pilihan rentang 7D / 30D / 90D.',
      },
      {
        id: 'r_h6_03_kpi_contrast',
        label: 'Angka metrik utama pada kartu KPI disamarkan dengan teks transparan.',
      },
    ],
    'data-table-preview': [
      {
        id: 'r_h6_03_tbl_nocols',
        label: 'Tabel transaksi menghilangkan kolom Status (Lunas/Tertunda) dan Wilayah.',
      },
      {
        id: 'r_h6_03_tbl_nohdr',
        label: 'Tabel daftar transaksi tidak memiliki baris header nama kolom sama sekali.',
      },
      {
        id: 'r_h6_03_tbl_nobadge',
        label: 'Kolom status hanya memakai kode angka 0 dan 1 tanpa teks "Lunas" atau "Tertunda".',
      },
    ],
  },

  // ── H6_04: PixelCanvas Studio (RrPhotoStudio.vue) ──────────────
  H6_04: {
    'cryptic-sliders-panel': [
      {
        id: 'r_h6_cryptic_codes',
        label: 'Preset dan slider hanya memakai kode abstrak (P-01..P-04, LUM, CHR) tanpa nama efek yang jelas atau pratinjau visual.',
      },
      {
        id: 'r_h6_04_pnl_locked',
        label: 'Slider penyesuaian LUM dan CHR serta tombol preset P-01..P-04 terkunci dan tidak mengubah kanvas.',
      },
      {
        id: 'r_h6_04_pnl_noval',
        label: 'Slider penyesuaian tidak menampilkan nilai numerik di samping batang gesernya.',
      },
    ],
    'zoom-controls-bar': [
      {
        id: 'r_h6_04_zm_absent',
        label: 'Kontrol zoom kanvas tidak tersedia sehingga pengguna tidak dapat memilih tingkat perbesaran (50%, 100%, Fit).',
      },
      {
        id: 'r_h6_04_zm_code',
        label: 'Opsi zoom hanya menggunakan kode abstrak seperti "Z-A", "Z-B", "Z-C" tanpa persentase.',
      },
      {
        id: 'r_h6_04_zm_locked',
        label: 'Tombol pilihan tingkat zoom terkunci dan tidak dapat diklik.',
      },
    ],
    'download-artwork-btn': [
      {
        id: 'r_h6_04_dl_nolabel',
        label: 'Tombol "Unduh Desain" hanya menampilkan ikon tanpa teks keterangan aksi.',
      },
      {
        id: 'r_h6_04_dl_broken',
        label: 'Mengklik "Unduh Desain" tidak memberikan respons umpan balik pada status kanvas.',
      },
      {
        id: 'r_h6_04_dl_hidden',
        label: 'Tombol unduh hasil desain disembunyikan dari bilah atas studio.',
      },
    ],
    'canvas-preview-stage': [
      {
        id: 'r_h6_04_cnv_noinfo',
        label: 'Area kanvas pratinjau foto tidak menunjukkan rasio maupun tingkat zoom aktif.',
      },
      {
        id: 'r_h6_04_cnv_static',
        label: 'Pratinjau gambar pada kanvas tidak berubah saat rasio atau preset efek diganti.',
      },
      {
        id: 'r_h6_04_cnv_empty',
        label: 'Panggung kanvas tidak menampilkan objek desain apa pun untuk disunting.',
      },
    ],
    'aspect-ratio-switcher': [
      {
        id: 'r_h6_04_rat_binary',
        label: 'Pemilih rasio aspek hanya memakai kode angka abstrak tanpa penjelasan "Persegi" atau "Layar Lebar".',
      },
      {
        id: 'r_h6_04_rat_single',
        label: 'Pemilih rasio kanvas hanya memiliki satu ukuran tetap tanpa opsi beralih antara 1:1 dan 16:9.',
      },
      {
        id: 'r_h6_04_rat_nolabel',
        label: 'Bagian pemilih rasio tidak memiliki label judul "Rasio Kanvas".',
      },
    ],
  },

  // ── H6_05: CareService Hub (RrWizardCheckout.vue) ──────────────
  H6_05: {
    'memory-dependent-step2': [
      {
        id: 'r_h6_05_s2_locked',
        label: 'Kolom Nomor Seri pada Langkah 2 dinonaktifkan sehingga pengguna tidak dapat mengetik kode.',
      },
      {
        id: 'r_h6_cross_step_recall',
        label: 'Informasi Nomor Seri dari Langkah 1 dihilangkan dan pengguna dipaksa mengetik ulang kode tersebut dari ingatan di Langkah 2.',
      },
      {
        id: 'r_h6_05_s2_summary',
        label: 'Pada Langkah 2, panel ringkasan perangkat dan Nomor Seri dari Langkah 1 ditampilkan lengkap di atas kolom input.',
      },
    ],
    'stepper-progress-header': [
      {
        id: 'r_h6_05_stp_missing',
        label: 'Penunjuk tahapan langkah tidak menampilkan langkah aktif (Langkah 1 / Langkah 2).',
      },
      {
        id: 'r_h6_05_stp_nonum',
        label: 'Label tahapan pada header hanya memakai angka tanpa keterangan nama langkah.',
      },
      {
        id: 'r_h6_05_stp_contrast',
        label: 'Indikator langkah aktif dan langkah nonaktif memiliki warna serta ketebalan yang sama persis.',
      },
    ],
    'issue-category-select': [
      {
        id: 'r_h6_05_cat_manual',
        label: 'Kategori keluhan pada Langkah 2 tidak memiliki dropdown pilihan sehingga pengguna harus mengetik kode kerusakan.',
      },
      {
        id: 'r_h6_05_cat_locked',
        label: 'Dropdown kategori keluhan terkunci pada satu pilihan dan tidak dapat diganti.',
      },
      {
        id: 'r_h6_05_cat_nolabel',
        label: 'Pilihan kategori kerusakan tidak memiliki label judul "Kategori Keluhan".',
      },
    ],
    'back-step-btn': [
      {
        id: 'r_h6_05_bck_missing',
        label: 'Tombol "Kembali ke Langkah 1" tidak berfungsi sehingga pengguna terjebak di Langkah 2.',
      },
      {
        id: 'r_h6_05_bck_nolabel',
        label: 'Tombol kembali hanya berupa ikon panah kecil tanpa teks tujuan langkah.',
      },
      {
        id: 'r_h6_05_bck_wipe',
        label: 'Menekan "Kembali ke Langkah 1" langsung mengirim pengajuan garansi secara otomatis.',
      },
    ],
    'submit-claim-btn': [
      {
        id: 'r_h6_05_sub_silent',
        label: 'Tombol "Kirim Pengajuan Garansi" tidak memberi pesan apa pun saat verifikasi nomor seri gagal.',
      },
      {
        id: 'r_h6_05_sub_nolabel',
        label: 'Tombol kirim pengajuan klaim tidak memiliki label teks yang menjelaskan aksinya.',
      },
      {
        id: 'r_h6_05_sub_disabled',
        label: 'Tombol "Kirim Pengajuan Garansi" dalam kondisi nonaktif terus-menerus.',
      },
    ],
  },

  // ── H7_01: SantapKilat Checkout (FeDeliveryCheckout.vue) ────────
  H7_01: {
    'no-saved-address-form': [
      {
        id: 'r_h7_01_addr_nolabel',
        label: 'Setiap kolom pada formulir alamat pengiriman tidak memiliki label judul maupun placeholder petunjuk.',
      },
      {
        id: 'r_h7_no_saved_address',
        label: 'Formulir alamat tidak menyediakan pilihan "Alamat Tersimpan" (Kost/Rumah/Kampus) maupun tombol "Gunakan Alamat Terakhir", memaksa pengguna berulang mengetik ulang alamat lengkap secara manual setiap kali memesan.',
      },
      {
        id: 'r_h7_01_addr_locked',
        label: 'Kolom alamat lengkap dikunci secara permanen sehingga pengguna tidak dapat mengetik alamat pengiriman.',
      },
    ],
    'repeat-user-badge': [
      {
        id: 'r_h7_01_bdg_nocount',
        label: 'Lencana status pelanggan di pojok kanan atas kosong tanpa keterangan jumlah pesanan yang pernah diselesaikan.',
      },
      {
        id: 'r_h7_01_bdg_block',
        label: 'Lencana "Pelanggan Setia" menutupi tombol tutup dan menghalangi formulir alamat pengiriman.',
      },
      {
        id: 'r_h7_01_bdg_contrast',
        label: 'Teks pada lencana status pelanggan berwarna putih polos di atas latar putih.',
      },
    ],
    'order-summary-card': [
      {
        id: 'r_h7_01_ord_noprice',
        label: 'Kartu ringkasan pesanan tidak menampilkan harga per porsi maupun total pembayaran termasuk ongkos kirim.',
      },
      {
        id: 'r_h7_01_ord_fixedqty',
        label: 'Pengatur jumlah porsi (- / +) terkunci pada angka 1 dan tidak dapat ditambah atau dikurangi.',
      },
      {
        id: 'r_h7_01_ord_nospice',
        label: 'Dropdown pilihan level pedas dihilangkan dari ringkasan menu makanan.',
      },
    ],
    'payment-method-bar': [
      {
        id: 'r_h7_01_pay_hidden',
        label: 'Pemilih metode pembayaran disembunyikan sampai seluruh formulir alamat selesai diketik.',
      },
      {
        id: 'r_h7_01_pay_single',
        label: 'Pengguna hanya dipaksa membayar menggunakan tunai (COD) tanpa opsi QRIS atau E-Wallet.',
      },
      {
        id: 'r_h7_01_pay_nobtn',
        label: 'Bagian bawah halaman checkout tidak memiliki tombol "Pesan Sekarang" untuk melanjutkan transaksi.',
      },
    ],
  },

  // ── H7_02: SalesHub Reports (FeReportSearch.vue) ───────────────
  H7_02: {
    'no-preset-filter': [
      {
        id: 'r_h7_02_flt_freetext',
        label: 'Kolom Tanggal Mulai dan Tanggal Akhir hanya menerima ketikan teks bebas tanpa pemilih kalender.',
      },
      {
        id: 'r_h7_02_flt_nobtn',
        label: 'Panel filter periode tidak memiliki tombol "Tampilkan Laporan" untuk memuat data.',
      },
      {
        id: 'r_h7_no_date_preset',
        label: 'Filter periode tidak menyediakan tombol preset cepat ("Hari ini", "7 Hari", "Bulan ini") sehingga pengguna harus mengisi tanggal secara manual setiap saat.',
      },
    ],
    'export-btn': [
      {
        id: 'r_h7_02_exp_missing',
        label: 'Halaman laporan tidak menyediakan tombol Ekspor di bagian kanan atas header.',
      },
      {
        id: 'r_h7_02_exp_nolabel',
        label: 'Tombol ekspor hanya berupa ikon tanpa tulisan "Ekspor" yang jelas.',
      },
      {
        id: 'r_h7_02_exp_broken',
        label: 'Mengklik tombol "Ekspor" tidak memunculkan status umpan balik apa pun.',
      },
    ],
    'chart-preview': [
      {
        id: 'r_h7_02_cht_nodata',
        label: 'Area pratinjau tidak menampilkan angka Total Pendapatan dan Total Pesanan setelah laporan dimuat.',
      },
      {
        id: 'r_h7_02_cht_nohint',
        label: 'Saat belum ada data dimuat, area pratinjau tampil kosong tanpa instruksi memilih tanggal.',
      },
      {
        id: 'r_h7_02_cht_norange',
        label: 'Pratinjau laporan tidak mencantumkan rentang tanggal yang sedang ditampilkan.',
      },
    ],
  },

  // ── H8_01: TalentFolio (AmPortfolio.vue) ───────────────────────
  H8_01: {
    'badge-clutter-section': [
      {
        id: 'r_h8_badge_overload',
        label: 'Blok pencapaian dipenuhi 8 badge dan metadata tidak relevan (ID akun, tanggal bergabung, dll) yang mengalihkan perhatian dari informasi utama dan tombol kontak.',
      },
      {
        id: 'r_h8_01_clt_empty',
        label: 'Panel pencapaian tampil kosong tanpa menampilkan rating maupun proyek selesai freelancer.',
      },
      {
        id: 'r_h8_01_clt_contrast',
        label: 'Semua lencana pencapaian memakai teks putih di atas latar putih sehingga tidak terbaca.',
      },
    ],
    'portfolio-grid': [
      {
        id: 'r_h8_01_prt_empty',
        label: 'Grid portofolio proyek tidak memiliki judul bagian maupun jumlah proyek lainnya.',
      },
      {
        id: 'r_h8_01_prt_clutter',
        label: 'Grid portofolio dipenuhi 20 baris nomor ID internal yang menutupi thumbnail proyek.',
      },
      {
        id: 'r_h8_01_prt_broken',
        label: 'Kotak pratinjau portofolio saling menumpuk keluar dari batas kartu putih.',
      },
    ],
    'contact-btn': [
      {
        id: 'r_h8_01_cnt_hidden',
        label: 'Tombol "Hubungi Saya" disembunyikan ke dalam menu tarik-turun di pojok halaman.',
      },
      {
        id: 'r_h8_01_cnt_nolabel',
        label: 'Tombol kontak hanya berupa ikon amplop tanpa teks ajakan bertindak "Hubungi Saya".',
      },
      {
        id: 'r_h8_01_cnt_disabled',
        label: 'Tombol "Hubungi Saya" tidak memberikan respons saat diklik oleh calon klien.',
      },
    ],
    'website-btn': [
      {
        id: 'r_h8_01_web_nolabel',
        label: 'Tombol tautan website tidak memiliki label teks maupun ikon bola dunia.',
      },
      {
        id: 'r_h8_01_web_red',
        label: 'Tombol "Website" diberi gaya merah destruktif seolah tombol hapus profil.',
      },
      {
        id: 'r_h8_01_web_overlap',
        label: 'Tombol "Website" menutupi penuh tombol "Hubungi Saya" sehingga kontak utama tidak terlihat.',
      },
    ],
  },

  // ── H8_02: WorkBridge (AmLoginPage.vue) ────────────────────────
  H8_02: {
    'promo-distraction-block': [
      {
        id: 'r_h8_02_prm_hidden',
        label: 'Panel informasi promosi disamarkan transparan sehingga pengguna tidak melihat penawaran.',
      },
      {
        id: 'r_h8_login_clutter',
        label: 'Blok promo berisi banner diskon, ticker update fitur, dan widget referral memenuhi halaman login sehingga form masuk yang seharusnya menjadi fokus utama justru terjepit di bawah.',
      },
      {
        id: 'r_h8_02_prm_locked',
        label: 'Banner diskon akhir tahun tidak merespons ketika diklik di mode coba interaksi.',
      },
    ],
    'workbridge-header': [
      {
        id: 'r_h8_02_hdr_noname',
        label: 'Header atas halaman login tidak mencantumkan nama maupun logo aplikasi WorkBridge.',
      },
      {
        id: 'r_h8_02_hdr_ads',
        label: 'Header merek WorkBridge dipenuhi 5 banner promo dan ticker iklan bergerak.',
      },
      {
        id: 'r_h8_02_hdr_contrast',
        label: 'Nama WorkBridge pada header ditulis dengan warna putih di atas latar putih.',
      },
    ],
    'login-form': [
      {
        id: 'r_h8_02_frm_noeye',
        label: 'Form login tidak menyediakan tombol ikon mata untuk melihat kata sandi yang sedang diketik.',
      },
      {
        id: 'r_h8_02_frm_nolabel',
        label: 'Kolom masuk tidak memiliki label teks "Email" dan "Kata Sandi" di atas kotak inputnya.',
      },
      {
        id: 'r_h8_02_frm_nologin',
        label: 'Form login tidak menyertakan tombol "Masuk" untuk mengirimkan kredensial.',
      },
    ],
  },

  // ── H9_01: SecurePass Portal (ErLoginAuth.vue) ─────────────────
  H9_01: {
    'vague-error-banner': [
      {
        id: 'r_h9_01_ban_nodismiss',
        label: 'Banner error tidak menampilkan kode HTTP maupun keterangan gagal autentikasi sama sekali.',
      },
      {
        id: 'r_h9_vague_401',
        label: 'Banner error hanya menampilkan "Autentikasi gagal. Kode: 401" tanpa menjelaskan apakah email atau kata sandi yang salah, dan tanpa langkah pemulihan konkret.',
      },
      {
        id: 'r_h9_01_ban_green',
        label: 'Banner pesan gagal menggunakan warna hijau sukses yang menyesatkan pengguna.',
      },
    ],
    'email-input-field': [
      {
        id: 'r_h9_01_em_cleared',
        label: 'Kolom email langsung menghapus paksa seluruh alamat email pengguna setiap kali tombol Masuk diklik.',
      },
      {
        id: 'r_h9_01_em_nolabel',
        label: 'Kolom email tidak memiliki label "Alamat Email" maupun ikon amplop.',
      },
      {
        id: 'r_h9_01_em_locked',
        label: 'Kolom input email terkunci sehingga pengguna tidak dapat mengedit alamat email.',
      },
    ],
    'password-input-field': [
      {
        id: 'r_h9_01_pw_noeye',
        label: 'Kolom kata sandi tidak menyediakan tombol ikon mata untuk melihat isi sandi yang diketik.',
      },
      {
        id: 'r_h9_01_pw_nolabel',
        label: 'Kolom kata sandi tidak disertai label judul "Kata Sandi" di atas kotak input.',
      },
      {
        id: 'r_h9_01_pw_locked',
        label: 'Kolom input kata sandi tidak dapat diubah saat pengguna ingin memperbaiki kesalahan ketik.',
      },
    ],
    'forgot-pwd-link': [
      {
        id: 'r_h9_01_fgt_missing',
        label: 'Tautan "Lupa Kata Sandi?" sama sekali tidak tersedia di dalam kartu formulir login.',
      },
      {
        id: 'r_h9_01_fgt_broken',
        label: 'Menekan tautan "Lupa Kata Sandi?" tidak memicu respons apa pun di mode interaksi.',
      },
      {
        id: 'r_h9_01_fgt_submit',
        label: 'Tautan "Lupa Kata Sandi?" justru memicu percobaan login ulang alih-alih membuka halaman pemulihan.',
      },
    ],
    'login-submit-btn': [
      {
        id: 'r_h9_01_sub_noaction',
        label: 'Tombol "Masuk" tidak menampilkan pesan kesalahan apa pun saat kredensial ditolak.',
      },
      {
        id: 'r_h9_01_sub_nolabel',
        label: 'Tombol utama pada form login tidak bertuliskan "Masuk" maupun disertai ikon gembok.',
      },
      {
        id: 'r_h9_01_sub_disabled',
        label: 'Tombol "Masuk" terkunci tidak bisa diklik meskipun email dan kata sandi sudah terisi.',
      },
    ],
  },

  // ── H9_02: EduPath LMS (ErDeadEnd404.vue) ──────────────────────
  H9_02: {
    'dead-end-404-page': [
      {
        id: 'r_h9_02_404_hasbtn',
        label: 'Halaman 404 sudah menampilkan tombol besar "Kembali ke Daftar Kursus" di bagian bawah.',
      },
      {
        id: 'r_h9_02_404_nocode',
        label: 'Halaman 404 tidak menampilkan kode status angka "404" maupun keterangan halaman tidak ditemukan.',
      },
      {
        id: 'r_h9_dead_end',
        label: 'Halaman 404 hanya menampilkan kode error dan teks generik tanpa tombol "Kembali", "Ke Beranda", saran pencarian kursus lain, atau tautan navigasi — pengguna terjebak tanpa jalan keluar.',
      },
    ],
    'edupath-header': [
      {
        id: 'r_h9_02_hdr_noname',
        label: 'Header atas EduPath LMS tidak mencantumkan nama maupun subjudul platform.',
      },
      {
        id: 'r_h9_02_hdr_404',
        label: 'Header aplikasi menampilkan pesan galat HTTP 404 alih-alih identitas aplikasi.',
      },
      {
        id: 'r_h9_02_hdr_contrast',
        label: 'Teks judul EduPath LMS berwarna putih di atas latar putih sehingga tidak terbaca.',
      },
    ],
    'course-list': [
      {
        id: 'r_h9_02_crs_empty',
        label: 'Daftar kursus tidak menampilkan judul kursus, jumlah pelajaran, maupun status aktif.',
      },
      {
        id: 'r_h9_02_crs_locked',
        label: 'Seluruh item pada daftar kursus tidak merespons saat diklik oleh pengguna.',
      },
      {
        id: 'r_h9_02_crs_noicon',
        label: 'Baris daftar kursus tidak menampilkan ikon buku maupun penanda status kelas.',
      },
    ],
    'hidden-external-link': [
      {
        id: 'r_h9_02_lnk_absent',
        label: 'Halaman 404 tidak mencantumkan alamat email dukungan sama sekali.',
      },
      {
        id: 'r_h9_02_lnk_fakebtn',
        label: 'Tautan email support berpenampilan seperti tombol utama "Kembali ke Beranda".',
      },
      {
        id: 'r_h9_02_lnk_unreadable',
        label: 'Teks alamat support@edupath.id ditulis dalam kode biner yang tidak bisa dibaca.',
      },
    ],
  },

  // ── H10_01: StockWise (HdOnboarding.vue) ───────────────────────
  H10_01: {
    'no-help-panel': [
      {
        id: 'r_h10_01_hlp_filled',
        label: 'Panel Panduan Format File sudah menampilkan daftar lengkap nama kolom CSV beserta contoh 3 baris valid.',
      },
      {
        id: 'r_h10_empty_help',
        label: 'Panel panduan format file benar-benar kosong dan ikon tanda tanya (?) tidak berfungsi, sehingga pengguna tidak tahu format kolom yang dibutuhkan atau cara mengunduh template.',
      },
      {
        id: 'r_h10_01_hlp_notitle',
        label: 'Panel panduan menyembunyikan judul bagian "Panduan Format File" dan tombol "Unduh Template".',
      },
    ],
    'upload-area': [
      {
        id: 'r_h10_01_upl_silent',
        label: 'Area unggah file tidak menampilkan pesan error apa pun ketika pengguna mengunggah file yang salah.',
      },
      {
        id: 'r_h10_01_upl_nohint',
        label: 'Kotak unggah file tampil kosong tanpa teks instruksi "Klik untuk pilih file" maupun ikon berkas.',
      },
      {
        id: 'r_h10_01_upl_locked',
        label: 'Area unggah file terkunci sehingga pengguna tidak dapat melakukan simulasi klik pilih file.',
      },
    ],
  },

  // ── H10_02: FlowDesk Help (HdHelpCenter.vue) ───────────────────
  H10_02: {
    'missing-search-bar': [
      {
        id: 'r_h10_02_hdr_notitle',
        label: 'Header pusat bantuan menyembunyikan judul "Pusat Bantuan FlowDesk" dan subjudul pengantarnya.',
      },
      {
        id: 'r_h10_no_search',
        label: 'Area header pusat bantuan tidak memiliki kolom pencarian sama sekali, memaksa pengguna membuka dan membaca artikel satu per satu untuk menemukan informasi yang dibutuhkan.',
      },
      {
        id: 'r_h10_02_hdr_noicon',
        label: 'Header pusat bantuan tidak menampilkan ikon identitas maupun merek FlowDesk.',
      },
    ],
    'unstructured-article-list': [
      {
        id: 'r_h10_02_art_nocat',
        label: 'Daftar artikel bantuan tidak dikelompokkan dengan tab filter kategori topik di bagian atas kartu.',
      },
      {
        id: 'r_h10_02_art_noexpand',
        label: 'Item artikel bantuan tidak dapat diklik untuk membuka dan membaca isi artikelnya.',
      },
      {
        id: 'r_h10_02_art_nocount',
        label: 'Daftar artikel tidak menampilkan label kategori pada setiap item maupun jumlah artikel.',
      },
    ],
    'contact-support-btn': [
      {
        id: 'r_h10_02_sup_missing',
        label: 'Tombol "Hubungi Dukungan Langsung" tidak tampil dan hilang dari bagian bawah halaman.',
      },
      {
        id: 'r_h10_02_sup_broken',
        label: 'Menekan tombol "Hubungi Dukungan Langsung" tidak memunculkan umpan balik apa pun.',
      },
      {
        id: 'r_h10_02_sup_nolabel',
        label: 'Tombol dukungan hanya berupa ikon percakapan kecil tanpa teks label yang jelas.',
      },
    ],
  },
}

/**
 * Mengambil pilihan alasan secara dinamis sesuai elemen yang sedang ditandai pengguna.
 * Fallback ke mission.reasonOptions bila elementId belum dipetakan.
 */
export function getMissionReasonOptions(mission, elementId) {
  if (!mission) return []
  const byElement = ELEMENT_REASON_OPTIONS[mission.missionCode]
  if (byElement && elementId && Array.isArray(byElement[elementId])) {
    return byElement[elementId]
  }
  return mission.reasonOptions || []
}
