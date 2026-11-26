/* SakuKeluarga — data awal Keluarga Mahendra.
   Semua angka di sini adalah data contoh yang konsisten: setiap total di
   situs dihitung dari baris-baris transaksi di bawah, bukan ditulis tangan.
   Bulan berjalan: November 2026. Bulan lalu: Oktober 2026. */

const DATA = {
  household: "Keluarga Mahendra",
  monthLabel: "November 2026",
  prevMonthLabel: "Oktober 2026",
  /* "Hari ini" di situs ini tetap, supaya tampilan selalu sama. */
  todayISO: "2026-11-26",

  categories: [
    { id: "makanan", label: "Makanan", color: "#c2410c", budget: 3000000 },
    { id: "transportasi", label: "Transportasi", color: "#0369a1", budget: 1200000 },
    { id: "rumah", label: "Rumah", color: "#7c3aed", budget: 1500000 },
    { id: "tagihan", label: "Tagihan", color: "#b91c1c", budget: 1800000 },
    { id: "hiburan", label: "Hiburan", color: "#db2777", budget: 600000 },
    { id: "kesehatan", label: "Kesehatan", color: "#059669", budget: 800000 },
    { id: "pendidikan", label: "Pendidikan", color: "#4d7c0f", budget: 1000000 },
    { id: "tabungan", label: "Tabungan", color: "#0d9488", budget: 2000000 }
  ],

  goals: [
    { id: "dana-darurat", name: "Dana Darurat", target: 15000000, saved: 9750000, note: "Untuk keadaan tak terduga. Target: enam bulan pengeluaran pokok." },
    { id: "pendidikan-anak", name: "Pendidikan Anak", target: 25000000, saved: 11200000, note: "Biaya masuk sekolah dasar tahun depan." },
    { id: "liburan-keluarga", name: "Liburan Keluarga", target: 6000000, saved: 2400000, note: "Liburan akhir tahun ke pantai bersama anak-anak." },
    { id: "renovasi-dapur", name: "Renovasi Dapur", target: 8000000, saved: 1600000, note: "Ganti meja dapur dan rak piring yang sudah rusak." }
  ],

  /* kind: "expense" atau "income". category "pemasukan" hanya untuk pemasukan. */
  transactions: [
    /* ---- November 2026: pengeluaran ---- */
    { id: "t001", date: "2026-11-01", desc: "Belanja mingguan di pasar", category: "makanan", kind: "expense", amount: 385000 },
    { id: "t002", date: "2026-11-03", desc: "Belanja bulanan supermarket", category: "makanan", kind: "expense", amount: 742000 },
    { id: "t003", date: "2026-11-05", desc: "Makan siang keluarga", category: "makanan", kind: "expense", amount: 128000 },
    { id: "t004", date: "2026-11-08", desc: "Belanja mingguan di pasar", category: "makanan", kind: "expense", amount: 342000 },
    { id: "t005", date: "2026-11-12", desc: "Pesan antar makan malam", category: "makanan", kind: "expense", amount: 96000 },
    { id: "t006", date: "2026-11-15", desc: "Belanja mingguan di pasar", category: "makanan", kind: "expense", amount: 368000 },
    { id: "t007", date: "2026-11-19", desc: "Belanja bulanan supermarket", category: "makanan", kind: "expense", amount: 215000 },
    { id: "t008", date: "2026-11-22", desc: "Belanja mingguan di pasar", category: "makanan", kind: "expense", amount: 174000 },
    { id: "t009", date: "2026-11-02", desc: "Bensin motor", category: "transportasi", kind: "expense", amount: 52000 },
    { id: "t010", date: "2026-11-04", desc: "Bensin mobil", category: "transportasi", kind: "expense", amount: 350000 },
    { id: "t011", date: "2026-11-07", desc: "Tol dan parkir", category: "transportasi", kind: "expense", amount: 85000 },
    { id: "t012", date: "2026-11-10", desc: "Ojek online", category: "transportasi", kind: "expense", amount: 64000 },
    { id: "t013", date: "2026-11-14", desc: "Bensin motor", category: "transportasi", kind: "expense", amount: 48000 },
    { id: "t014", date: "2026-11-17", desc: "Servis motor", category: "transportasi", kind: "expense", amount: 210000 },
    { id: "t015", date: "2026-11-21", desc: "Bensin mobil", category: "transportasi", kind: "expense", amount: 176000 },
    { id: "t016", date: "2026-11-02", desc: "Air galon dan gas", category: "rumah", kind: "expense", amount: 145000 },
    { id: "t017", date: "2026-11-09", desc: "Peralatan kebersihan", category: "rumah", kind: "expense", amount: 230000 },
    { id: "t018", date: "2026-11-13", desc: "Perbaiki keran bocor", category: "rumah", kind: "expense", amount: 350000 },
    { id: "t019", date: "2026-11-18", desc: "Beli lampu dan kabel", category: "rumah", kind: "expense", amount: 185000 },
    { id: "t020", date: "2026-11-23", desc: "Laundry", category: "rumah", kind: "expense", amount: 165000 },
    { id: "t021", date: "2026-11-25", desc: "Air galon dan gas", category: "rumah", kind: "expense", amount: 200000 },
    { id: "t022", date: "2026-11-05", desc: "Listrik PLN", category: "tagihan", kind: "expense", amount: 486000 },
    { id: "t023", date: "2026-11-06", desc: "Internet dan TV kabel", category: "tagihan", kind: "expense", amount: 399000 },
    { id: "t024", date: "2026-11-08", desc: "Air PDAM", category: "tagihan", kind: "expense", amount: 212000 },
    { id: "t025", date: "2026-11-10", desc: "Pulsa dan paket data", category: "tagihan", kind: "expense", amount: 150000 },
    { id: "t026", date: "2026-11-12", desc: "Iuran keamanan RT", category: "tagihan", kind: "expense", amount: 125000 },
    { id: "t027", date: "2026-11-20", desc: "BPJS Kesehatan", category: "tagihan", kind: "expense", amount: 268000 },
    { id: "t028", date: "2026-11-07", desc: "Langganan streaming", category: "hiburan", kind: "expense", amount: 54000 },
    { id: "t029", date: "2026-11-11", desc: "Nonton bioskop", category: "hiburan", kind: "expense", amount: 180000 },
    { id: "t030", date: "2026-11-16", desc: "Main playground anak", category: "hiburan", kind: "expense", amount: 120000 },
    { id: "t031", date: "2026-11-22", desc: "Langganan musik", category: "hiburan", kind: "expense", amount: 59000 },
    { id: "t032", date: "2026-11-24", desc: "Beli buku cerita anak", category: "hiburan", kind: "expense", amount: 107000 },
    { id: "t033", date: "2026-11-06", desc: "Vitamin dan obat", category: "kesehatan", kind: "expense", amount: 132000 },
    { id: "t034", date: "2026-11-14", desc: "Periksa gigi anak", category: "kesehatan", kind: "expense", amount: 250000 },
    { id: "t035", date: "2026-11-19", desc: "Masker dan hand sanitizer", category: "kesehatan", kind: "expense", amount: 68000 },
    { id: "t036", date: "2026-11-24", desc: "Konsultasi dokter", category: "kesehatan", kind: "expense", amount: 235000 },
    { id: "t037", date: "2026-11-03", desc: "SPP sekolah anak", category: "pendidikan", kind: "expense", amount: 550000 },
    { id: "t038", date: "2026-11-09", desc: "Buku dan alat tulis", category: "pendidikan", kind: "expense", amount: 145000 },
    { id: "t039", date: "2026-11-17", desc: "Les renang anak", category: "pendidikan", kind: "expense", amount: 150000 },
    { id: "t040", date: "2026-11-01", desc: "Pindah ke tabungan", category: "tabungan", kind: "expense", amount: 1000000 },
    { id: "t041", date: "2026-11-15", desc: "Pindah ke dana darurat", category: "tabungan", kind: "expense", amount: 500000 },
    { id: "t042", date: "2026-11-25", desc: "Pindah ke tabungan pendidikan", category: "tabungan", kind: "expense", amount: 500000 },
    /* ---- November 2026: pemasukan ---- */
    { id: "t043", date: "2026-11-01", desc: "Gaji Andi Mahendra", category: "pemasukan", kind: "income", amount: 8500000 },
    { id: "t044", date: "2026-11-01", desc: "Gaji Sari Mahendra", category: "pemasukan", kind: "income", amount: 4200000 },
    { id: "t045", date: "2026-11-15", desc: "Usaha sampingan jualan online", category: "pemasukan", kind: "income", amount: 1350000 },
    { id: "t046", date: "2026-11-25", desc: "Bunga tabungan", category: "pemasukan", kind: "income", amount: 125000 },
    /* ---- Oktober 2026: pengeluaran ---- */
    { id: "t047", date: "2026-10-03", desc: "Belanja bulanan supermarket", category: "makanan", kind: "expense", amount: 720000 },
    { id: "t048", date: "2026-10-08", desc: "Belanja mingguan di pasar", category: "makanan", kind: "expense", amount: 380000 },
    { id: "t049", date: "2026-10-17", desc: "Belanja bulanan supermarket", category: "makanan", kind: "expense", amount: 690000 },
    { id: "t050", date: "2026-10-24", desc: "Belanja mingguan di pasar", category: "makanan", kind: "expense", amount: 420000 },
    { id: "t051", date: "2026-10-28", desc: "Makan malam keluarga", category: "makanan", kind: "expense", amount: 400000 },
    { id: "t052", date: "2026-10-04", desc: "Bensin mobil", category: "transportasi", kind: "expense", amount: 350000 },
    { id: "t053", date: "2026-10-11", desc: "Tol dan parkir", category: "transportasi", kind: "expense", amount: 180000 },
    { id: "t054", date: "2026-10-16", desc: "Bensin mobil", category: "transportasi", kind: "expense", amount: 320000 },
    { id: "t055", date: "2026-10-22", desc: "Servis mobil", category: "transportasi", kind: "expense", amount: 200000 },
    { id: "t056", date: "2026-10-02", desc: "Air galon dan gas", category: "rumah", kind: "expense", amount: 145000 },
    { id: "t057", date: "2026-10-10", desc: "Perbaiki pintu", category: "rumah", kind: "expense", amount: 420000 },
    { id: "t058", date: "2026-10-19", desc: "Beli rak dapur", category: "rumah", kind: "expense", amount: 380000 },
    { id: "t059", date: "2026-10-27", desc: "Laundry", category: "rumah", kind: "expense", amount: 235000 },
    { id: "t060", date: "2026-10-05", desc: "Listrik PLN", category: "tagihan", kind: "expense", amount: 470000 },
    { id: "t061", date: "2026-10-06", desc: "Internet dan TV kabel", category: "tagihan", kind: "expense", amount: 399000 },
    { id: "t062", date: "2026-10-08", desc: "Air PDAM", category: "tagihan", kind: "expense", amount: 205000 },
    { id: "t063", date: "2026-10-10", desc: "Pulsa dan paket data", category: "tagihan", kind: "expense", amount: 150000 },
    { id: "t064", date: "2026-10-12", desc: "Iuran keamanan RT", category: "tagihan", kind: "expense", amount: 118000 },
    { id: "t065", date: "2026-10-20", desc: "BPJS Kesehatan", category: "tagihan", kind: "expense", amount: 248000 },
    { id: "t066", date: "2026-10-07", desc: "Langganan streaming", category: "hiburan", kind: "expense", amount: 54000 },
    { id: "t067", date: "2026-10-11", desc: "Nonton bioskop", category: "hiburan", kind: "expense", amount: 220000 },
    { id: "t068", date: "2026-10-16", desc: "Main playground anak", category: "hiburan", kind: "expense", amount: 150000 },
    { id: "t069", date: "2026-10-22", desc: "Langganan musik", category: "hiburan", kind: "expense", amount: 59000 },
    { id: "t070", date: "2026-10-24", desc: "Beli buku cerita anak", category: "hiburan", kind: "expense", amount: 127000 },
    { id: "t071", date: "2026-10-06", desc: "Vitamin dan obat", category: "kesehatan", kind: "expense", amount: 180000 },
    { id: "t072", date: "2026-10-14", desc: "Periksa dokter anak", category: "kesehatan", kind: "expense", amount: 360000 },
    { id: "t073", date: "2026-10-03", desc: "SPP sekolah anak", category: "pendidikan", kind: "expense", amount: 550000 },
    { id: "t074", date: "2026-10-09", desc: "Buku dan alat tulis", category: "pendidikan", kind: "expense", amount: 220000 },
    { id: "t075", date: "2026-10-17", desc: "Les renang anak", category: "pendidikan", kind: "expense", amount: 150000 },
    { id: "t076", date: "2026-10-01", desc: "Pindah ke tabungan", category: "tabungan", kind: "expense", amount: 1000000 },
    { id: "t077", date: "2026-10-15", desc: "Pindah ke dana darurat", category: "tabungan", kind: "expense", amount: 800000 },
    /* ---- Oktober 2026: pemasukan ---- */
    { id: "t078", date: "2026-10-01", desc: "Gaji Andi Mahendra", category: "pemasukan", kind: "income", amount: 8500000 },
    { id: "t079", date: "2026-10-01", desc: "Gaji Sari Mahendra", category: "pemasukan", kind: "income", amount: 4200000 },
    { id: "t080", date: "2026-10-15", desc: "Usaha sampingan jualan online", category: "pemasukan", kind: "income", amount: 1050000 },
    { id: "t081", date: "2026-10-25", desc: "Bunga tabungan", category: "pemasukan", kind: "income", amount: 100000 }
  ]
};
