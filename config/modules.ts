import { ModuleConfig } from '../types/cosmic';

export const HUB_MODULES: ModuleConfig[] = [
  {
    id: 'letters_reading',
    title: 'Letters & Reading',
    immersiveTitle: "Space Fairy's Alphabet Journey",
    guideId: 'space_fairy',
    status: 'active',
    route: '/modules/letters-reading'
  },
  {
    id: 'numbers_counting',
    title: 'Numbers & Counting',
    immersiveTitle: "Captain's Counting Mission",
    guideId: 'captain',
    status: 'active',
    route: '/modules/numbers-counting'
  },
  {
    id: 'shapes_colors',
    title: 'Shapes & Colors',
    immersiveTitle: "Astro Explorer's Shape Adventure",
    guideId: 'astro_explorer',
    status: 'active',
    route: '/modules/shapes-colors'
  },
  {
    id: 'feelings_kindness',
    title: 'Feelings & Kindness',
    immersiveTitle: "Purple Panther's Empathy Quest",
    guideId: 'purple_panther',
    status: 'active',
    route: '/modules/feelings-kindness'
  },
  // --- FUTURE MODULES ---
  {
    id: 'position_words',
    title: 'Position Words',
    immersiveTitle: "Space Fairy's Position Quest",
    guideId: 'space_fairy',
    status: 'future',
    route: '/modules/position-words'
  },
  {
    id: 'matching',
    title: 'Matching',
    immersiveTitle: "Astro Explorer's Match Lab",
    guideId: 'astro_explorer',
    status: 'future',
    route: '/modules/matching'
  },
  {
    id: 'patterns',
    title: 'Patterns',
    immersiveTitle: "Captain's Pattern Matrix",
    guideId: 'captain',
    status: 'future',
    route: '/modules/patterns'
  },
  {
    id: 'science',
    title: 'Science',
    immersiveTitle: "Cosmic Discovery Lab",
    guideId: 'astro_explorer',
    status: 'future',
    route: '/modules/science'
  },
  {
    id: 'reviews',
    title: 'Reviews',
    immersiveTitle: "Star Queen's Grand Review",
    guideId: 'star_queen',
    status: 'future',
    route: '/modules/reviews'
  }
];