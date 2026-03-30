// ============================================
// GAME CONSTANTS
// Petualangan Robot Nusantara
// ============================================

export const CELL_SIZE = 48;

// Direction vectors: UP=0, RIGHT=1, DOWN=2, LEFT=3
export const DIRECTIONS = [
  { dx: 0, dy: -1 }, // UP (0)
  { dx: 1, dy: 0 },  // RIGHT (1)
  { dx: 0, dy: 1 },  // DOWN (2)
  { dx: -1, dy: 0 }, // LEFT (3)
];

export const DIR_ARROWS = ["fa-arrow-up", "fa-arrow-right", "fa-arrow-down", "fa-arrow-left"];
export const DIR_NAMES = ["Utara", "Timur", "Selatan", "Barat"];

// Command definitions
export const COMMANDS = [
  {
    id: "maju",
    label: "Maju",
    faIcon: "fa-solid fa-arrow-up",
    color: "#22c55e",
    desc: "Bergerak 1 langkah ke depan",
  },
  {
    id: "kiri",
    label: "Belok Kiri",
    faIcon: "fa-solid fa-rotate-left",
    color: "#3b82f6",
    desc: "Putar ke kiri",
  },
  {
    id: "kanan",
    label: "Belok Kanan",
    faIcon: "fa-solid fa-rotate-right",
    color: "#8b5cf6",
    desc: "Putar ke kanan",
  },
  {
    id: "lompat",
    label: "Lompat",
    faIcon: "fa-solid fa-forward-step",
    color: "#f59e0b",
    desc: "Lompat 2 langkah ke depan",
  },
];

// Tile type definitions
// Tiles with `image` will render <img> instead of emoji in the grid
import fieldsImg from "../assets/fields.png";
import templeImg from "../assets/temple.png";
import mountainImg from "../assets/mountain.png";
import palmTreeImg from "../assets/palm-tree.png";
import forestImg from "../assets/forest.png";
import orangutanImg from "../assets/orangutan.png";
import komodoImg from "../assets/komodo.png";
import seaImg from "../assets/sea.png";
import finishImg from "../assets/finish.png";

export const TILE_TYPES = {
  0: { emoji: "🟩", label: "Tanah", walkable: true, jumpable: true },
  1: { emoji: "🌊", label: "Air", walkable: false, jumpable: false, image: seaImg },
  2: { emoji: "🏔️", label: "Gunung", walkable: false, jumpable: false, image: mountainImg },
  3: { emoji: "🌳", label: "Hutan", walkable: true, jumpable: true, image: forestImg },
  4: { emoji: "⭐", label: "Tujuan", walkable: true, jumpable: true, image: finishImg },
  5: { emoji: "🏠", label: "Start", walkable: true, jumpable: true },
  6: { emoji: "🌾", label: "Sawah", walkable: true, jumpable: true, image: fieldsImg },
  7: { emoji: "🏛️", label: "Candi", walkable: false, jumpable: false, image: templeImg },
  8: { emoji: "🌴", label: "Kelapa", walkable: true, jumpable: true, image: palmTreeImg },
  9: { emoji: "🦧", label: "Orangutan", walkable: false, jumpable: false, image: orangutanImg },
  10: { emoji: "🦎", label: "Komodo", walkable: false, jumpable: false, image: komodoImg },
};

// Tile background colors for rendering
export const TILE_COLORS = {
  0: "#86efac",
  1: "#7dd3fc",
  2: "#a8a29e",
  3: "#4ade80",
  4: "#fde047",
  5: "#93c5fd",
  6: "#d9f99d",
  7: "#fdba74",
  8: "#86efac",
  9: "#a3e635",
  10: "#d4d4d4",
};

// Animation timing (ms)
export const ANIMATION = {
  MOVE_DELAY: 400,
  TURN_DELAY: 350,
  JUMP_START: 200,
  JUMP_END: 300,
  STEP_GAP: 100,
  INITIAL_PAUSE: 400,
};

// Legend items for display — [label, image] using imported assets
import robotImg from "../assets/robot.png";
import jogloImg from "../assets/joglo.png";
import tropicalFishImg from "../assets/tropical-fish.png";
import statueImg from "../assets/statue.png";
import turtleImg from "../assets/turtle.png";
import sailboatImg from "../assets/sailboat.png";
import mosqueImg from "../assets/mosque.png";
import lakeImg from "../assets/lake.png";
import castleImg from "../assets/castle.png";
import islandImg from "../assets/island.png";
import rafflesiaImg from "../assets/rafflesia.png";
import bridgeImg from "../assets/bridge.png";
import elephantImg from "../assets/elephant.png";
import stoneImg from "../assets/stone.png";
import rhinoImg from "../assets/rhino.png";
import cityImg from "../assets/city.png";
import coconutImg from "../assets/coconut.png";
import whaleImg from "../assets/whale.png";
import cendrawasihImg from "../assets/cendrawasih.png";
import canoeImg from "../assets/canoe.png";
import clownFishImg from "../assets/clown-fish.png";

export const LEGEND_ITEMS = [
  ["Robot", robotImg],
  ["Tujuan", finishImg],
  ["Air", seaImg],
  ["Gunung", mountainImg],
  ["Candi", templeImg],
];

// Emoji → image mapping for level icons
export const ICON_IMAGES = {
  "🏛️": templeImg,
  "🛕": templeImg,
  "🏔️": mountainImg,
  "⛰️": mountainImg,
  "🌋": mountainImg,
  "🌳": forestImg,
  "🌴": palmTreeImg,
  "🌾": fieldsImg,
  "🌊": seaImg,
  "🦎": komodoImg,
  "🦧": orangutanImg,
  "🏡": jogloImg,
  "🐠": tropicalFishImg,
  "🗿": statueImg,
  "🐢": turtleImg,
  "⛵": sailboatImg,
  "🕌": mosqueImg,
  "🏞️": lakeImg,
  "🏰": castleImg,
  "🏝️": islandImg,
  "🌺": rafflesiaImg,
  "🌉": bridgeImg,
  "🐘": elephantImg,
  "🪨": stoneImg,
  "🦏": rhinoImg,
  "🏙️": cityImg,
  "🥥": coconutImg,
  "🐋": whaleImg,
  "🦅": cendrawasihImg,
  "🛶": canoeImg,
  "🐟": clownFishImg,
};
