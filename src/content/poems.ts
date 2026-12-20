export interface PoemEntry {
  slug: string;
  title: string;
  author: string;
  year: string;
  source?: string;
  copyrightNote?: string;
  externalUrl?: string;
  stanzas: string[][];
}

export const FRAMED_POEM: PoemEntry = {
  slug: "nightclub",
  title: "Nightclub",
  author: "Billy Collins",
  year: "1998",
  source: "From Picnic, Lightning (University of Pittsburgh Press)",
  copyrightNote:
    "Paste your personal copy into src/content/poems.ts to display the full text inline, or read the published text below.",
  externalUrl: "https://www.poetryfoundation.org/poets/billy-collins",
  stanzas: [
    [
      "You are so beautiful and I am a fool",
      "to be in love with you",
      "is a theme that keeps recurring",
      "in songs and poems.",
    ],
    [
      "There seems to be nearly as many songs",
      "as there are heartbreaks,",
      "and tonight the room is dim and warm,",
      "a voice drifting over the keys.",
    ],
  ],
};

export const FAVORITE_POEMS: PoemEntry[] = [
  FRAMED_POEM,
  {
    slug: "lake-isle-of-innisfree",
    title: "The Lake Isle of Innisfree",
    author: "W. B. Yeats",
    year: "1890",
    stanzas: [
      [
        "I will arise and go now, and go to Innisfree,",
        "And a small cabin build there, of clay and wattles made;",
        "Nine bean-rows will I have there, a hive for the honey-bee,",
        "And live alone in the bee-loud glade.",
      ],
      [
        "And I shall have some peace there, for peace comes dropping slow,",
        "Dropping from the veils of the morning to where the cricket sings;",
        "There midnight's all a glimmer, and noon a purple glow,",
        "And evening full of the linnet's wings.",
      ],
      [
        "I will arise and go now, for always night and day",
        "I hear lake water lapping with low sounds by the shore;",
        "While I stand on the roadway, or on the pavements grey,",
        "I hear it in the deep heart's core.",
      ],
    ],
  },
  {
    slug: "where-the-mind-is-without-fear",
    title: "Where the Mind Is Without Fear",
    author: "Rabindranath Tagore",
    year: "1910",
    stanzas: [
      [
        "Where the mind is without fear and the head is held high;",
        "Where knowledge is free;",
        "Where the world has not been broken up into fragments",
        "By narrow domestic walls;",
      ],
      [
        "Where words come out from the depth of truth;",
        "Where tireless striving stretches its arms towards perfection;",
        "Where the clear stream of reason has not lost its way",
        "Into the dreary desert sand of dead habit;",
      ],
      [
        "Where the mind is led forward by thee",
        "Into ever-widening thought and action—",
        "Into that heaven of freedom, my Father, let my country awake.",
      ],
    ],
  },
  {
    slug: "i-wandered-lonely-as-a-cloud",
    title: "I Wandered Lonely as a Cloud",
    author: "William Wordsworth",
    year: "1807",
    stanzas: [
      [
        "I wandered lonely as a cloud",
        "That floats on high o'er vales and hills,",
        "When all at once I saw a crowd,",
        "A host, of golden daffodils;",
        "Beside the lake, beneath the trees,",
        "Fluttering and dancing in the breeze.",
      ],
      [
        "For oft, when on my couch I lie",
        "In vacant or in pensive mood,",
        "They flash upon that inward eye",
        "Which is the bliss of solitude;",
        "And then my heart with pleasure fills,",
        "And dances with the daffodils.",
      ],
    ],
  },
];
