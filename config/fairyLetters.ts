import { LessonItem } from '../types/index';

export const FAIRY_LETTERS_DATA: LessonItem[] = [
  {
    id: 'letter_a',
    name: 'A',
    title: 'Amos the Amiable Astronaut',
    virtueFocus: 'Kindness to invite others onto our interstellar crew!',
    storyNodes: [
      {
        text: "Hi friend! Space Fairy here. Today, let's use our KINDNESS to explore the universe of words!",
        audioKey: 'audio/fairy/intro_a_01.mp3',
        expression: 'excited'
      },
      {
        text: "Meet Amos the Astronaut. He always says 'Always be kind!' and shares his space fruit.",
        audioKey: 'audio/fairy/a_story_02.mp3',
        expression: 'encouraging'
      }
    ],
    activity: {
      id: 'act_letter_a',
      type: 'identify',
      promptText: 'Can you tap the letter A to wave hello to Amos?',
      targetId: 'A',
      options: ['B', 'A', 'C']
    },
    rewardAsset: '/assets/rewards/star-bronze.webp'
  },
  {
    id: 'letter_b',
    name: 'B',
    title: 'Bella the Benevolent Butterfly',
    virtueFocus: 'Kindness to uplift friends when their wings feel heavy.',
    storyNodes: [
      {
        text: "Look! Bella the Butterfly is fluttering by. She loves bringing bright smiles to dark stars.",
        audioKey: 'audio/fairy/b_story_01.mp3',
        expression: 'excited'
      }
    ],
    activity: {
      id: 'act_letter_b',
      type: 'identify',
      promptText: 'Find the letter B so Bella can land safely!',
      targetId: 'B',
      options: ['D', 'P', 'B']
    },
    rewardAsset: '/assets/rewards/star-bronze.webp'
  },
  {
    id: 'letter_c',
    name: 'C',
    title: 'Cosmo the Caring Comet',
    virtueFocus: 'Kindness to share warm stardust with chilly planets.',
    storyNodes: [
      {
        text: "Brrr! That moon looks cold. Cosmo the Caring Comet uses his glow to warm up his neighbors.",
        audioKey: 'audio/fairy/c_story_01.mp3',
        expression: 'curious'
      }
    ],
    activity: {
      id: 'act_letter_c',
      type: 'identify',
      promptText: 'Tap the letter C to help Cosmo light up the sky!',
      targetId: 'C',
      options: ['C', 'O', 'G']
    },
    rewardAsset: '/assets/rewards/star-bronze.webp'
  }
  // Data array extends identically from D through Z...
];
