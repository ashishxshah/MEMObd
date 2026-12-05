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
    { id: 'q1', text: 'MEMO IS THE KINDEST, I SWEAR.' },
    { id: 'q2', text: 'MEMO MAKES EVERYONE HAPPY JUST BY BEING AROUND.' },
    { id: 'q3', text: "MEMO IS THE BEST FRIEND ONE CAN HAVE. FR, ASH DOESN'T EVEN WANNA SHARE HER." },
    { id: 'q4', text: 'MEMO IS CARING — LIKE, THE UTMOST CARING.' },
    { id: 'q5', text: 'MEMO IS FUNNY AND MEAN SOMETIMES. YESSS, THIS COUNTS TOO.' },
    { id: 'q6', text: 'LASTLY, MEMO IS MEMO. THE BESTTT.' },
  ],
  gardenHeading: 'Her Little Animal Kingdom',
  gardenIntro:
    'A quiet moonlit garden where every creature — furry, scaled, or winged — knows it is safe and gently loved. Tap any little friend to read a note made for you.',
  creatures: [
    {
      id: 'calico-cat',
      species: 'calico-cat',
      name: 'White',
      category: 'Her Favourite · Cat',
      note: 'Curled under the silver sky just like the warmth you bring to everyone lucky enough to know you.',
    },
    {
      id: 'midnight-cat',
      species: 'midnight-cat',
      name: 'Kuro',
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
      name: 'Crested Gecko',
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
    salutation: 'Memo,',
    body: "Happiest Birthday Memoooo! ♡\n\nWhere do I even begin?\n\nToday is all about celebrating you, and I hope you know just how much you deserve to be celebrated. Not just because it's your birthday, but because of the person you are, the little things you do, and all the beautiful qualities that make you who you are.\n\nYou're genuinely one of the kindest people I've ever known. There's something so special about the way you care, whether it's towards the people around you or even the tiniest little creatures that most people wouldn't give a second thought to. Your love for animals, your gentleness, your patience, and the way you approach things with such care say so much about your heart.\n\nI admire how seriously you take your responsibilities, and how hard you work towards the things you want to achieve. I hope you never underestimate yourself, because there's so much potential in you, and I genuinely cannot wait to see all the wonderful things you'll accomplish just never stop believing in yourself.\n\nAnd please, never feel like you have to become someone else to be worthy of appreciation idk about others but trust me i appreciate you the most in my life I hope you always keep that kindness, that curious love for the animals i mean ofc you will not even a thing to say , and all those qualities that make you so wonderfully YOU.\n\nFor this new year of your life, I wish you so much happiness and good health, peace, countless reasons to smile, opportunities that take you closer to your dreams, and people who appreciate you as much as you deserve . I hope life is gentle with you, that your efforts turn into achievements, that your worries become lighter, and that even your smallest wishes find their way to you.\n\nI  genuinely hope you get to explore the world someday, meet wonderful people, see beautiful places, make memories with every little cat you pet  and experience so many moments that make you think, \"I'm really really happy to be here.\"\n\nAnd whenever things get difficult, you have me so come to me and i know sometimes i make things difficult for you I am genuinely sorry for that but I hope you remember how capable, deserving and wonderful you are no matter what people around you say just keep believing in yourself.\n\nThank you for being the person you are, Memo. I'm genuinely so glad to meet you, to get to know you, to be your bestfriend, tbh i always wanna be your bestfriend no matter what, I hope this birthday is just the beginning of a year that gives you a thousand beautiful reasons to be happy.\n\n**Keep growing, keep dreaming, keep being kind, and never stop being you.**\n\nHappiest happiest Birthday once again, Memo. You deserve the loveliest things this world has to offer. ♡",
    closing: 'WITH LOVE,',
    signature: 'YOUR BSF ASH',
  },
  finalHeadline: 'Happy Birthday, Memo.',
  finalBody:
    'May your life be filled with the same warmth, kindness and happiness that you bring into this world.',
  finalClosing: 'Made with lots of love, exclusively for you.',
};
