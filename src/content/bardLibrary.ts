export interface BardPoem {
  id: string;
  title: string;
  author: string;
  year: string;
  voice: "nocturne" | "lyric" | "orator";
  mood: string;
  audioUrl?: string;
  text: string;
}

export const BARD_POEMS: BardPoem[] = [
  {
    id: "kabir-where-dost-thou-seek-me",
    title: "O Servant, Where Dost Thou Seek Me?",
    author: "Kabir (tr. Rabindranath Tagore)",
    year: "1915",
    voice: "orator",
    mood: "mystical · luminous",
    text: `O Servant, where dost thou seek Me?
Lo! I am beside thee.
I am neither in temple nor in mosque:
I am neither in Kaaba nor in Kailash:
Neither am I in rites and ceremonies,
Nor in Yoga and renunciation.

If thou art a true seeker, thou shalt at once see Me:
thou shalt meet Me in a moment of time.

Kabir says, 'O Sadhu! God is the breath of all breath.'`,
  },
  {
    id: "kabir-between-the-poles",
    title: "Between the Poles of the Conscious and the Unconscious",
    author: "Kabir (tr. Rabindranath Tagore)",
    year: "1915",
    voice: "lyric",
    mood: "ecstatic · meditative",
    text: `Between the poles of the conscious and the unconscious, there has the mind made a swing:
Thereon hang all beings and all worlds, and that swing never ceases its sway.
Millions of beings are there: the sun and the moon in their courses are there:
Millions of ages pass, and the swing goes on.

All swing! the sky and the earth and the air and the water; and the Lord Himself taking form:
And the sight of this has made Kabir a servant.`,
  },
  {
    id: "rumi-song-of-the-reed",
    title: "The Song of the Reed",
    author: "Rumi (tr. E. H. Whinfield)",
    year: "1898",
    voice: "nocturne",
    mood: "longing · timeless",
    text: `Hearken to this Reed forlorn,
Breathing, even since 'twas torn
From its rushy bed, a strain
Of impassioned love and pain.

The secret of my song, though near,
None can see and none can hear.
Oh, for a friend to know the sign
And mingle all his soul with mine!

'Tis the flame of Love that fired me,
'Tis the wine of Love inspired me.
Wouldst thou learn how lovers bleed,
Hearken, hearken to the Reed!`,
  },
  {
    id: "wordsworth-daffodils",
    title: "I Wandered Lonely as a Cloud",
    author: "William Wordsworth",
    year: "1807",
    voice: "orator",
    mood: "luminous · pastoral",
    text: `I wandered lonely as a cloud
That floats on high o'er vales and hills,
When all at once I saw a crowd,
A host, of golden daffodils;
Beside the lake, beneath the trees,
Fluttering and dancing in the breeze.

Continuous as the stars that shine
And twinkle on the milky way,
They stretched in never-ending line
Along the margin of a bay:
Ten thousand saw I at a glance,
Tossing their heads in sprightly dance.

The waves beside them danced; but they
Out-did the sparkling waves in glee:
A poet could not but be gay,
In such a jocund company:
I gazed—and gazed—but little thought
What wealth the show to me had brought:

For oft, when on my couch I lie
In vacant or in pensive mood,
They flash upon that inward eye
Which is the bliss of solitude;
And then my heart with pleasure fills,
And dances with the daffodils.`,
  },
  {
    id: "yeats-when-you-are-old",
    title: "When You Are Old",
    author: "W. B. Yeats",
    year: "1893",
    voice: "lyric",
    mood: "tender · elegiac",
    text: `When you are old and grey and full of sleep,
And nodding by the fire, take down this book,
And slowly read, and dream of the soft look
Your eyes had once, and of their shadows deep;

How many loved your moments of glad grace,
And loved your beauty with love false or true,
But one man loved the pilgrim soul in you,
And loved the sorrows of your changing face;

And bending down beside the glowing bars,
Murmur, a little sadly, how Love fled
And paced upon the mountains overhead
And hid his face amid a crowd of stars.`,
  },
  {
    id: "housman-into-my-heart",
    title: "Into my heart an air that kills",
    author: "A. E. Housman",
    year: "1896",
    voice: "nocturne",
    mood: "wistful · stark",
    text: `Into my heart an air that kills
From yon far country blows:
What are those blue remembered hills,
What spires, what farms are those?

That is the land of lost content,
I see it shining plain,
The happy highways where I went
And cannot come again.`,
  },
  {
    id: "tagore-where-the-mind",
    title: "Where the Mind Is Without Fear",
    author: "Rabindranath Tagore",
    year: "1912",
    voice: "orator",
    mood: "resonant · elevated",
    text: `Where the mind is without fear and the head is held high;
Where knowledge is free;
Where the world has not been broken up into fragments by narrow domestic walls;
Where words come out from the depth of truth;
Where tireless striving stretches its arms towards perfection;
Where the clear stream of reason has not lost its way into the dreary desert sand of dead habit;
Where the mind is led forward by thee into ever-widening thought and action—
Into that heaven of freedom, my Father, let my country awake.`,
  },
  {
    id: "kipling-if",
    title: "If—",
    author: "Rudyard Kipling",
    year: "1910",
    voice: "orator",
    mood: "stoic · measured",
    text: `If you can keep your head when all about you
Are losing theirs and blaming it on you,
If you can trust yourself when all men doubt you,
But make allowance for their doubting too;
If you can wait and not be tired by waiting,
Or being lied about, don't deal in lies,
Or being hated, don't give way to hating,
And yet don't look too good, nor talk too wise:

If you can dream—and not make dreams your master;
If you can think—and not make thoughts your aim;
If you can meet with Triumph and Disaster
And treat those two impostors just the same;
If you can bear to hear the truth you've spoken
Twisted by knaves to make a trap for fools,
Or watch the things you gave your life to, broken,
And stoop and build 'em up with worn-out tools:

If you can make one heap of all your winnings
And risk it on one turn of pitch-and-toss,
And lose, and start again at your beginnings
And never breathe a word about your loss;
If you can force your heart and nerve and sinew
To serve your turn long after they are gone,
And so hold on when there is nothing in you
Except the Will which says to them: 'Hold on!'

If you can talk with crowds and keep your virtue,
Or walk with Kings—nor lose the common touch,
If neither foes nor loving friends can hurt you,
If all men count with you, but none too much;
If you can fill the unforgiving minute
With sixty seconds' worth of distance run,
Yours is the Earth and everything that's in it,
And—which is more—you'll be a Man, my son!`,
  },
  {
    id: "baudelaire-be-drunk",
    title: "Be Drunk (Enivrez-vous)",
    author: "Charles Baudelaire",
    year: "1869",
    voice: "nocturne",
    mood: "bohemian",
    text: `You have to be always drunk.
That's all there is to it—it's the only way.
So as not to feel the horrible burden of time that breaks your back and bends you to the earth, you have to be continually drunk.

But on what? Wine, poetry or virtue, as you wish.
But be drunk.

And if sometimes, on the steps of a palace or the green grass of a ditch, in the mournful solitude of your room, you wake again, drunkenness already diminishing or gone, ask the wind, the wave, the star, the bird, the clock, everything that is flying, everything that is groaning, everything that is rolling, everything that is singing, everything that is speaking—ask what time it is.

And wind, wave, star, bird, clock will answer you: "It is time to be drunk! So as not to be the martyred slaves of time, be drunk, be continually drunk! On wine, on poetry or on virtue, as you wish."`,
  },
];
