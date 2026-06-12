import { CHARACTERS } from "./characters";

export type WeekConfig = {
  week: number;
  title: string;
  letters: string[];
  numbers: number[];
  colors: string[];
  shapes: string[];
  positions: string[];
  heroes: string[];
};

export const WEEKS: Record<number, WeekConfig> = {
  // 🟣 WEEKS 1–5 FOUNDATION
  1: {
    week: 1,
    title: "Alpha Foundation Begins",
    letters: ["A", "B", "C", "D", "E", "F"],
    numbers: [1, 2, 3, 4],
    colors: ["red", "blue"],
    shapes: ["circle", "square"],
    positions: ["top", "bottom"],
    heroes: ["lorrain", "autumn"]
  },

  2: {
    week: 2,
    title: "Cosmic First Steps",
    letters: ["A", "B", "C", "D", "E", "F"],
    numbers: [1, 2, 3, 4],
    colors: ["red", "blue", "yellow"],
    shapes: ["circle", "square"],
    positions: ["top", "bottom", "left"],
    heroes: ["lorrain", "jocelyn", "autumn"]
  },

  3: {
    week: 3,
    title: "Pattern Discovery",
    letters: ["A", "B", "C", "D", "E", "F"],
    numbers: [1, 2, 3, 4],
    colors: ["red", "blue", "yellow", "green"],
    shapes: ["circle", "square"],
    positions: ["top", "bottom", "left", "right"],
    heroes: ["lorrain", "jocelyn", "kaylee"]
  },

  4: {
    week: 4,
    title: "Learning Through Space",
    letters: ["A", "B", "C", "D", "E", "F"],
    numbers: [1, 2, 3, 4],
    colors: ["red", "blue", "yellow", "green"],
    shapes: ["circle", "square"],
    positions: ["top", "bottom", "left", "right"],
    heroes: ["lorrain", "jocelyn", "autumn", "kaylee"]
  },

  5: {
    week: 5,
    title: "Foundation Mastery",
    letters: ["A", "B", "C", "D", "E", "F"],
    numbers: [1, 2, 3, 4],
    colors: ["red", "blue", "yellow", "green"],
    shapes: ["circle", "square"],
    positions: ["top", "bottom", "left", "right"],
    heroes: ["lorrain", "jocelyn", "autumn", "rene", "kaylee"]
  },

  // 🟡 WEEKS 6–10 EXPANSION (G–K, 5–8)
  6: {
    week: 6,
    title: "Expanding Cosmos",
    letters: ["G", "H", "I", "J", "K"],
    numbers: [5, 6, 7, 8],
    colors: ["red", "blue", "yellow", "green", "purple"],
    shapes: ["circle", "square", "triangle"],
    positions: ["top", "bottom", "left", "right"],
    heroes: ["jocelyn", "autumn", "rene"]
  },

  7: {
    week: 7,
    title: "Galactic Patterns",
    letters: ["G", "H", "I", "J", "K"],
    numbers: [5, 6, 7, 8],
    colors: ["red", "blue", "yellow", "green", "purple"],
    shapes: ["circle", "square", "triangle"],
    positions: ["top", "bottom", "left", "right"],
    heroes: ["jocelyn", "kaylee", "rene"]
  },

  // ... (I can auto-generate 8–36 for you next step)

  26: {
    week: 26,
    title: "Cosmic Celebration Review",
    letters: [],
    numbers: [],
    colors: [],
    shapes: [],
    positions: [],
    heroes: ["lorrain", "jocelyn", "autumn", "rene", "kaylee"]
  }
};