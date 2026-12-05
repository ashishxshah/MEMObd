export interface QualityItem {
  id: string;
  text: string;
}

export type CreatureSpecies =
  | 'calico-cat'
  | 'midnight-cat'
  | 'flower-snake'
  | 'butterfly'
  | 'luna-moth'
  | 'jewel-beetle'
  | 'dragonfly'
  | 'gecko';

export interface AnimalCreature {
  id: string;
  species: CreatureSpecies;
  name: string;
  category: string;
  note: string;
}

export interface StarNode {
  id: string;
  constellationId: string;
  label: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  size: 'sm' | 'md' | 'lg';
  message: string;
}

export interface ConstellationGroup {
  id: string;
  latinName: string;
  englishName: string;
  edges: [string, string][];
}

export interface ReminderItem {
  id: string;
  text: string;
}

export interface LetterContent {
  salutation: string;
  body: string;
  closing: string;
  signature: string;
}

export interface UniverseContent {
  openingLead: string;
  openingDate: string;
  enterButtonLabel: string;
  qualitiesHeading: string;
  qualitiesIntro: string;
  qualities: QualityItem[];
  gardenHeading: string;
  gardenIntro: string;
  creatures: AnimalCreature[];
  constellationHeading: string;
  constellationQuote: string;
  constellations: ConstellationGroup[];
  stars: StarNode[];
  appreciationHeading: string;
  appreciationIntro: string;
  reminders: ReminderItem[];
  letterHeading: string;
  letterSubheading: string;
  letter: LetterContent;
  finalHeadline: string;
  finalBody: string;
  finalClosing: string;
}

export const DEFAULT_UNIVERSE_CONTENT: UniverseContent = {
  openingLead: 'Somewhere in this enormous universe, someone incredibly special was born.',
  openingDate: "December 6th — Memo's Day.",
  enterButtonLabel: 'Enter your universe',
  qualitiesHeading: 'Do you know what makes someone special?',
  qualitiesIntro:
    'It is never the loudest voice in the room. It is the quiet grace someone carries through every ordinary day.',
  qualities: [
    { id: 'q1', text: 'Genuinely kind and innocent.' },
    { id: 'q2', text: 'Patient, careful and responsible.' },
    { id: 'q3', text: 'Well-mannered.' },
    { id: 'q4', text: 'Extremely loving towards animals.' },
    { id: 'q5', text: 'Hardworking and dedicated to her future.' },
    {
      id: 'q6',
      text: 'Someone whose kindness makes the people around her feel appreciated.',
    },
  ],
  gardenHeading: 'Her Little Animal Kingdom',
  gardenIntro:
    'A quiet moonlit garden where every creature — furry, scaled, or winged — knows it is safe and gently loved. Tap any little friend to read a note made for you.',
  creatures: [
    {
      id: 'calico-cat',
      species: 'calico-cat',
      name: 'Stargazer Kitty',
      category: 'Her Favourite · Cat',
      note: 'Curled under the silver sky just like the warmth you bring to everyone lucky enough to know you.',
    },
    {
      id: 'midnight-cat',
      species: 'midnight-cat',
      name: 'Velvet Whiskers',
      category: 'Her Favourite · Cat',
      note: 'Quietly watching over your dreams with soft paws, gentle purrs, and endless affection.',
    },
    {
      id: 'flower-snake',
      species: 'flower-snake',
      name: 'Moonflower Serpent',
      category: 'Her Favourite Reptile · Snake',
      note: 'Curled gently around a blooming moonflower — proof that even the misunderstood creatures deserve tenderness and wonder.',
    },
    {
      id: 'butterfly',
      species: 'butterfly',
      name: 'Lavender Swallowtail',
      category: 'Winged Friend · Butterfly',
      note: 'A reminder that patience and quiet growth always turn into something breathtaking.',
    },
    {
      id: 'luna-moth',
      species: 'luna-moth',
      name: 'Silver Luna Moth',
      category: 'Night Visitor · Moth',
      note: 'Drawn to gentle light in the dark, carrying calm and softness wherever the night wanders.',
    },
    {
      id: 'jewel-beetle',
      species: 'jewel-beetle',
      name: 'Starlight Beetle',
      category: 'Tiny Treasure · Beetle',
      note: 'Small, shimmering, and deeply cared for — because no creature is ever too tiny to matter to you.',
    },
    {
      id: 'dragonfly',
      species: 'dragonfly',
      name: 'Dewdrop Dragonfly',
      category: 'Garden Dancer · Dragonfly',
      note: 'Graceful and unhurried, hovering over midnight petals with delicate glass wings.',
    },
    {
      id: 'gecko',
      species: 'gecko',
      name: 'Pebble Gecko',
      category: 'Gentle Reptile · Gecko',
      note: 'Peeking out from beneath the ferns with bright curious eyes, thankful for a heart as gentle as yours.',
    },
  ],
  constellationHeading: 'A Sky Full of Stars',
  constellationQuote:
    'If I could give you every star in the sky, I would still feel like I hadn\'t given you enough.',
  constellations: [
    {
      id: 'felis',
      latinName: 'Felis',
      englishName: 'The Little Cat',
      edges: [
        ['s1', 's2'],
        ['s2', 's3'],
        ['s3', 's4'],
        ['s2', 's4'],
      ],
    },
    {
      id: 'serpens',
      latinName: 'Serpens',
      englishName: 'The Gentle Serpent',
      edges: [
        ['s5', 's6'],
        ['s6', 's7'],
        ['s7', 's8'],
      ],
    },
    {
      id: 'papilio',
      latinName: 'Papilio',
      englishName: 'The Midnight Butterfly',
      edges: [
        ['s9', 's10'],
        ['s10', 's11'],
        ['s11', 's12'],
        ['s9', 's12'],
      ],
    },
  ],
  stars: [
    {
      id: 's1',
      constellationId: 'felis',
      label: 'Alpha Felis',
      x: 16,
      y: 28,
      size: 'lg',
      message: 'For the gentle patience you show even when things take time.',
    },
    {
      id: 's2',
      constellationId: 'felis',
      label: 'Beta Felis',
      x: 24,
      y: 20,
      size: 'md',
      message: 'For how effortlessly your good manners make every space feel warmer.',
    },
    {
      id: 's3',
      constellationId: 'felis',
      label: 'Gamma Felis',
      x: 33,
      y: 26,
      size: 'md',
      message: 'For the quiet care you put into everything you do.',
    },
    {
      id: 's4',
      constellationId: 'felis',
      label: 'Delta Felis',
      x: 27,
      y: 38,
      size: 'sm',
      message: 'For every stray cat and little soul you have wished well.',
    },
    {
      id: 's5',
      constellationId: 'serpens',
      label: 'Alphecca',
      x: 45,
      y: 58,
      size: 'md',
      message: 'For your dedication to your future and every quiet hour of hard work.',
    },
    {
      id: 's6',
      constellationId: 'serpens',
      label: 'Unukalhai',
      x: 52,
      y: 47,
      size: 'lg',
      message: 'For seeing beauty in the creatures most people walk right past.',
    },
    {
      id: 's7',
      constellationId: 'serpens',
      label: 'Chow',
      x: 60,
      y: 56,
      size: 'md',
      message: 'For your sincerity — a rare, steady light in a hurried world.',
    },
    {
      id: 's8',
      constellationId: 'serpens',
      label: 'Alya',
      x: 66,
      y: 44,
      size: 'sm',
      message: 'For making the people around you feel genuinely valued.',
    },
    {
      id: 's9',
      constellationId: 'papilio',
      label: 'Vega Minor',
      x: 74,
      y: 24,
      size: 'md',
      message: 'For the softness of heart you have never let the world harden.',
    },
    {
      id: 's10',
      constellationId: 'papilio',
      label: 'Lyra Wing',
      x: 84,
      y: 19,
      size: 'lg',
      message: 'For every dream ahead of you — may each one unfold gently.',
    },
    {
      id: 's11',
      constellationId: 'papilio',
      label: 'Celeste',
      x: 88,
      y: 34,
      size: 'md',
      message: 'For the calm, thoughtful presence you bring just by being yourself.',
    },
    {
      id: 's12',
      constellationId: 'papilio',
      label: 'Aurelia',
      x: 78,
      y: 37,
      size: 'sm',
      message: 'For December 6th — a day the universe became noticeably kinder.',
    },
  ],
  appreciationHeading: 'Things I hope you never forget.',
  appreciationIntro:
    'If the years ever feel busy or loud, come back to these six quiet truths.',
  reminders: [
    { id: 'r1', text: 'Your kindness is something truly beautiful.' },
    {
      id: 'r2',
      text: 'Never stop being the person who cares about even the smallest creatures.',
    },
    {
      id: 'r3',
      text: 'Your patience and thoughtfulness matter more than you realise.',
    },
    {
      id: 'r4',
      text: "Keep working towards everything you've ever dreamed of.",
    },
    {
      id: 'r5',
      text: 'I hope life gives you the same kindness you give to others.',
    },
    { id: 'r6', text: 'Never lose the little things that make you YOU.' },
  ],
  letterHeading: 'A Birthday Letter',
  letterSubheading: 'Sealed beneath the December stars — click to open and write your own message.',
  letter: {
    salutation: 'Dear Memo,',
    body: '[Write your personal birthday letter here. Click "Edit Letter" above or "Personalize" in the top bar to add your own words, favourite thoughts, and birthday wishes for Memo.]',
    closing: 'With all my warmth,',
    signature: '[Your Name]',
  },
  finalHeadline: 'Happy Birthday, Memo.',
  finalBody:
    'May your life be filled with the same warmth, kindness and happiness that you bring into this world.',
  finalClosing: 'Made with lots of love, exclusively for you.',
};
