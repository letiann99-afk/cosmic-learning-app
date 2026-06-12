import { LessonItem } from '../../types/cosmic';

export const ASTRO_SHAPES_DATA: LessonItem[] = [
  {
    id: 'circle',
    name: 'Circle',
    title: 'Cleo the Courageous Circle',
    virtueFocus: 'Courage to roll into unknown space horizons!',
    storyNodes: [
      {
        text: "Hi Explorer! Let's use our COURAGE to explore the deep cosmic caves today!",
        audioKey: 'audio/astro/intro_circle_01.mp3',
        expression: 'excited'
      },
      {
        text: "Look! It's Cleo the Circle. Cleo is never afraid to roll down dark paths to rescue lost space probes.",
        audioKey: 'audio/astro/circle_story_02.mp3',
        expression: 'curious'
      }
    ],
    activity: {
      id: 'act_circle_find',
      type: 'identify',
      promptText: 'Can you tap your cosmic scanner to find Cleo the Circle?',
      targetId: 'circle',
      options: ['triangle', 'circle', 'square']
    },
    rewardAsset: '/assets/rewards/star-bronze.webp'
  },
  {
    id: 'square',
    name: 'Square',
    title: 'Sammy the Strong Square',
    virtueFocus: 'Courage to stand firm and block incoming solar winds!',
    storyNodes: [
      {
        text: "Wow! Solar winds are picking up. It takes true courage to stay rooted right here.",
        audioKey: 'audio/astro/square_story_01.mp3',
        expression: 'excited'
      }
    ],
    activity: {
      id: 'act_square_find',
      type: 'identify',
      promptText: 'Find Sammy the Square so we can build our space shield!',
      targetId: 'square',
      options: ['square', 'oval', 'heart']
    },
    rewardAsset: '/assets/rewards/star-bronze.webp'
  },
  {
    id: 'triangle',
    name: 'Triangle',
    title: 'Trixie the Trailblazing Triangle',
    virtueFocus: 'Courage to point the path forward into unexplored stars!',
    storyNodes: [
      {
        text: "Trixie the Triangle points straight ahead. She leads the way, even when the galaxy feels a bit dark.",
        audioKey: 'audio/astro/triangle_story_01.mp3',
        expression: 'excited'
      }
    ],
    activity: {
      id: 'act_triangle_find',
      type: 'identify',
      promptText: 'Which shape matches Trixie the pointing Triangle?',
      targetId: 'triangle',
      options: ['circle', 'rectangle', 'triangle']
    },
    rewardAsset: '/assets/rewards/star-bronze.webp'
  },
  {
    id: 'rectangle',
    name: 'Rectangle',
    title: 'Reggie the Rescue Rectangle',
    virtueFocus: 'Courage to stretch out wide as an emergency space bridge!',
    storyNodes: [
      {
        text: "A meteor cracked the path! Reggie the Rectangle safely stretches out to help us cross.",
        audioKey: 'audio/astro/rectangle_story_01.mp3',
        expression: 'curious'
      }
    ],
    activity: {
      id: 'act_rectangle_find',
      type: 'identify',
      promptText: 'Find the long Rectangle bridge so we can safely cross!',
      targetId: 'rectangle',
      options: ['rectangle', 'square', 'diamond']
    },
    rewardAsset: '/assets/rewards/star-silver.webp'
  },
  {
    id: 'oval',
    name: 'Oval',
    title: 'Ollie the Orbiting Oval',
    virtueFocus: 'Courage to coast far from home out into deep orbit!',
    storyNodes: [
      {
        text: "Ollie the Oval loops way past the safe moon, knowing he has the navigation skill to come home.",
        audioKey: 'audio/astro/oval_story_01.mp3',
        expression: 'excited'
      }
    ],
    activity: {
      id: 'act_oval_find',
      type: 'identify',
      promptText: 'Can you spotlight Ollie the Orbiting Oval among the round debris?',
      targetId: 'oval',
      options: ['circle', 'oval', 'star']
    },
    rewardAsset: '/assets/rewards/star-silver.webp'
  },
  {
    id: 'star',
    name: 'Star',
    title: 'Stella the Shining Star',
    virtueFocus: 'Courage to beam your own bright light when everything is dark!',
    storyNodes: [
      {
        text: "When total cosmic darkness hits, Stella shines. True courage always glows from within!",
        audioKey: 'audio/astro/star_story_01.mp3',
        expression: 'celebrating'
      }
    ],
    activity: {
      id: 'act_star_find',
      type: 'identify',
      promptText: 'Touch the bright Star to power up our navigation map!',
      targetId: 'star',
      options: ['heart', 'triangle', 'star']
    },
    rewardAsset: '/assets/rewards/star-silver.webp'
  },
  {
    id: 'heart',
    name: 'Heart',
    title: 'Harvey the Brave Heart',
    virtueFocus: 'Courage to protect and care for every alien lifeform we find!',
    storyNodes: [
      {
        text: "Harvey reminds us that being truly brave means keeping a soft, caring heart for others.",
        audioKey: 'audio/astro/heart_story_01.mp3',
        expression: 'encouraging'
      }
    ],
    activity: {
      id: 'act_heart_find',
      type: 'identify',
      promptText: 'Where is Harvey the Heart keeping his warm space glow?',
      targetId: 'heart',
      options: ['heart', 'oval', 'square']
    },
    rewardAsset: '/assets/rewards/star-gold.webp'
  },
  {
    id: 'diamond',
    name: 'Diamond',
    title: 'Dani the Dazzling Diamond',
    virtueFocus: 'Courage to hold up under cosmic pressure and shine!',
    storyNodes: [
      {
        text: "Deep under the gravity crystal fields, Dani sparkles. True diamonds grow stronger under pressure!",
        audioKey: 'audio/astro/diamond_story_01.mp3',
        expression: 'excited'
      }
    ],
    activity: {
      id: 'act_diamond_find',
      type: 'identify',
      promptText: 'Find the sparkling Diamond to complete our ultimate constellation!',
      targetId: 'diamond',
      options: ['square', 'diamond', 'rectangle']
    },
    rewardAsset: '/assets/rewards/star-gold.webp'
  }
];

export const astroShapes = [
  {
    id: 1,
    name: "Circle Planet",
    symbol: "●",
    type: "circle",
  },
  {
    id: 2,
    name: "Triangle Starship",
    symbol: "▲",
    type: "triangle",
  },
  {
    id: 3,
    name: "Square Base",
    symbol: "■",
    type: "square",
  },
];

export default astroShapes;