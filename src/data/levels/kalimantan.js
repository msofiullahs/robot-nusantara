// ============================================
// KALIMANTAN — 5 Provinsi
// Kalimantan Tengah, Kalimantan Barat,
// Kalimantan Selatan, Kalimantan Timur,
// Kalimantan Utara
// ============================================

const KALIMANTAN = [
  {
    id: 2,
    province: "Kalimantan Tengah",
    title: "Sungai Kahayan",
    subtitle: "Level 2 — Mudah",
    icon: "🌊",
    description:
      "Robot harus menyeberangi sungai Kahayan! Gunakan Lompat untuk melewati air.",
    funFact:
      "Kalimantan Tengah memiliki hutan hujan tropis terluas di Indonesia dan merupakan rumah bagi Orangutan Borneo yang terancam punah!",
    knowledge: [
      "🦧 Orangutan artinya 'orang hutan' dalam bahasa Melayu — mereka berbagi 97% DNA dengan manusia!",
      "🌳 Hutan Kalimantan Tengah adalah salah satu hutan tertua di dunia, berusia lebih dari 130 juta tahun!",
      "🛶 Sungai Kahayan sepanjang 600 km menjadi jalur transportasi utama masyarakat Dayak Ngaju.",
    ],
    gridSize: { cols: 6, rows: 5 },
    start: { x: 0, y: 2, dir: 1 },
    goal: { x: 5, y: 2 },
    maxCommands: 7,
    optimalMoves: 3,
    grid: [
      [3, 3, 1, 3, 3, 3],
      [3, 0, 1, 0, 0, 3],
      [5, 0, 1, 0, 0, 4],
      [3, 0, 1, 0, 0, 3],
      [3, 3, 1, 3, 3, 3],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Gunakan Lompat untuk menyeberangi sungai Kahayan!",
  },
  {
    id: 22,
    province: "Kalimantan Barat",
    title: "Sungai Kapuas",
    subtitle: "Level 22 — Sedang",
    icon: "🛶",
    description:
      "Susuri tepian Sungai Kapuas, sungai terpanjang di Indonesia!",
    funFact:
      "Sungai Kapuas sepanjang 1.143 km adalah sungai terpanjang di Indonesia. Kalimantan Barat juga terkenal dengan Tugu Khatulistiwa di Pontianak!",
    knowledge: [
      "🌍 Pontianak tepat dilalui garis Khatulistiwa — di Tugu Khatulistiwa bayangan benda bisa hilang saat equinox!",
      "🛶 Sungai Kapuas begitu panjangnya, butuh berhari-hari untuk menyusurinya dengan perahu!",
      "🎎 Kalimantan Barat punya budaya Tionghoa yang kuat — Cap Go Meh di Singkawang sangat meriah!",
    ],
    gridSize: { cols: 7, rows: 5 },
    start: { x: 0, y: 0, dir: 2 },
    goal: { x: 6, y: 4 },
    maxCommands: 10,
    optimalMoves: 6,
    grid: [
      [5, 0, 0, 1, 0, 0, 3],
      [3, 1, 0, 1, 0, 1, 3],
      [0, 0, 0, 0, 0, 0, 0],
      [3, 1, 0, 1, 0, 1, 3],
      [3, 0, 0, 1, 0, 0, 4],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Ikuti jalur tengah dan lompati sungai saat harus menyeberang!",
  },
  {
    id: 23,
    province: "Kalimantan Selatan",
    title: "Pasar Terapung",
    subtitle: "Level 23 — Sedang",
    icon: "🛶",
    description:
      "Menuju pasar terapung legendaris di Banjarmasin! Berlayar melewati kanal-kanal kota!",
    funFact:
      "Pasar terapung Lok Baintan di Banjarmasin sudah ada sejak 400 tahun lalu. Pedagang menggunakan jukung (perahu kecil) untuk berdagang di atas sungai!",
    knowledge: [
      "🛶 Pedagang di pasar terapung menjual sayur, buah, dan ikan langsung dari jukung mereka!",
      "💎 Kalimantan Selatan kaya akan berlian — Cempaka adalah lokasi penambangan intan tradisional.",
      "🏠 Rumah Banjar tradisional dibangun di atas tiang karena daerahnya sering banjir.",
    ],
    gridSize: { cols: 6, rows: 6 },
    start: { x: 0, y: 5, dir: 0 },
    goal: { x: 5, y: 0 },
    maxCommands: 11,
    optimalMoves: 7,
    grid: [
      [0, 1, 0, 1, 0, 4],
      [0, 1, 0, 1, 0, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 0, 1, 0, 1, 0],
      [0, 0, 1, 0, 1, 0],
      [5, 0, 0, 0, 0, 0],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Ikuti jalur darat dan lompati kanal-kanal di Banjarmasin!",
  },
  {
    id: 24,
    province: "Kalimantan Timur",
    title: "Hutan Kutai",
    subtitle: "Level 24 — Sulit",
    icon: "🌳",
    description:
      "Jelajahi Taman Nasional Kutai! Melewati hutan lebat dan sungai Mahakam!",
    funFact:
      "Taman Nasional Kutai di Kaltim melindungi 958 spesies tanaman dan habitat orangutan. Sungai Mahakam sepanjang 920 km adalah nadi kehidupan masyarakat Dayak!",
    knowledge: [
      "🐊 Di Sungai Mahakam hidup pesut (lumba-lumba air tawar) yang sangat langka!",
      "🏙️ Ibu Kota Nusantara (IKN) sedang dibangun di Kalimantan Timur untuk menggantikan Jakarta.",
      "🎨 Suku Dayak terkenal dengan seni tato tradisional yang penuh makna spiritual.",
    ],
    gridSize: { cols: 7, rows: 6 },
    start: { x: 0, y: 5, dir: 1 },
    goal: { x: 6, y: 0 },
    maxCommands: 11,
    optimalMoves: 7,
    grid: [
      [3, 3, 0, 1, 0, 3, 4],
      [3, 0, 0, 1, 0, 0, 0],
      [0, 0, 3, 0, 3, 0, 3],
      [0, 3, 1, 1, 0, 3, 0],
      [0, 0, 0, 0, 0, 0, 0],
      [5, 0, 3, 3, 0, 0, 3],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Maju ke timur, belok ke utara, lalu lompati Sungai Mahakam!",
  },
  {
    id: 25,
    province: "Kalimantan Utara",
    title: "Pulau Tarakan",
    subtitle: "Level 25 — Sedang",
    icon: "🐟",
    description:
      "Menuju pulau Tarakan! Melewati perairan perbatasan dan hutan bakau!",
    funFact:
      "Kalimantan Utara adalah provinsi termuda di Kalimantan (2012). Tarakan dikenal sebagai Bumi Paguntaka dan pernah menjadi lokasi pertempuran penting di Perang Dunia II!",
    knowledge: [
      "⚔️ Pertempuran Tarakan tahun 1942 dan 1945 menjadi bagian penting sejarah Perang Dunia II di Asia.",
      "🌊 Kalimantan Utara berbatasan langsung dengan Malaysia (Sabah dan Sarawak).",
      "🐵 Hutan di Kalimantan Utara menjadi habitat bekantan — monyet berhidung panjang yang unik!",
    ],
    gridSize: { cols: 6, rows: 5 },
    start: { x: 0, y: 4, dir: 0 },
    goal: { x: 5, y: 0 },
    maxCommands: 10,
    optimalMoves: 6,
    grid: [
      [3, 0, 1, 0, 0, 4],
      [0, 0, 1, 0, 2, 0],
      [0, 2, 0, 0, 0, 0],
      [0, 0, 0, 2, 0, 3],
      [5, 0, 0, 0, 0, 3],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Naik ke atas, lompati perairan, lalu ke kanan menuju Tarakan!",
  },
];

export default KALIMANTAN;
