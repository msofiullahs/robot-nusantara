# 🤖 Petualangan Robot Nusantara

Game edukasi untuk anak-anak Indonesia — belajar **coding** sambil belajar **geografi Nusantara**!

## 🎮 Tentang Game

Anak mengarahkan robot menjelajahi peta Indonesia dengan menyusun blok perintah (maju, belok, lompat). Setiap level adalah provinsi berbeda dengan tantangan unik.

## 🗂️ Struktur Project (Modular)

```
petualangan-robot-nusantara/
├── src/
│   ├── constants/           # Konfigurasi & tema
│   │   ├── gameConstants.js # Perintah, tile types, arah
│   │   ├── theme.js         # Warna, font, animasi
│   │   └── index.js         # Barrel export
│   │
│   ├── data/
│   │   └── levels.js        # Data 8 level provinsi
│   │
│   ├── utils/
│   │   └── gameEngine.js    # Pure logic: validasi, simulasi, kalkulasi
│   │
│   ├── hooks/
│   │   └── useGameState.js  # State management & command execution
│   │
│   ├── components/          # UI building blocks
│   │   ├── RobotSprite.jsx  # Karakter robot animasi
│   │   ├── GameGrid.jsx     # Grid peta level
│   │   ├── CommandBlock.jsx # Blok perintah individual
│   │   ├── CommandPalette.jsx # Palette perintah tersedia
│   │   ├── MessageBanner.jsx # Notifikasi sukses/error
│   │   ├── FunFactCard.jsx  # Kartu fakta geografi
│   │   ├── ScreenWrapper.jsx # Layout wrapper
│   │   └── index.js         # Barrel export
│   │
│   ├── screens/             # Halaman-halaman utama
│   │   ├── HomeScreen.jsx   # Splash / menu utama
│   │   ├── LevelsScreen.jsx # Peta pemilihan level
│   │   ├── GameScreen.jsx   # Gameplay utama
│   │   ├── CompleteScreen.jsx # Layar kemenangan
│   │   └── index.js         # Barrel export
│   │
│   └── App.jsx              # Entry point & screen router
│
├── petualangan-robot-nusantara.jsx  # Single-file artifact (playable)
└── README.md
```

## 🧩 Arsitektur Modular

| Layer | Tanggung Jawab |
|-------|---------------|
| **constants/** | Konfigurasi game (tile, commands, theme tokens) |
| **data/** | Level data (grid, provinsi, fakta) — mudah ditambah level baru |
| **utils/** | Pure functions game engine — testable tanpa UI |
| **hooks/** | State management React — bridging logic & UI |
| **components/** | Reusable UI blocks — composable & independent |
| **screens/** | Full page compositions — each screen self-contained |

## 🗺️ Level Provinsi

| # | Provinsi | Tantangan | Perintah |
|---|----------|-----------|----------|
| 1 | Jawa Barat | Sawah & gunung | Maju, Belok |
| 2 | Kalimantan Tengah | Sungai Kahayan | + Lompat |
| 3 | Bali | Maze pura | Maju, Belok |
| 4 | Papua | Pegunungan + sungai | Semua |
| 5 | Sulawesi Selatan | Tongkonan zigzag | Semua |
| 6 | Sumatera Barat | Ngarai Sianok | Semua |
| 7 | NTT | Pulau Komodo | Semua |
| 8 | Yogyakarta | Candi Borobudur | Semua |

## 🚀 Cara Menambah Level Baru

Edit `src/data/levels.js` dan tambahkan object baru:

```js
{
  id: 9,
  province: "Nama Provinsi",
  title: "Judul Level",
  subtitle: "Level 9 — Difficulty",
  icon: "🌋",
  description: "Deskripsi tantangan...",
  funFact: "Fakta menarik...",
  gridSize: { cols: 7, rows: 6 },
  start: { x: 0, y: 5, dir: 1 },
  goal: { x: 6, y: 0 },
  maxCommands: 16,
  optimalMoves: 12,
  grid: [ /* 2D array */ ],
  availableCommands: ["maju", "kiri", "kanan", "lompat"],
  hint: "Petunjuk...",
}
```

### Tile Types
- `0` 🟩 Tanah (walkable)
- `1` 🌊 Air (hanya jumpable)
- `2` 🏔️ Gunung (blocked)
- `3` 🌳 Hutan (walkable)
- `4` ⭐ Tujuan
- `5` 🏠 Start
- `6` 🌾 Sawah (walkable)
- `7` 🏛️ Candi (blocked)
- `8` 🌴 Kelapa (walkable)

## 🛠️ Konversi ke React Native

Struktur ini dirancang agar mudah dikonversi ke React Native:

1. Ganti `<div>` → `<View>`, `<span>` → `<Text>`, `<button>` → `<TouchableOpacity>`
2. Ganti `style={{}}` inline → `StyleSheet.create()`
3. Hook `useGameState` bisa digunakan langsung tanpa modifikasi
4. `utils/gameEngine.js` 100% portable (pure JS)
5. `data/levels.js` & `constants/` 100% portable

## 📄 Lisensi

Educational project — Bebas digunakan untuk keperluan edukasi anak Indonesia 🇮🇩
