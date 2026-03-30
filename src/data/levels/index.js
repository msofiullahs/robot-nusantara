// ============================================
// LEVELS AGGREGATOR
// Menggabungkan semua level dari setiap pulau
// ============================================

import SUMATERA from "./sumatera";
import JAWA from "./jawa";
import KALIMANTAN from "./kalimantan";
import SULAWESI from "./sulawesi";
import BALI_NUSA_TENGGARA from "./baliNusaTenggara";
import MALUKU_PAPUA from "./malukuPapua";

// Gabungkan semua level dan urutkan berdasarkan id
const LEVELS = [
  ...SUMATERA,
  ...JAWA,
  ...KALIMANTAN,
  ...SULAWESI,
  ...BALI_NUSA_TENGGARA,
  ...MALUKU_PAPUA,
].sort((a, b) => a.id - b.id);

// Metadata pulau untuk navigasi di LevelsScreen
export const ISLANDS = [
  { name: "Sumatera", ids: SUMATERA.map((l) => l.id) },
  { name: "Jawa", ids: JAWA.map((l) => l.id) },
  { name: "Kalimantan", ids: KALIMANTAN.map((l) => l.id) },
  { name: "Sulawesi", ids: SULAWESI.map((l) => l.id) },
  { name: "Bali & Nusa Tenggara", ids: BALI_NUSA_TENGGARA.map((l) => l.id) },
  { name: "Maluku & Papua", ids: MALUKU_PAPUA.map((l) => l.id) },
];

export default LEVELS;

export const getLevelById = (id) => LEVELS.find((l) => l.id === id);

export const getNextLevel = (currentId) =>
  LEVELS.find((l) => l.id === currentId + 1) || null;

export const TOTAL_LEVELS = LEVELS.length;

export const MAX_STARS = LEVELS.length * 3;
