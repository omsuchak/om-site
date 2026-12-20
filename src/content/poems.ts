export interface PoemEntry {
  slug: string;
  title: string;
  author: string;
  year: string;
  source?: string;
  externalUrl?: string;
  stanzas: string[][];
}

export const FRAMED_POEM: PoemEntry = {
  slug: "nightclub",
  title: "Nightclub",
  author: "Billy Collins",
  year: "1998",
  source: "From Picnic, Lightning (University of Pittsburgh Press)",
  externalUrl: "https://www.poetryfoundation.org/poets/billy-collins",
  stanzas: [
    [
      "You are so beautiful and I am a fool",
      "to be in love with you",
      "is a theme that keeps recurring",
      "in songs and poems.",
    ],
  ],
};

export const FAVORITE_POEMS: PoemEntry[] = [
  FRAMED_POEM,
  {
    slug: "the-laughing-heart",
    title: "The Laughing Heart",
    author: "Charles Bukowski",
    year: "1992",
    source: "From Betting on the Muse",
    externalUrl: "https://poets.org/poem/laughing-heart",
    stanzas: [
      [
        "your life is your life",
        "don't let it be clubbed into dank submission.",
        "be on the watch.",
        "there are ways out.",
      ],
    ],
  },
  {
    slug: "having-a-coke-with-you",
    title: "Having a Coke with You",
    author: "Frank O'Hara",
    year: "1960",
    source: "From Love Poems (Tentative Title)",
    externalUrl: "https://poets.org/poem/having-coke-you",
    stanzas: [
      [
        "is even more fun than going to San Sebastian, Irún, Hendaye, Biarritz, Bayonne",
        "or being sick to my stomach on the Travesera de Gracia in Barcelona",
        "partly because in your orange shirt you look like a better happier St. Sebastian",
      ],
    ],
  },
];
