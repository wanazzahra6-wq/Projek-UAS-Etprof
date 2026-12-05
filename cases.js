/* =========================================================
   SOAL KASUS (10 SOAL PER TINGKAT KESULITAN )
========================================================= */
const CASES_DB = {
  mudah: [
    {
      text: `[KABAR VIRAL] Mulai Malam Ini! Seluruh Aktivitas di Luar Rumah Wajib Dihentikan Total karena Penyemprotan Racun Udara Skala Besar\n\nBeredar pesan berantai di WhatsApp yang mengimbau seluruh warga untuk tidak keluar rumah mulai pukul 22.00 WIB malam ini.\n\nHal ini dikarenakan akan ada penyemprotan racun udara/disinfektan secara massal menggunakan pesawat militer untuk membasmi virus dan penyakit.\n\nWarga juga diminta untuk menutup rapat semua pintu, jendela, serta mengamankan jemuran dan tempat penampungan air.\n\nHarap sebarkan ke keluarga dan grup sebelah agar semua waspada!`,
      answer: "HOAX",
      clues: [
        "Perhatikan pengirim atau pembuat beritanya.\n\nMengapa tidak ada nama instansi resmi atau dokumen formal dari pemerintah yang dilampirkan dalam pesan 'darurat' sebesar ini?",
        "Pesan ini memakai huruf kapital di judul '[KABAR VIRAL]' dan kalimat perintah 'Harap sebarkan ke keluarga dan grup sebelah' untuk memicu kepanikan.",
        "Kementerian Kesehatan dan TNI telah berkali-kali membantah isu penyemprotan udara massal lewat pesawat di malam hari."
      ],
      explanation: "Tidak ada pengumuman resmi dari TNI maupun Kemenkes terkait penyemprotan udara. Pesan berantai tanpa sumber resmi dan mendesak penyebaran adalah ciri Hoax"
    },
    {
      text: `BMKG Rilis Peringatan Dini Potensi Hujan Lebat Disertai Angin Kencang di Sejumlah Wilayah Indonesia\n\nJakarta — Badan Meteorologi, Klimatologi, dan Geofisika (BMKG) mengeluarkan peringatan dini cuaca ekstrem untuk tiga hari ke depan melalui laman resmi bmkg.go.id.\n\nMasyarakat yang tinggal di wilayah rawan banjir dan tanah longsor diimbau tetap waspada serta memantau pembaruan informasi cuaca dari kanal resmi BMKG setempat.`,
      answer: "FAKTA",
      clues: [
        "Periksa siapa yang mengeluarkan pernyataan dalam berita tersebut.",
        "Berita menyebut kanal resmi 'bmkg.go.id' dan menggunakan bahasa jurnalistik yang tenang tanpa memaksa pembaca menyebarkan pesan berantai.",
        "Peringatan dini cuaca 3 harian adalah layanan resmi rutin yang diterbitkan BMKG."
      ],
      explanation: "Informasi bersumber langsung dari lembaga resmi pemerintah (BMKG) dengan domain resmi .go.id dan disampaikan secara informatif tanpa provokasi."
    },
    {
      text: `SELAMAT!! Anda Terpilih Mendapatkan Bantuan Tunai Rp 5.000.000 dari Program Undian Bank Nasional!!\n\nKlik tautan berikut sekarang juga: http://hadiah-bank-nasional-gratis.blogspot.com dan masukkan PIN ATM serta kode OTP Anda agar dana langsung cair hari ini juga! Jangan sampai hangus dalam 2 jam!`,
      answer: "HOAX",
      clues: [
        "Lihat alamat tautan (URL) yang disertakan dalam pesan tersebut.",
        "Mengapa lembaga perbankan besar memakai domain gratisan '.blogspot.com' dan meminta kode OTP?",
        "Bank tidak pernah meminta PIN atau kode OTP nasabah untuk mencairkan hadiah."
      ],
      explanation: "Tautan menggunakan domain tidak resmi (.blogspot.com) dan meminta data rahasia (PIN dan OTP). Ini adalah modus penipuan phishing berkedok undian."
    },
    {
      text: `Kabar Beredar di Media Sosial: Seorang Artis Ibu Kota Dikabarkan Diam-Diam Menikah di Luar Negeri Akhir Pekan Ini\n\nSebuah akun gosip mengunggah foto punggung dua orang di bandara tanpa keterangan lokasi, tanggal, maupun konfirmasi dari pihak manajemen artis yang bersangkutan.\n\nHingga berita ini ditulis, belum ada pernyataan resmi dari keluarga maupun agensi terkait kebenaran foto tersebut.`,
      answer: "BELUM TERVERIFIKASI",
      clues: [
        "Perhatikan apakah sudah ada bukti kuat atau klarifikasi resmi dari pihak terkait.",
        "Foto hanya memperlihatkan punggung tanpa identitas jelas, tanggal, maupun lokasi yang bisa dipastikan.",
        "Belum ada konfirmasi maupun bantahan resmi dari pihak manajemen atau lembaga kredibel."
      ],
      explanation: "Informasi masih berupa rumor tanpa bukti pendukung yang dapat dipastikan serta belum ada konfirmasi maupun bantahan resmi dari pihak terkait."
    },
    {
      text: `GERHANA MATAHARI AKAN MEMBUAT BUMI GELAP TOTAL SELAMA 3 HARI BERTURUT-TURUT BULAN DEPAN!\n\nIlmuwan NASA dikabarkan panik dan menyuruh seluruh penduduk bumi menyetok lilin serta makanan kaleng karena matahari akan padam total selama 72 jam penuh. Sebarkan sebelum berita ini dihapus!!`,
      answer: "HOAX",
      clues: [
        "Cek logika ilmiah: berapa lama durasi gerhana matahari total terjadi di Bumi?",
        "Gerhana matahari total hanya berlangsung beberapa menit di jalur tertentu, tidak pernah membuat seluruh Bumi gelap 3 hari.",
        "Frasa 'Sebarkan sebelum berita ini dihapus!!' adalah umpan klik klasik hoaks lama yang didaur ulang."
      ],
      explanation: "Secara astronomi, gerhana matahari tidak mungkin membuat seluruh Bumi gelap selama 3 hari. Klaim ini merupakan hoaks daur ulang yang sudah dibantah NASA."
    },
    {
      text: `Kementerian Kesehatan Ingatkan Pentingnya Vaksinasi Lengkap untuk Mencegah Campak pada Anak\n\nMelalui siaran pers di situs sehatnegeriku.kemkes.go.id, Kemenkes menegaskan bahwa imunisasi dasar lengkap membantu membentuk kekebalan kelompok dan melindungi anak dari komplikasi penyakit menular.`,
      answer: "FAKTA",
      clues: [
        "Perhatikan sumber rujukan dalam berita ini.",
        "Situs sehatnegeriku.kemkes.go.id merupakan portal publikasi resmi milik Kementerian Kesehatan RI.",
        "Isi pesan selaras dengan pedoman kesehatan masyarakat yang terverifikasi."
      ],
      explanation: "Berita merujuk pada siaran pers resmi Kementerian Kesehatan RI dengan fakta medis yang akurat dan dapat dipertanggungjawabkan."
    },
    {
      text: `LOWONGAN KERJA BUMN PERTAMINA & PLN TANPA TES!! Gaji Awal Rp 18 Juta/Bulan!\n\nCukup kirim foto KTP, KK, dan biaya administrasi tiket sebesar Rp 450.000 ke rekening pribadi panitia seleksi sebelum pukul 17.00 WIB.`,
      answer: "HOAX",
      clues: [
        "Perhatikan syarat pembayaran uang ke rekening pribadi panitia.",
        "Rekrutmen resmi BUMN selalu diumumkan melalui situs resmi perusahaan dan tidak pernah memungut biaya transportasi/administrasi.",
        "Iming-iming 'tanpa tes' dengan gaji fantastis adalah tanda penipuan lowongan kerja."
      ],
      explanation: "Rekrutmen resmi BUMN tidak pernah memungut biaya apa pun atau meminta transfer ke rekening pribadi. Informasi ini dipastikan hoaks penipuan."
    },
    {
      text: `Beredar Video Antrean Panjang di Sebuah SPBU, Warganet Sebut Terjadi Kelangkaan BBM di Wilayah Tersebut\n\nVideo berdurasi 12 detik diunggah oleh pengguna media sosial tanpa menyertakan nama kota, tanggal perekaman, maupun keterangan dari pihak Pertamina setempat.\n\nBelum diketahui apakah antrean tersebut terjadi hari ini atau merupakan rekaman lama saat momen libur panjang.`,
      answer: "BELUM TERVERIFIKASI",
      clues: [
        "Cek kelengkapan konteks pada video tersebut: apakah ada tanggal dan lokasi yang jelas?",
        "Video hanya berdurasi 12 detik dari akun pribadi tanpa keterangan resmi dari pengelola SPBU atau Pertamina.",
        "Belum cukup bukti untuk memastikan apakah benar sedang terjadi kelangkaan saat ini."
      ],
      explanation: "Video tidak memiliki keterangan waktu, lokasi, maupun konfirmasi resmi dari pihak berwenang sehingga kebenarannya belum dapat diverifikasi."
    },
    {
      text: `Minum Air Es Setelah Makan Gorengan Langsung Membekukan Lemak di Jantung dan Menyebabkan Serangan Jantung Mendadak!\n\nDokter rahasia dari luar negeri menyebutkan air dingin membuat minyak makanan menjadi padat seperti lilin di pembuluh darah. Segera kirim ke semua grup keluarga!`,
      answer: "HOAX",
      clues: [
        "Perhatikan istilah 'Dokter rahasia dari luar negeri' tanpa nama dan institusi yang jelas.",
        "Secara fisiologis, air minum masuk ke saluran pencernaan (lambung) dan langsung disesuaikan dengan suhu tubuh, bukan masuk ke pembuluh darah jantung.",
        "Pesan diakhiri perintah 'Segera kirim ke semua grup keluarga!' untuk menyebarkan ketakutan."
      ],
      explanation: "Secara medis, air dingin yang diminum masuk ke sistem pencernaan dan menyesuaikan suhu tubuh, tidak membekukan lemak di pembuluh darah jantung."
    },
    {
      text: `Perpustakaan Nasional RI Menyediakan Layanan Akses Buku Digital Gratis Melalui Aplikasi iPusnas\n\nMasyarakat dapat mendaftar menggunakan alamat email aktif untuk meminjam dan membaca ribuan koleksi buku elektronik secara legal selama masa peminjaman yang ditentukan.`,
      answer: "FAKTA",
      clues: [
        "Periksa apakah aplikasi iPusnas benar-benar layanan resmi milik Perpustakaan Nasional RI.",
        "iPusnas memang aplikasi perpustakaan digital resmi Perpusnas yang dapat diunduh secara gratis dan legal.",
        "Tidak ada permintaan data sensitif seperti PIN bank maupun tautan mencurigakan."
      ],
      explanation: "iPusnas adalah layanan resmi Perpustakaan Nasional Republik Indonesia yang menyediakan peminjaman buku digital secara legal dan gratis."
    }
  ],



  sedang: [
    {
      text: `Foto Banjir Bandang Diklaim Terjadi Pagi Ini di Pusat Kota Medan\n\nSebuah unggahan viral di Facebook menampilkan foto mobil-mobil terendam banjir setinggi atap dengan keterangan: 'Breaking News! Pusat kota lumpuh total pagi ini!'\n\nNamun, setelah dilakukan penelusuran gambar terbalik (reverse image search), foto yang sama persis pernah dimuat oleh media internasional pada tahun 2018 saat banjir di Jepang.`,
      answer: "HOAX",
      clues: [
        "Perhatikan hasil penelusuran tanggal dan asal foto pada paragraf kedua.",
        "Foto kejadian nyata di masa lalu atau negara lain sering dipakai ulang dengan narasi lokasi dan waktu baru (false context).",
        "Karena foto berasal dari Jepang tahun 2018, klaim bahwa itu terjadi pagi ini di Medan adalah keliru."
      ],
      explanation: "Ini adalah jenis hoaks konteks keliru (false context). Foto dokumentasi banjir di Jepang tahun 2018 dipakai ulang seolah-olah terjadi hari ini."
    },
    {
      text: `Bank Indonesia Laporkan Inflasi Tahunan Tetap Terjaga dalam Kisaran Sasaran\n\nBerdasarkan rilis resmi Departemen Komunikasi Bank Indonesia (bi.go.id), koordinasi kebijakan moneter dan pengendalian inflasi pangan berhasil menjaga stabilitas harga nasional sesuai target yang ditetapkan pemerintah.`,
      answer: "FAKTA",
      clues: [
        "Cek lembaga yang merilis data statistik ekonomi tersebut.",
        "Bank Indonesia memiliki mandat resmi mempublikasikan perkembangan inflasi dan stabilitas moneter melalui situs bi.go.id.",
        "Kutipan dan konteks sesuai dengan fungsi kelembagaan yang sah."
      ],
      explanation: "Informasi bersumber dari publikasi resmi Bank Indonesia (bi.go.id) dengan konteks data ekonomi yang akurat."
    },
    {
      text: `Rumor Merger Dua Perusahaan E-Commerce Besar Beredar di Forum Investasi\n\nBeberapa analis pasar membahas kemungkinan penggabungan dua platform belanja daring berdasarkan unggahan anonim di forum diskusi.\n\nKedua perusahaan yang disebut menolak memberikan komentar dan belum ada keterbukaan informasi resmi di Bursa Efek Indonesia (BEI).`,
      answer: "BELUM TERVERIFIKASI",
      clues: [
        "Apakah sudah ada pengumuman resmi di Bursa Efek Indonesia atau pernyataan dari kedua perusahaan?",
        "Sumber informasi masih berasal dari unggahan anonim di forum diskusi.",
        "Statusnya masih spekulasi pasar yang belum dapat dipastikan benar atau salah."
      ],
      explanation: "Belum ada keterbukaan informasi resmi di BEI maupun konfirmasi dari kedua perusahaan sehingga statusnya masih belum terverifikasi."
    },
    {
      text: `Potongan Video Pidato Pejabat Diklaim Melarang Warga Menabung di Bank\n\nBeredar klip video berdurasi 9 detik yang memotong ucapan seorang pejabat ekonomi hingga terdengar seolah-olah melarang masyarakat menyimpan uang di bank.\n\nDalam rekaman penuh berdurasi 25 menit dari kanal resmi kementerian, pejabat tersebut sebenarnya sedang menjelaskan pentingnya diversifikasi investasi selain tabungan konvensional.`,
      answer: "HOAX",
      clues: [
        "Bandingkan isi klip berdurasi 9 detik dengan rekaman penuh berdurasi 25 menit.",
        "Pemotongan kalimat di luar konteks utuhnya mengubah makna pernyataan asli secara drastis.",
        "Manipulasi dengan memotong bagian awal/akhir kalimat disebut konten yang dimanipulasi konteksnya."
      ],
      explanation: "Video telah dipotong secara selektif (out of context) sehingga memelintir makna pernyataan asli pejabat dalam pidato lengkapnya."
    },
    {
      text: `Kementerian Kominfo Mengingatkan Pengguna Media Sosial Mengaktifkan Autentikasi Dua Faktor (2FA)\n\nLangkah keamanan tambahan seperti kode verifikasi berbasis aplikasi autentikator direkomendasikan untuk mencegah pengambilalihan akun apabila kata sandi bocor.`,
      answer: "FAKTA",
      clues: [
        "Periksa apakah rekomendasi keamanan digital ini sesuai dengan praktik keamanan siber resmi.",
        "Autentikasi dua faktor (2FA) memang standar keamanan yang dianjurkan lembaga pemerintah dan pakar keamanan siber.",
        "Informasi bersifat edukatif dan tidak mengarahkan ke tautan mencurigakan."
      ],
      explanation: "Anjuran mengaktifkan 2FA adalah langkah literasi keamanan digital resmi yang akurat dan bermanfaat melindungi akun pengguna."
    },
    {
      text: `Judul Berita: 'Ilmuwan Temukan Cokelat Bisa Menyembuhkan Semua Jenis Penyakit Kronis dalam Seminggu!'\n\nIsi artikel ternyata hanya mengutip penelitian kecil yang menyebut kandungan antioksidan pada kakao murni dapat membantu menjaga kesehatan pembuluh darah bila diimbangi pola hidup sehat.`,
      answer: "HOAX",
      clues: [
        "Bandingkan klaim pada judul dengan isi penelitian yang sebenarnya dikutip.",
        "Judul melebih-lebihkan hasil riset ('menyembuhkan semua jenis penyakit kronis dalam seminggu'), padahal riset hanya membahas antioksidan kakao.",
        "Judul sensasional yang bertentangan dengan fakta isi penelitian termasuk informasi menyesatkan."
      ],
      explanation: "Judul memelintir temuan ilmiah secara berlebihan (misleading content). Penelitian tidak pernah menyatakan cokelat menyembuhkan semua penyakit kronis."
    },
    {
      text: `Kabar Rencana Perubahan Jadwal Ujian Seleksi Masuk Perguruan Tinggi Beredar di Grup Pelajar\n\nSebuah tangkapan layar jadwal beredar tanpa nomor surat edaran maupun tanda tangan panitia seleksi nasional. Laman resmi panitia belum memuat pembaruan jadwal tersebut hingga sore ini.`,
      answer: "BELUM TERVERIFIKASI",
      clues: [
        "Periksa kelengkapan atribut dokumen resmi: nomor surat, stempel/tanda tangan elektronik, dan pengumuman di laman resmi panitia.",
        "Karena belum ada pengumuman resmi maupun bantahan di situs panitia, kebenarannya belum bisa dipastikan.",
        "Jangan langsung menyebarkan jadwal yang belum terkonfirmasi di laman resmi."
      ],
      explanation: "Tangkapan layar tidak memiliki nomor surat resmi dan belum tercantum pada portal panitia seleksi nasional sehingga masih belum terverifikasi."
    },
    {
      text: `Beredar Poster Digital Mengatasnamakan Palang Merah Indonesia (PMI) yang Meminta Transfer Donasi ke Rekening Pribadi\n\nPoster memakai logo PMI, tetapi nomor rekening tujuan tercantum atas nama perorangan dan tidak tercantum dalam kanal penggalangan dana resmi PMI.`,
      answer: "HOAX",
      clues: [
        "Perhatikan kesesuaian antara logo instansi dan nama pemilik rekening tujuan.",
        "Lembaga kemanusiaan resmi seperti PMI menggunakan rekening atas nama organisasi resmi, bukan rekening pribadi.",
        "Penggunaan logo resmi untuk menipu publik disebut impostor content (konten tiruan)."
      ],
      explanation: "Ini adalah konten tiruan (impostor content) yang mencatut logo PMI untuk mengarahkan donasi ke rekening pribadi."
    },
    {
      text: `Badan Pangan Nasional Mencatat Harga Beras Medium Relatif Stabil di Sejumlah Pasar Induk Pekan Ini\n\nData pemantauan harga harian dipublikasikan secara terbuka melalui Panel Harga Pangan resmi untuk membantu transparansi pasokan pangan masyarakat.`,
      answer: "FAKTA",
      clues: [
        "Periksa apakah Panel Harga Pangan merupakan instrumen resmi Badan Pangan Nasional.",
        "Badan Pangan Nasional secara rutin mempublikasikan pemantauan harga komoditas pangan harian secara transparan.",
        "Tidak ada unsur manipulasi atau ajakan provokatif."
      ],
      explanation: "Data bersumber dari sistem pemantauan resmi Badan Pangan Nasional yang dapat diakses secara terbuka oleh publik."
    },
    {
      text: `Beredar Kabar Penutupan Sementara Jalur Lintas Antarprovinsi Akibat Longsor\n\nInformasi dikirim melalui pesan singkat warga sekitar lokasi, namun belum ada laporan resmi dari Dinas Perhubungan, BPBD, maupun kepolisian lalu lintas setempat mengenai jalur alternatif dan kondisi terkini.`,
      answer: "BELUM TERVERIFIKASI",
      clues: [
        "Kabar berasal dari kesaksian warga tunggal tanpa verifikasi otoritas lalu lintas atau BPBD.",
        "Sebelum informasi dikonfirmasi oleh pihak berwenang di lapangan, statusnya belum dapat dipastikan.",
        "Perlu menunggu pembaruan resmi dari kepolisian atau BPBD."
      ],
      explanation: "Laporan warga tunggal yang belum dikonfirmasi oleh kepolisian lalu lintas, Dishub, atau BPBD dikategorikan sebagai informasi belum terverifikasi."
    }
  ],



  susah: [
    {
      text: `Situs Berita 'kompas-update-nasional.xyz' Menerbitkan Artikel Kebijakan Pajak Baru 50% untuk Semua Transaksi Dompet Digital\n\nTampilan halaman meniru tata letak portal berita besar lengkap dengan foto gedung kementerian. Namun, nama domain berakhiran '.xyz', tidak tercantum susunan redaksi di Dewan Pers, dan tidak ada satu pun media terverifikasi lain yang memberitakan kebijakan tersebut.`,
      answer: "HOAX",
      clues: [
        "Periksa struktur domain situs: 'kompas-update-nasional.xyz' meniru nama media besar dengan ekstensi .xyz.",
        "Media pers kredibel terdaftar di Dewan Pers, mencantumkan penanggung jawab redaksi, dan kebijakan besar pasti diliput banyak media resmi.",
        "Situs kloningan yang meniru tampilan media arus utama adalah teknik disinformasi tingkat tinggi."
      ],
      explanation: "Situs tersebut merupakan laman tiruan (typosquatting/impostor site) berdomain .xyz yang tidak terdaftar di Dewan Pers dan menyebarkan isu pajak palsu."
    },
    {
      text: `Grafik Statistik Kenaikan Pengangguran 300% Dibagikan di Media Sosial dengan Sumbu Y Dipotong\n\nGrafik mencantumkan logo lembaga statistik resmi di pojok bawah, tetapi skala sumbu vertikal (Y) dimulai dari 5,1% hingga 5,4% sehingga kenaikan 0,2% terlihat seolah-olah melonjak tiga kali lipat.`,
      answer: "HOAX",
      clues: [
        "Analisis cara penyajian data visual pada sumbu vertikal (Y) grafik tersebut.",
        "Memotong skala sumbu grafik (truncated axis) untuk menciptakan ilusi lonjakan 300% dari perubahan 0,2% adalah manipulasi data.",
        "Logo lembaga dicatut pada grafik yang sudah dimodifikasi skalanya."
      ],
      explanation: "Ini adalah manipulasi data visual. Skala grafik dipotong secara tidak proporsional untuk menipu pembaca seolah terjadi lonjakan 300%."
    },
    {
      text: `Beredar Rekaman Audio Suara Tokoh Publik Mengumumkan Pengunduran Diri Mendadak\n\nAnalisis forensik digital menunjukkan intonasi napas yang datar dan artefak frekuensi khas sintesis suara AI (deepfake audio), sementara akun resmi tokoh tersebut baru saja melakukan siaran langsung membahas agenda kerja bulan depan.`,
      answer: "HOAX",
      clues: [
        "Perhatikan hasil analisis teknis audio dan fakta aktivitas terbaru tokoh tersebut.",
        "Teknologi AI voice cloning sering dipakai membuat rekaman suara palsu yang terdengar meyakinkan.",
        "Bukti aktivitas langsung tokoh tersebut membantah isi rekaman audio."
      ],
      explanation: "Rekaman audio merupakan hasil rekayasa suara berbasis AI (deepfake) yang bertentangan dengan fakta aktivitas resmi tokoh bersangkutan."
    },
    {
      text: `Laporan Tahunan Otoritas Jasa Keuangan (OJK) Mengenai Peningkatan Literasi Keuangan Digital Masyarakat\n\nDokumen resmi yang diunduh langsung dari situs ojk.go.id memaparkan hasil Survei Nasional Literasi dan Inklusi Keuangan dengan metodologi sampel, periode survei, dan tabel data terperinci.`,
      answer: "FAKTA",
      clues: [
        "Periksa sumber dokumen (ojk.go.id) serta kelengkapan metodologi surveinya.",
        "Laporan mencantumkan metode pengambilan sampel, periode waktu, dan diterbitkan oleh regulator resmi sektor keuangan.",
        "Seluruh indikator verifikasi sumber, tanggal, bukti, dan konteks terpenuhi."
      ],
      explanation: "Laporan bersumber langsung dari portal resmi OJK (ojk.go.id) dengan metodologi penelitian yang jelas dan terverifikasi."
    },
    {
      text: `Klaim Penemuan Kerentanan Keamanan Baru pada Sistem Operasi Ponsel Populer\n\nSeorang peneliti keamanan independen mengunggah rincian teknis awal di repositori publik, namun tim pengembang sistem operasi dan lembaga CERT nasional masih melakukan proses investigasi serta reproduksi celah keamanan tersebut.`,
      answer: "BELUM TERVERIFIKASI",
      clues: [
        "Perhatikan bahwa laporan kerentanan baru saja diunggah peneliti dan masih dalam tahap investigasi vendor serta CERT.",
        "Sebelum diverifikasi atau dikonfirmasi melalui buletin keamanan resmi, dampak dan validitasnya belum dapat dipastikan.",
        "Status yang paling tepat saat proses audit masih berjalan adalah belum terverifikasi."
      ],
      explanation: "Laporan kerentanan masih dalam tahap investigasi teknis oleh pengembang dan otoritas keamanan siber sehingga belum dapat dipastikan kebenarannya."
    },
    {
      text: `Artikel Mengutip Sebagian Kalimat dari Jurnal Ilmiah untuk Mengklaim Vaksin Menyebabkan Mutasi Genetik Permanen\n\nPenelusuran ke jurnal asli di PubMed menunjukkan bahwa paragraf yang dikutip sebenarnya sedang membantah mitos tersebut dan menjelaskan bahwa mRNA tidak pernah memasuki inti sel tempat DNA berada.`,
      answer: "HOAX",
      clues: [
        "Bandingkan kutipan sepotong dalam artikel dengan konteks paragraf asli di jurnal PubMed.",
        "Mengambil setengah kalimat dari jurnal ilmiah untuk membalikkan kesimpulan peneliti adalah bentuk fabrikasi konteks.",
        "Jurnal asli justru menjelaskan mekanisme biologis yang membantah klaim tersebut."
      ],
      explanation: "Artikel memanipulasi kutipan jurnal ilmiah dengan memotong konteks kalimat yang sebenarnya justru membantah klaim mutasi DNA."
    },
    {
      text: `Foto Dokumen Surat Edaran Berkop Kementerian dengan Nomor Surat Tidak Valid dan Tanda Tangan Terpotong Piksel\n\nSetelah diperiksa pada sistem verifikasi tata naskah dinas elektronik kementerian terkait, nomor registrasi surat tidak ditemukan dan format penanggalan tidak sesuai standar tata naskah resmi.`,
      answer: "HOAX",
      clues: [
        "Periksa hasil pengecekan nomor registrasi surat pada sistem tata naskah dinas.",
        "Tanda tangan yang terlihat tempelan piksel (editing) dan nomor surat fiktif menandakan dokumen palsu.",
        "Dokumen tiruan sering dipakai untuk membuat kebijakan fiktif terlihat meyakinkan."
      ],
      explanation: "Dokumen merupakan surat edaran palsu (fabricated content) dengan nomor registrasi fiktif dan tanda tangan hasil suntingan."
    },
    {
      text: `UNESCO Menetapkan Kebaya sebagai Warisan Budaya Takbenda Melalui Nominasi Bersama Negara Asia Tenggara\n\nPengumuman resmi tercantum pada situs ich.unesco.org beserta dokumen keputusan sidang komite antarpemerintah untuk pelindungan warisan budaya takbenda.`,
      answer: "FAKTA",
      clues: [
        "Cek situs resmi UNESCO (ich.unesco.org) yang menjadi rujukan dalam berita.",
        "Keputusan sidang komite UNESCO terdokumentasi secara resmi dan terbuka untuk publik.",
        "Fakta, tanggal, dan konteks berita sesuai dengan arsip resmi."
      ],
      explanation: "Informasi terkonfirmasi langsung melalui dokumen keputusan resmi di situs warisan budaya takbenda UNESCO (ich.unesco.org)."
    },
    {
      text: `Kabar Rencana Akuisisi Startup Teknologi Lokal oleh Perusahaan Asing Senilai Ratusan Juta Dolar\n\nBeberapa media teknologi mengutip sumber internal yang enggan disebutkan namanya. Manajemen startup menyatakan sedang menjajaki berbagai opsi pendanaan strategis tanpa mengonfirmasi kesepakatan akuisisi.`,
      answer: "BELUM TERVERIFIKASI",
      clues: [
        "Informasi hanya bersumber dari narasumber anonim ('sumber internal yang enggan disebutkan namanya').",
        "Pihak manajemen belum mengonfirmasi adanya kesepakatan akuisisi dan belum ada dokumen hukum final.",
        "Status berita masih berupa kabar penjajakan bisnis yang belum terverifikasi."
      ],
      explanation: "Kabar masih bersumber dari narasumber anonim dan belum dikonfirmasi secara resmi oleh manajemen perusahaan sehingga belum terverifikasi."
    },
    {
      text: `Video Satelit Cuaca Diklaim Memperlihatkan Badai Raksasa Akan Menghantam Seluruh Pulau Jawa Malam Ini\n\nPemeriksaan metadata video menunjukkan animasi tersebut adalah simulasi badai kategori 5 di Samudra Atlantik tahun 2017 yang diputar terbalik dan diberi label peta Indonesia.`,
      answer: "HOAX",
      clues: [
        "Periksa asal metadata animasi satelit tersebut.",
        "Simulasi badai di Samudra Atlantik tahun 2017 dimanipulasi labelnya agar terlihat berada di wilayah Indonesia.",
        "Ini merupakan konten manipulatif yang menggabungkan data lama dengan label lokasi palsu."
      ],
      explanation: "Animasi satelit berasal dari simulasi badai di Samudra Atlantik tahun 2017 yang dimanipulasi label lokasinya untuk menakut-nakuti masyarakat."
    }
  ]
};