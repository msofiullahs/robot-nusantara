// ============================================
// BALI & NUSA TENGGARA — 3 Provinsi
// Bali, Nusa Tenggara Timur,
// Nusa Tenggara Barat
// ============================================

const BALI_NUSA_TENGGARA = [
  {
    id: 3,
    province: "Bali",
    title: "Pura Besakih",
    subtitle: "Level 3 — Sedang",
    icon: "🏛️",
    description:
      "Jelajahi jalan menuju Pura Besakih melewati sawah terasering dan pura-pura kecil!",
    funFact:
      "Bali dikenal sebagai 'Pulau Dewata'. Pura Besakih adalah pura terbesar dan paling suci di Bali, terletak di lereng Gunung Agung!",
    knowledge: [
      "🌾 Sistem irigasi sawah Bali disebut 'Subak' — diakui UNESCO sebagai warisan budaya dunia!",
      "💃 Tari Kecak menceritakan kisah Ramayana dan ditarikan oleh puluhan penari secara serempak.",
      "🎨 Setiap hari orang Bali membuat 'canang sari' — sesajen kecil dari bunga sebagai tanda syukur.",
    ],
    gridSize: { cols: 6, rows: 6 },
    start: { x: 0, y: 5, dir: 0 },
    goal: { x: 5, y: 0 },
    maxCommands: 17,
    optimalMoves: 13,
    grid: [
      [6, 7, 0, 0, 0, 4],
      [6, 7, 0, 7, 0, 0],
      [0, 0, 0, 7, 7, 0],
      [7, 7, 0, 0, 0, 0],
      [0, 0, 0, 7, 7, 0],
      [5, 0, 7, 0, 0, 0],
    ],
    availableCommands: ["maju", "kiri", "kanan"],
    hint: "Perhatikan posisi candi (🏛️) dan cari jalan yang terbuka!",
  },
  {
    id: 7,
    province: "Nusa Tenggara Timur",
    title: "Pulau Komodo",
    subtitle: "Level 7 — Sulit",
    icon: "🦎",
    description:
      "Petualangan ke Pulau Komodo! Hindari habitat komodo dan seberangi perairan antar pulau!",
    funFact:
      "Komodo adalah kadal terbesar di dunia, hanya ditemukan di NTT! Taman Nasional Komodo juga termasuk New 7 Wonders of Nature!",
    knowledge: [
      "🦎 Komodo bisa panjang hingga 3 meter dan beratnya 70 kg — predator puncak di pulaunya!",
      "🧬 Air liur komodo mengandung bakteri mematikan yang bisa membunuh mangsa dalam hitungan hari.",
      "🏝️ NTT punya Pulau Flores dengan Danau Kelimutu yang airnya bisa berubah-ubah warna — ajaib!",
    ],
    gridSize: { cols: 8, rows: 6 },
    start: { x: 0, y: 3, dir: 1 },
    goal: { x: 7, y: 1 },
    maxCommands: 11,
    optimalMoves: 7,
    grid: [
      [1, 1, 1, 3, 0, 1, 1, 0],
      [1, 0, 0, 3, 0, 0, 0, 4],
      [0, 0, 2, 1, 1, 0, 2, 0],
      [5, 0, 2, 1, 1, 0, 2, 0],
      [0, 0, 0, 3, 0, 0, 0, 1],
      [1, 1, 0, 3, 0, 1, 1, 1],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Gunakan Lompat untuk menyeberangi selat antar pulau kecil!",
  },
  {
    id: 31,
    province: "Nusa Tenggara Barat",
    title: "Gunung Rinjani",
    subtitle: "Level 31 — Sulit",
    icon: "🌋",
    description:
      "Mendaki Gunung Rinjani menuju Danau Segara Anak di kawahnya!",
    funFact:
      "Gunung Rinjani (3.726 m) di Lombok memiliki Danau Segara Anak di kawahnya. Suku Sasak percaya danau ini adalah tempat bersemayamnya roh suci!",
    knowledge: [
      "🌋 Gunung Rinjani adalah gunung berapi aktif tertinggi kedua di Indonesia setelah Kerinci.",
      "🧶 Suku Sasak terkenal dengan tenun ikat Lombok — kainnya dibuat dari benang yang diikat dan dicelup.",
      "🏺 Desa Banyumulek di Lombok terkenal dengan gerabah tradisional yang dibuat tanpa roda putar!",
    ],
    gridSize: { cols: 6, rows: 7 },
    start: { x: 0, y: 6, dir: 0 },
    goal: { x: 3, y: 0 },
    maxCommands: 13,
    optimalMoves: 9,
    grid: [
      [2, 2, 0, 4, 0, 2],
      [2, 0, 0, 1, 0, 0],
      [0, 0, 2, 1, 2, 0],
      [0, 2, 0, 0, 0, 0],
      [0, 0, 0, 2, 0, 2],
      [2, 0, 2, 0, 0, 0],
      [5, 0, 0, 0, 2, 2],
    ],
    availableCommands: ["maju", "kiri", "kanan", "lompat"],
    hint: "Naik melewati celah pegunungan menuju kawah danau di puncak!",
  },
];

export default BALI_NUSA_TENGGARA;
