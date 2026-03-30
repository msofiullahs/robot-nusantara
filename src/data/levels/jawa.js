// ============================================
// JAWA — 6 Provinsi
// Jawa Barat, Banten, DKI Jakarta,
// Jawa Tengah, Yogyakarta, Jawa Timur
// ============================================

const JAWA = [
  {
    id: 1,
    province: "Jawa Barat",
    title: "Lembah Bandung",
    subtitle: "Level 1 — Pemula",
    icon: "🌾",
    description:
      "Bantu Robot melewati sawah menuju kota Bandung! Pelajari perintah dasar: Maju dan Belok.",
    funFact:
      "Jawa Barat terkenal dengan keindahan alam seperti Tangkuban Perahu dan budaya Sunda yang kaya. Bandung dijuluki 'Paris van Java'!",
    knowledge: [
      "🏔️ Tangkuban Perahu artinya 'perahu terbalik' — berasal dari legenda Sangkuriang!",
      "🎵 Angklung adalah alat musik bambu khas Sunda yang diakui UNESCO sebagai warisan budaya dunia.",
      "🍵 Bandung dulunya tempat peristirahatan Belanda karena udaranya sejuk, makanya banyak bangunan tua bergaya Eropa.",
    ],
    gridSize: { cols: 5, rows: 5 },
    start: { x: 0, y: 4, dir: 0 },
    goal: { x: 4, y: 0 },
    maxCommands: 13,
    optimalMoves: 9,
    grid: [
      [0, 0, 3, 0, 4],
      [0, 2, 3, 0, 0],
      [0, 2, 0, 0, 2],
      [0, 0, 0, 2, 2],
      [5, 0, 2, 0, 0],
    ],
    availableCommands: ["maju", "kiri", "kanan"],
    hint: "Coba: Maju 4x, lalu Belok Kanan, lalu Maju 4x!",
  },
  {
    id: 18,
    province: "Banten",
    title: "Ujung Kulon",
    subtitle: "Level 18 — Sedang",
    icon: "🦏",
    description:
      "Menuju Taman Nasional Ujung Kulon! Habitat terakhir badak Jawa yang langka!",
    funFact:
      "Ujung Kulon adalah habitat terakhir badak Jawa (Rhinoceros sondaicus) dengan populasi sekitar 80 ekor. Ini adalah salah satu hewan terlangka di dunia!",
    knowledge: [
      "🦏 Badak Jawa punya satu cula dan sangat pemalu — jarang terlihat manusia!",
      "🌊 Banten pernah menjadi kerajaan Islam besar yang berdagang rempah dengan Eropa sejak abad ke-16.",
      "🏖️ Selat Sunda memisahkan Jawa dan Sumatera, dan Anak Krakatau masih aktif di tengahnya!",
    ],
    gridSize: { cols: 6, rows: 6 },
    start: { x: 0, y: 5, dir: 0 },
    goal: { x: 5, y: 0 },
    maxCommands: 13,
    optimalMoves: 9,
    grid: [
      [3, 3, 0, 0, 3, 4],
      [3, 0, 0, 3, 3, 0],
      [0, 0, 3, 0, 0, 0],
      [1, 0, 0, 0, 3, 0],
      [1, 1, 0, 3, 0, 0],
      [5, 0, 0, 0, 0, 1],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Naik ke utara melalui hutan, hindari air di barat!",
  },
  {
    id: 19,
    province: "DKI Jakarta",
    title: "Monas",
    subtitle: "Level 19 — Mudah",
    icon: "🏙️",
    description:
      "Navigasi melewati gedung-gedung kota Jakarta menuju Monumen Nasional!",
    funFact:
      "Monas setinggi 132 meter adalah simbol kemerdekaan Indonesia. Lidah api di puncaknya dilapisi 35 kg emas! Jakarta adalah ibu kota Indonesia sejak 1945.",
    knowledge: [
      "🏗️ Monas dirancang oleh arsitek Soedarsono dan diresmikan tahun 1975 oleh Presiden Soeharto.",
      "🏛️ Di dalam Monas ada Museum Sejarah Nasional dengan diorama perjuangan kemerdekaan Indonesia.",
      "🌆 Jakarta dulunya bernama Batavia saat dijajah Belanda, dan sebelum itu bernama Jayakarta!",
    ],
    gridSize: { cols: 5, rows: 5 },
    start: { x: 0, y: 4, dir: 1 },
    goal: { x: 2, y: 2 },
    maxCommands: 9,
    optimalMoves: 5,
    grid: [
      [7, 7, 7, 7, 7],
      [7, 0, 0, 0, 7],
      [7, 0, 4, 0, 7],
      [7, 0, 0, 0, 7],
      [5, 0, 0, 0, 7],
    ],
    availableCommands: ["maju", "kiri", "kanan"],
    hint: "Maju ke kanan lalu belok ke atas menuju Monas di tengah!",
  },
  {
    id: 20,
    province: "Jawa Tengah",
    title: "Candi Prambanan",
    subtitle: "Level 20 — Sulit",
    icon: "🛕",
    description:
      "Jelajahi kompleks Candi Prambanan! Hindari reruntuhan candi menuju candi utama!",
    funFact:
      "Candi Prambanan adalah candi Hindu terbesar di Indonesia, dibangun abad ke-9 Masehi. Cerita Ramayana diukir di panel reliefnya yang indah!",
    knowledge: [
      "🛕 Prambanan punya 240 candi! Tiga candi utama didedikasikan untuk Brahma, Wisnu, dan Siwa.",
      "📖 Legenda Roro Jonggrang menceritakan putri yang mengutuk Bandung Bondowoso — candi ke-1000 berubah jadi batu!",
      "🌙 Setiap bulan purnama diadakan pertunjukan Sendratari Ramayana di depan Candi Prambanan.",
    ],
    gridSize: { cols: 7, rows: 6 },
    start: { x: 0, y: 5, dir: 0 },
    goal: { x: 3, y: 0 },
    maxCommands: 18,
    optimalMoves: 14,
    grid: [
      [7, 0, 0, 4, 0, 0, 7],
      [0, 0, 7, 0, 7, 0, 0],
      [0, 7, 0, 0, 0, 7, 0],
      [0, 0, 0, 7, 0, 0, 0],
      [7, 0, 7, 0, 7, 0, 7],
      [5, 0, 0, 0, 0, 0, 0],
    ],
    availableCommands: ["maju", "kiri", "kanan"],
    hint: "Navigasi di antara candi-candi kecil menuju candi utama di tengah atas!",
  },
  {
    id: 8,
    province: "Yogyakarta",
    title: "Candi Borobudur",
    subtitle: "Level 8 — Expert",
    icon: "🛕",
    description:
      "Jelajahi kompleks Candi Borobudur! Navigasi melewati relief dan stupa menuju puncak candi!",
    funFact:
      "Candi Borobudur adalah candi Buddha terbesar di dunia, dibangun abad ke-9 Masehi. Memiliki 2.672 panel relief dan 504 arca Buddha!",
    knowledge: [
      "🏗️ Borobudur dibangun TANPA perekat — batu-batunya disusun seperti Lego raksasa!",
      "🔔 Ada 72 stupa berlubang di tingkat atas, masing-masing berisi patung Buddha di dalamnya.",
      "🌋 Borobudur terkubur abu vulkanik dan hutan selama ratusan tahun sebelum ditemukan kembali tahun 1814!",
    ],
    gridSize: { cols: 8, rows: 7 },
    start: { x: 0, y: 6, dir: 0 },
    goal: { x: 4, y: 0 },
    maxCommands: 12,
    optimalMoves: 8,
    grid: [
      [7, 7, 0, 0, 4, 0, 0, 7],
      [7, 0, 0, 7, 0, 7, 0, 7],
      [0, 0, 7, 7, 0, 7, 0, 0],
      [0, 7, 0, 0, 0, 0, 7, 0],
      [0, 7, 0, 7, 7, 0, 7, 0],
      [0, 0, 0, 0, 7, 0, 0, 0],
      [5, 0, 7, 0, 0, 0, 7, 0],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Stupa (🏛️) ada di mana-mana! Cari jalur spiral menuju puncak!",
  },
  {
    id: 21,
    province: "Jawa Timur",
    title: "Kawah Ijen",
    subtitle: "Level 21 — Sulit",
    icon: "🌋",
    description:
      "Mendaki Kawah Ijen dan lihat api biru yang legendaris! Melewati medan vulkanik!",
    funFact:
      "Kawah Ijen terkenal dengan fenomena api biru (blue fire) yang hanya ada di dua tempat di dunia. Penambang belerang masih bekerja secara tradisional di sini!",
    knowledge: [
      "🔵 Api biru di Kawah Ijen berasal dari gas belerang yang terbakar — bisa dilihat saat malam hari!",
      "⚖️ Penambang belerang mengangkut 70-80 kg belerang naik-turun kawah setiap hari — pahlawan tanpa tanda jasa!",
      "🌊 Danau kawah Ijen adalah danau asam terbesar di dunia dengan pH mendekati 0 — sangat asam!",
    ],
    gridSize: { cols: 7, rows: 6 },
    start: { x: 0, y: 5, dir: 0 },
    goal: { x: 3, y: 0 },
    maxCommands: 11,
    optimalMoves: 7,
    grid: [
      [2, 2, 0, 4, 0, 2, 2],
      [2, 0, 0, 0, 0, 0, 2],
      [0, 0, 2, 1, 2, 0, 0],
      [0, 2, 0, 0, 0, 2, 0],
      [0, 0, 0, 2, 0, 0, 0],
      [5, 0, 2, 0, 2, 0, 0],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Naik ke atas lewat celah gunung — kawah belerang ada di puncak!",
  },
];

export default JAWA;
