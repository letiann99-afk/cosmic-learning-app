import { LessonItem } from '../../types/cosmic';

export const CAPTAIN_NUMBERS_DATA: LessonItem[] = [
  {
    id: 'number_1',
    name: '1',
    title: 'Odin the One-Eyed Rover',
    virtueFocus: 'Curiosity to peer closely into deep space craters!',
    storyNodes: [
      {
        text: "Aboard the dashboard, Explorer! Captain here. Let's fire up our CURIOSITY to scan for numbers!",
        audioKey: 'audio/captain/intro_01.mp3',
        expression: 'excited'
      },
      {
        text: "Look through the viewscreen! Odin the Rover is scanning the terrain all by himself.",
        audioKey: 'audio/captain/num1_story.mp3',
        expression: 'curious'
      }
    ],
    activity: {
      id: 'act_count_1',
      type: 'identify',
      promptText: 'Can you look closely and select the number 1?',
      targetId: '1',
      options: ['3', '1', '2']
    },
    rewardAsset: '/assets/rewards/star-bronze.webp'
  },
  {
    id: 'number_2',
    name: '2',
    title: 'The Twin Nova Engines',
    virtueFocus: 'Curiosity to study how dual thrusters push us forward!',
    storyNodes: [
      {
        text: "We need double the power to reach the next galaxy! Let's examine our pair of rocket engines.",
        audioKey: 'audio/captain/num2_story.mp3',
        expression: 'excited'
      }
    ],
    activity: {
      id: 'act_count_2',
      type: 'identify',
      promptText: 'How many shiny engines do you see flaming up? Find the number 2!',
      targetId: '2',
      options: ['2', '4', '5']
    },
    rewardAsset: '/assets/rewards/star-bronze.webp'
  },
  {
    id: 'number_3',
    name: '3',
    title: 'The Three Wise Moons',
    virtueFocus: 'Curiosity to learn why three planets orbit together!',
    storyNodes: [
      {
        text: "Remarkable! Three celestial moons are dancing around the ringed giant planet.",
        audioKey: 'audio/captain/num3_story.mp3',
        expression: 'curious'
      }
    ],
    activity: {
      id: 'act_count_3',
      type: 'identify',
      promptText: 'Count the dancing space moons and tap the number 3!',
      targetId: '3',
      options: ['1', '3', '6']
    },
    rewardAsset: '/assets/rewards/star-bronze.webp'
  }
  // Data array extends identically from 4 through 20...
];