// ============================================
// SULAWESI — 6 Provinsi
// Sulawesi Selatan, Sulawesi Utara,
// Sulawesi Tengah, Sulawesi Tenggara,
// Gorontalo, Sulawesi Barat
// ============================================

const SULAWESI = [
  {
    id: 5,
    province: "Sulawesi Selatan",
    title: "Tana Toraja",
    subtitle: "Level 5 — Sulit",
    icon: "🏡",
    description:
      "Jelajahi Tana Toraja yang penuh keindahan budaya! Navigasi melewati rumah adat Tongkonan!",
    funFact:
      "Tana Toraja terkenal dengan rumah adat Tongkonan yang berbentuk perahu dan upacara pemakaman yang unik. UNESCO menetapkannya sebagai warisan budaya!",
    knowledge: [
      "🏠 Tongkonan artinya 'tempat duduk' — rumah adat ini jadi pusat kehidupan sosial Toraja.",
      "🐃 Dalam budaya Toraja, kerbau adalah simbol kekayaan dan kehormatan keluarga.",
      "☕ Kopi Toraja tumbuh di pegunungan dan terkenal di seluruh dunia karena rasanya yang khas!",
    ],
    gridSize: { cols: 7, rows: 7 },
    start: { x: 0, y: 6, dir: 0 },
    goal: { x: 6, y: 0 },
    maxCommands: 11,
    optimalMoves: 7,
    grid: [
      [3, 2, 0, 7, 0, 0, 4],
      [3, 2, 0, 7, 0, 7, 0],
      [0, 0, 0, 0, 0, 0, 0],
      [0, 7, 7, 0, 7, 7, 0],
      [0, 0, 0, 0, 0, 0, 0],
      [7, 7, 0, 7, 7, 0, 2],
      [5, 0, 0, 0, 0, 0, 2],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Zigzag melewati Tongkonan (🏛️) — cari pola jalannya!",
  },
  {
    id: 26,
    province: "Sulawesi Utara",
    title: "Taman Laut Bunaken",
    subtitle: "Level 26 — Sulit",
    icon: "🐠",
    description:
      "Menuju Bunaken! Seberangi laut dan terumbu karang menuju taman laut terindah!",
    funFact:
      "Taman Laut Bunaken memiliki 390 spesies terumbu karang, menjadikannya salah satu surga menyelam terbaik di dunia! Berada di ujung utara Sulawesi.",
    knowledge: [
      "🐠 Bunaken punya dinding karang vertikal (wall diving) sedalam 25-50 meter — rumah bagi ribuan ikan!",
      "🌴 Manado, ibu kota Sulawesi Utara, dikelilingi gunung berapi aktif dan laut yang indah.",
      "🍽️ Masakan Manado terkenal pedas — tinutuan (bubur Manado) adalah sarapan khas yang lezat!",
    ],
    gridSize: { cols: 7, rows: 5 },
    start: { x: 0, y: 2, dir: 1 },
    goal: { x: 6, y: 2 },
    maxCommands: 8,
    optimalMoves: 4,
    grid: [
      [1, 1, 0, 1, 0, 1, 1],
      [1, 0, 0, 1, 0, 0, 1],
      [5, 0, 1, 0, 1, 0, 4],
      [1, 0, 0, 1, 0, 0, 1],
      [1, 1, 0, 1, 0, 1, 1],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Gunakan kombinasi Maju dan Lompat untuk menyeberangi laut antar daratan!",
  },
  {
    id: 27,
    province: "Sulawesi Tengah",
    title: "Lembah Bada",
    subtitle: "Level 27 — Sedang",
    icon: "🗿",
    description:
      "Jelajahi Lembah Bada dan patung megalitikum misterius!",
    funFact:
      "Lore Lindu memiliki patung megalitikum berusia ribuan tahun yang asal-usulnya masih misterius. Taman nasional ini juga habitat anoa, kerbau mini khas Sulawesi!",
    knowledge: [
      "🗿 Patung megalit di Lembah Bada ada yang tingginya 4,5 meter — siapa yang membuatnya masih misteri!",
      "🐃 Anoa adalah kerbau terkecil di dunia, tingginya hanya 70 cm — hanya ada di Sulawesi!",
      "🌿 Taman Nasional Lore Lindu juga melindungi maleo, burung unik yang mengubur telurnya di tanah panas.",
    ],
    gridSize: { cols: 6, rows: 6 },
    start: { x: 0, y: 5, dir: 0 },
    goal: { x: 5, y: 0 },
    maxCommands: 15,
    optimalMoves: 11,
    grid: [
      [3, 0, 0, 3, 0, 4],
      [0, 0, 2, 0, 0, 0],
      [0, 2, 0, 0, 2, 0],
      [0, 0, 0, 2, 0, 0],
      [0, 0, 2, 0, 0, 3],
      [5, 0, 0, 0, 3, 3],
    ],
    availableCommands: ["maju", "kiri", "kanan"],
    hint: "Zigzag ke atas menghindari gunung dan batu megalitikum!",
  },
  {
    id: 28,
    province: "Sulawesi Tenggara",
    title: "Pantai Wakatobi",
    subtitle: "Level 28 — Sulit",
    icon: "🐢",
    description:
      "Menuju Wakatobi! Lompati pulau-pulau kecil di kepulauan coral yang indah!",
    funFact:
      "Wakatobi adalah singkatan dari empat pulau: Wangi-wangi, Kaledupa, Tomia, dan Binongko. Taman Nasional Wakatobi memiliki 750 spesies terumbu karang!",
    knowledge: [
      "🐢 Wakatobi juga jadi tempat penyu bertelur — penyu hijau dan penyu sisik dilindungi di sini.",
      "🎭 Suku Bajo di Wakatobi dijuluki 'manusia laut' — mereka hidup di rumah panggung di atas air!",
      "🤿 Wakatobi termasuk dalam Segitiga Karang (Coral Triangle), pusat biodiversitas laut dunia.",
    ],
    gridSize: { cols: 8, rows: 5 },
    start: { x: 0, y: 2, dir: 1 },
    goal: { x: 7, y: 2 },
    maxCommands: 8,
    optimalMoves: 4,
    grid: [
      [1, 1, 1, 1, 1, 1, 1, 1],
      [0, 0, 1, 0, 1, 0, 1, 0],
      [5, 0, 1, 0, 1, 0, 1, 4],
      [0, 0, 1, 0, 1, 0, 1, 0],
      [1, 1, 1, 1, 1, 1, 1, 1],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Empat pulau harus dikunjungi — lompati selat di antaranya!",
  },
  {
    id: 29,
    province: "Gorontalo",
    title: "Danau Limboto",
    subtitle: "Level 29 — Sedang",
    icon: "🌾",
    description:
      "Jelajahi area Danau Limboto! Melewati persawahan dan tepi danau!",
    funFact:
      "Gorontalo terkenal dengan tradisi Tumbilatohe (festival lampion) dan Danau Limboto yang menjadi habitat burung migrasi dari Australia dan Asia!",
    knowledge: [
      "🏮 Festival Tumbilatohe dirayakan saat bulan Ramadhan — ribuan lampion menghiasi kota!",
      "🌾 Gorontalo dikenal sebagai lumbung jagung di Sulawesi — jagung jadi makanan pokok masyarakat.",
      "🐟 Danau Limboto dulunya sangat luas, tapi sekarang menyusut karena sedimentasi — perlu dijaga!",
    ],
    gridSize: { cols: 6, rows: 5 },
    start: { x: 0, y: 4, dir: 0 },
    goal: { x: 5, y: 0 },
    maxCommands: 10,
    optimalMoves: 6,
    grid: [
      [6, 0, 1, 0, 6, 4],
      [6, 0, 1, 0, 0, 6],
      [0, 0, 0, 0, 1, 0],
      [0, 1, 0, 0, 0, 0],
      [5, 0, 0, 6, 6, 0],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Naik ke utara menghindari danau, lalu ke timur!",
  },
  {
    id: 30,
    province: "Sulawesi Barat",
    title: "Pantai Mandar",
    subtitle: "Level 30 — Mudah",
    icon: "⛵",
    description:
      "Menuju pantai tradisi pelaut Mandar! Melewati perbukitan dan pesisir!",
    funFact:
      "Sulawesi Barat dihuni suku Mandar yang dikenal sebagai pelaut ulung. Kain tenun sutera Mandar sangat terkenal dan menjadi warisan budaya Indonesia!",
    knowledge: [
      "⛵ Sandeq adalah perahu layar tradisional Mandar yang bisa berlayar sangat cepat melawan arus!",
      "🧵 Kain sutera Mandar ditenun tangan oleh wanita Mandar — motifnya unik dan penuh makna.",
      "🗓️ Sulawesi Barat adalah provinsi termuda di Sulawesi, baru dibentuk tahun 2004.",
    ],
    gridSize: { cols: 6, rows: 5 },
    start: { x: 0, y: 4, dir: 0 },
    goal: { x: 5, y: 0 },
    maxCommands: 18,
    optimalMoves: 14,
    grid: [
      [0, 0, 2, 0, 0, 4],
      [2, 0, 0, 0, 2, 0],
      [0, 0, 2, 0, 0, 0],
      [0, 2, 0, 0, 2, 0],
      [5, 0, 0, 2, 0, 0],
    ],
    availableCommands: ["maju", "kiri", "kanan"],
    hint: "Zigzag ke atas melewati celah antara bukit!",
  },
];

export default SULAWESI;
