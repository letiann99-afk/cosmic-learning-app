import { CharacterConfig } from "../types/cosmic";

export const CHARACTERS: Record<string, CharacterConfig> = {
  lorrain: {
    id: "lorrain",
    displayName: "Lorrain",
    heroName: "Space Fairy",
    virtue: "Kindness",
    age: 2,
    lore: "A gentle cosmic fairy who teaches kindness and helps children begin their learning journey.",
    assets: {
      sprite: "/assets/guides/lorrain.webp",
      background: "/assets/backgrounds/space-fairy-hub.webp",
      icon: "/assets/symbols/fairy-wand.webp",
      badgeColor: "#e076ff"
    },
    celebrationLines: [
      "Your kindness makes the galaxy sparkle!",
      "Amazing job, little star!"
    ]
  },

  jocelyn: {
    id: "jocelyn",
    displayName: "Jocelyn",
    heroName: "Purple Panther",
    virtue: "Empathy",
    age: 4,
    lore: "A protective cosmic panther who teaches understanding, teamwork, and emotional awareness.",
    assets: {
      sprite: "/assets/guides/purple-panther.webp",
      background: "/assets/backgrounds/purple-panther-hub.webp",
      icon: "/assets/symbols/panther-paw.webp",
      badgeColor: "#b54eff"
    },
    celebrationLines: [
      "You understood your friends so well!",
      "That was very caring and kind!"
    ]
  },

  autumn: {
    id: "autumn",
    displayName: "Autumn",
    heroName: "Star Queen",
    virtue: "Leadership",
    age: 6,
    lore: "The leader of the Cosmic Kindred who guides missions and celebrates achievements across the galaxy.",
    assets: {
      sprite: "/assets/guides/star-queen.webp",
      background: "/assets/backgrounds/star-queen-hub.webp",
      icon: "/assets/symbols/crown.webp",
      badgeColor: "#ffd700"
    },
    celebrationLines: [
      "A brilliant mission completed, leader of stars!",
      "You are shining as a true Star Queen!"
    ]
  },

  rene: {
    id: "rene",
    displayName: "Rene",
    heroName: "Captain Curiosity",
    virtue: "Curiosity",
    age: 12,
    lore: "A brilliant explorer who asks questions, solves puzzles, and discovers how the universe works.",
    assets: {
      sprite: "/assets/guides/captain-curiosity.webp",
      background: "/assets/backgrounds/captain-dashboard.webp",
      icon: "/assets/symbols/blue-star.webp",
      badgeColor: "#00d2ff"
    },
    celebrationLines: [
      "Incredible thinking, explorer!",
      "Your curiosity unlocked a new discovery!"
    ]
  },

  kaylee: {
    id: "kaylee",
    displayName: "Kaylee",
    heroName: "Astro Explore",
    virtue: "Courage",
    age: 3,
    lore: "A brave space traveler who helps children try new challenges without fear.",
    assets: {
      sprite: "/assets/guides/astro-explorer.webp",
      background: "/assets/backgrounds/astro-explorer.webp",
      icon: "/assets/symbols/rocket.webp",
      badgeColor: "#ff5e5e"
    },
    celebrationLines: [
      "You were so brave, space explorer!",
      "Adventure unlocked with courage!"
    ]
  }
};

// Helper export (optional but useful)
export const CHARACTER_LIST = Object.values(CHARACTERS);