#!/usr/bin/env node
/**
 * Pre-generates static ElevenLabs MP3 audio files for the curated Bard poems
 * using poet-matched voices (Indian-English for Kabir & Tagore, Persian for Rumi,
 * British/velvety/baritone literary voices for Wordsworth, Yeats, Housman, Kipling, Baudelaire).
 *
 * Enforces the shared hard 40,000-credit cap in scripts/elevenlabs-usage.json.
 * Visitors trigger 0 live ElevenLabs API calls in production.
 */

import crypto from "crypto";
import fs from "fs";
import path from "path";

const HARD_CREDIT_CAP = 40_000;
const MODEL_ID = "eleven_multilingual_v2";
const VOICE_SETTINGS = {
  stability: 0.45,
  similarity_boost: 0.78,
  style: 0.35,
  use_speaker_boost: true,
};

const OUT_DIR = path.resolve(process.cwd(), "public/audio/bard");
const USAGE_PATH = path.resolve(process.cwd(), "scripts/elevenlabs-usage.json");

// Optional shared voices to add to the account first (if not already present)
const SHARED_VOICES = [
  {
    key: "indian_gentle",
    public_owner_id: "96ea89ed1fa92907d05f82f2f40026ca545891ceea497e9b07f6ff5f1bb60444",
    voice_id: "kuppy065OM0gdJCuLnhd",
    name: "Smiley - Indian Gentle",
  },
  {
    key: "indian_female",
    public_owner_id: "f87f057c2250691953ac2e6227859706764bd08c88a055a18c74261957885a51",
    voice_id: "qdIY0qopatSZG5w9Uv0M",
    name: "Maya - Indian Calm",
  },
  {
    key: "south_asian_calm",
    public_owner_id: "15b230b7723bf05c9a5476e4e8cf3aa9db3267b1bd004fdf0522a5c645aae104",
    voice_id: "XdsGvqs0WNYckYVHuKnp",
    name: "Rajendra - South Asian Calm",
  },
  {
    key: "persian_narrator",
    public_owner_id: "844f72979984520ffb692212b2479b52a3d59805096d212f657e7cfd65b1dbd7",
    voice_id: "A61IUh0giTaWzZ84XQwV",
    name: "Kasra - Persian Narrator",
  },
];

const BUILTIN_VOICES = {
  british_storyteller: "JBFqnCBsd6RMkjVDRZzb", // George
  british_velvet: "pFZP5JQG7iQjIQuC4Bku",      // Lily
  british_steady: "onwK4e9ZLuTAKqWW03F9",      // Daniel
  deep_baritone: "nPczCjzI2devNBz1zQrb",       // Brian
};

const BARD_ITEMS = [
  {
    id: "kabir-where-dost-thou-seek-me",
    voiceKey: "indian_gentle",
    fallbackKey: "british_storyteller",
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
    voiceKey: "indian_female",
    fallbackKey: "british_velvet",
    text: `Between the poles of the conscious and the unconscious, there has the mind made a swing:
Thereon hang all beings and all worlds, and that swing never ceases its sway.
Millions of beings are there: the sun and the moon in their courses are there:
Millions of ages pass, and the swing goes on.

All swing! the sky and the earth and the air and the water; and the Lord Himself taking form:
And the sight of this has made Kabir a servant.`,
  },
  {
    id: "rumi-song-of-the-reed",
    voiceKey: "persian_narrator",
    fallbackKey: "deep_baritone",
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
    voiceKey: "british_storyteller",
    fallbackKey: "british_storyteller",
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
    voiceKey: "british_velvet",
    fallbackKey: "british_velvet",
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
    voiceKey: "british_steady",
    fallbackKey: "british_steady",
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
    voiceKey: "south_asian_calm",
    fallbackKey: "british_storyteller",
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
    voiceKey: "british_storyteller",
    fallbackKey: "british_storyteller",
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
    voiceKey: "deep_baritone",
    fallbackKey: "deep_baritone",
    text: `You have to be always drunk.
That's all there is to it—it's the only way.
So as not to feel the horrible burden of time that breaks your back and bends you to the earth, you have to be continually drunk.

But on what? Wine, poetry or virtue, as you wish.
But be drunk.

And if sometimes, on the steps of a palace or the green grass of a ditch, in the mournful solitude of your room, you wake again, drunkenness already diminishing or gone, ask the wind, the wave, the star, the bird, the clock, everything that is flying, everything that is groaning, everything that is rolling, everything that is singing, everything that is speaking—ask what time it is.

And wind, wave, star, bird, clock will answer you: "It is time to be drunk! So as not to be the martyred slaves of time, be drunk, be continually drunk! On wine, on poetry or on virtue, as you wish."`,
  },
  {
    id: "tennyson-ulysses",
    voiceKey: "british_storyteller",
    fallbackKey: "british_storyteller",
    text: `It little profits that an idle king,
By this still hearth, among these barren crags,
Match'd with an aged wife, I mete and dole
Unequal laws unto a savage race,
That hoard, and sleep, and feed, and know not me.
I cannot rest from travel: I will drink
Life to the lees: All times I have enjoy'd
Greatly, have suffer'd greatly, both with those
That loved me, and alone, on shore, and when
Thro' scudding drifts the rainy Hyades
Vext the dim sea: I am become a name;
For always roaming with a hungry heart
Much have I seen and known; cities of men
And manners, climates, councils, governments,
Myself not least, but honour'd of them all;
And drunk delight of battle with my peers,
Far on the ringing plains of windy Troy.
I am a part of all that I have met;
Yet all experience is an arch wherethro'
Gleams that untravell'd world whose margin fades
For ever and forever when I move.
How dull it is to pause, to make an end,
To rust unburnish'd, not to shine in use!
As tho' to breathe were life! Life piled on life
Were all too little, and of one to me
Little remains: but every hour is saved
From that eternal silence, something more,
A bringer of new things; and vile it were
For some three suns to store and hoard myself,
And this gray spirit yearning in desire
To follow knowledge like a sinking star,
Beyond the utmost bound of human thought.

This is my son, mine own Telemachus,
To whom I leave the sceptre and the isle,—
Well-loved of me, discerning to fulfil
This labour, by slow prudence to make mild
A rugged people, and thro' soft degrees
Subdue them to the useful and the good.
Most blameless is he, centred in the sphere
Of common duties, decent not to fail
In offices of tenderness, and pay
Meet adoration to my household gods,
When I am gone. He works his work, I mine.

There lies the port; the vessel puffs her sail:
There gloom the dark, broad seas. My mariners,
Souls that have toil'd, and wrought, and thought with me—
That ever with a frolic welcome took
The thunder and the sunshine, and opposed
Free hearts, free foreheads—you and I are old;
Old age hath yet his honour and his toil;
Death closes all: but something ere the end,
Some work of noble note, may yet be done,
Not unbecoming men that strove with Gods.
The lights begin to twinkle from the rocks:
The long day wanes: the slow moon climbs: the deep
Moans round with many voices. Come, my friends,
'T is not too late to seek a newer world.
Push off, and sitting well in order smite
The sounding furrows; for my purpose holds
To sail beyond the sunset, and the baths
Of all the western stars, until I die.
It may be that the gulfs will wash us down:
It may be we shall touch the Happy Isles,
And see the great Achilles, whom we knew.
Tho' much is taken, much abides; and tho'
We are not now that strength which in old days
Moved earth and heaven, that which we are, we are;
One equal temper of heroic hearts,
Made weak by time and fate, but strong in will
To strive, to seek, to find, and not to yield.`,
  },
  {
    id: "pope-ode-on-solitude",
    voiceKey: "british_steady",
    fallbackKey: "british_storyteller",
    text: `Happy the man, whose wish and care
A few paternal acres bound,
Content to breathe his native air,
In his own ground.

Whose herds with milk, whose fields with bread,
Whose flocks supply him with attire,
Whose trees in summer yield him shade,
In winter fire.

Blest! who can unconcern'dly find
Hours, days, and years slide soft away,
In health of body, peace of mind,
Quiet by day,

Sound sleep by night; study and ease,
Together mix'd; sweet recreation;
And innocence, which most does please,
With meditation.

Thus let me live, unseen, unknown;
Thus unlamented let me die;
Steal from the world, and not a stone
Tell where I lie.`,
  },
  {
    id: "cummings-i-like-my-body",
    voiceKey: "deep_baritone",
    fallbackKey: "british_storyteller",
    text: `i like my body when it is with your
body. It is so quite new a thing.
Muscles better and nerves more.
i like your body. i like what it does,
i like its hows. i like to feel the spine
of your body and its bones, and the trembling
-firm-smooth ness and which i will
again and again and again
kiss, i like kissing this and that of you,
i like, slowly stroking the, shocking fuzz
of your electric fur, and what-is-it comes
over parting flesh . . . And eyes big love-crumbs,

and possibly i like the thrill

of under me you so quite new`,
  },
  {
    id: "ghalib-dil-e-nadaan",
    voiceKey: "south_asian_calm",
    fallbackKey: "indian_gentle",
    text: `दिल-ए-नादाँ तुझे हुआ क्या है
आख़िर इस दर्द की दवा क्या है

हम हैं मुश्ताक़ और वो बेज़ार
या इलाही ये माजरा क्या है

मैं भी मुँह में ज़बान रखता हूँ
काश पूछो कि मुद्दआ क्या है

जब कि तुझ बिन नहीं कोई मौजूद
फिर ये हंगामा ऐ ख़ुदा क्या है

ये परी-चेहरा लोग कैसे हैं
ग़म्ज़ा ओ इश्वा ओ अदा क्या है

शिकन-ए-ज़ुल्फ़-ए-अंबरीं क्यूँ है
निगह-ए-चश्म-ए-सुरमा सा क्या है

सब्ज़ा ओ गुल कहाँ से आए हैं
अब्र क्या चीज़ है हवा क्या है

हम को उन से वफ़ा की है उम्मीद
जो नहीं जानते वफ़ा क्या है

हाँ भला कर तिरा भला होगा
और दरवेश की सदा क्या है

जान तुम पर निसार करता हूँ
मैं नहीं जानता दुआ क्या है

मैं ने माना कि कुछ नहीं 'ग़ालिब'
मुफ़्त हाथ आए तो बुरा क्या है`,
  },
  {
    id: "ghalib-hazaron-khwahishen",
    voiceKey: "south_asian_calm",
    fallbackKey: "indian_gentle",
    text: `हज़ारों ख़्वाहिशें ऐसी कि हर ख़्वाहिश पे दम निकले
बहुत निकले मिरे अरमान लेकिन फिर भी कम निकले

डरे क्यूँ मेरा क़ातिल क्या रहेगा उस की गर्दन पर
वो ख़ूँ जो चश्म-ए-तर से उम्र भर यूँ दम-ब-दम निकले

निकलना ख़ुल्द से आदम का सुनते आए हैं लेकिन
बहुत बे-आबरू हो कर तिरे कूचे से हम निकले

भरम खुल जाए ज़ालिम तेरे क़ामत की दराज़ी का
अगर इस तुर्रा-ए-पुर-पेच-ओ-ख़म का पेच-ओ-ख़म निकले

मगर लिखवाए कोई उस को ख़त तो हम से लिखवाए
हुई सुब्ह और घर से कान पर रख कर क़लम निकले

हुई इस दौर में मंसूब मुझ से बादा-आशामी
फिर आया वो ज़माना जो जहाँ में जाम-ए-जम निकले

हुई जिन से तवक़्क़ो ख़स्तगी की दाद पाने की
वो हम से भी ज़ियादा ख़स्ता-ए-तेग़-ए-सितम निकले

मोहब्बत में नहीं है फ़र्क़ जीने और मरने का
उसी को देख कर जीते हैं जिस काफ़िर पे दम निकले

कहाँ मय-ख़ाने का दरवाज़ा 'ग़ालिब' और कहाँ वाइज़
पर इतना जानते हैं कल वो जाता था कि हम निकले`,
  },
];

function formatText(text) {
  return text.trim().replace(/\n\n+/g, "\n...\n");
}

function hashItem(modelId, voiceId, text) {
  return crypto
    .createHash("sha256")
    .update(`${modelId}::${voiceId}::${text}`)
    .digest("hex")
    .slice(0, 16);
}

function loadUsage() {
  if (!fs.existsSync(USAGE_PATH)) return { totalCreditsUsed: 0, entries: {} };
  const usage = JSON.parse(fs.readFileSync(USAGE_PATH, "utf-8"));
  usage.totalCreditsUsed = Object.values(usage.entries || {}).reduce(
    (sum, e) => sum + (e.credits || 0),
    0
  );
  return usage;
}

function saveUsage(usage) {
  fs.mkdirSync(path.dirname(USAGE_PATH), { recursive: true });
  fs.writeFileSync(USAGE_PATH, JSON.stringify(usage, null, 2) + "\n");
}

async function resolveVoices(apiKey) {
  const map = { ...BUILTIN_VOICES };
  for (const sv of SHARED_VOICES) {
    try {
      const res = await fetch(
        `https://api.elevenlabs.io/v1/voices/add/${sv.public_owner_id}/${sv.voice_id}`,
        {
          method: "POST",
          headers: {
            "xi-api-key": apiKey,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ new_name: sv.name }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        map[sv.key] = data.voice_id || sv.voice_id;
        console.log(`[voice] Added ${sv.name} -> ${map[sv.key]}`);
      } else {
        // Might already exist or plan-restricted; try using voice_id directly
        map[sv.key] = sv.voice_id;
      }
    } catch {
      map[sv.key] = sv.voice_id;
    }
  }
  return map;
}

async function synthesize(apiKey, voiceId, text) {
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
    {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
      },
      body: JSON.stringify({
        text,
        model_id: MODEL_ID,
        voice_settings: VOICE_SETTINGS,
      }),
    }
  );
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    console.error("ELEVENLABS_API_KEY is required.");
    process.exit(1);
  }

  const usage = loadUsage();
  const voiceMap = await resolveVoices(apiKey);
  fs.mkdirSync(OUT_DIR, { recursive: true });

  for (const item of BARD_ITEMS) {
    const formatted = formatText(item.text);
    const credits = formatted.length;
    const outPath = path.join(OUT_DIR, `${item.id}.mp3`);
    let voiceId = voiceMap[item.voiceKey] || voiceMap[item.fallbackKey];
    const hash = hashItem(MODEL_ID, voiceId, formatted);

    if (fs.existsSync(outPath) && usage.entries[`bard:${item.id}`]?.hash === hash) {
      console.log(`[skip] ${item.id}.mp3 already up-to-date`);
      continue;
    }

    if (usage.totalCreditsUsed + credits > HARD_CREDIT_CAP) {
      console.error(`ABORT: ${item.id} would exceed 40,000 credit cap.`);
      process.exit(1);
    }

    let buf;
    try {
      buf = await synthesize(apiKey, voiceId, formatted);
    } catch (err) {
      console.warn(`[warn] ${item.id} with ${item.voiceKey} failed (${err.message}); falling back to ${item.fallbackKey}`);
      voiceId = voiceMap[item.fallbackKey];
      buf = await synthesize(apiKey, voiceId, formatted);
    }

    fs.writeFileSync(outPath, buf);
    usage.totalCreditsUsed += credits;
    // Keep earlier charges for this poem so regenerations still count toward the cap.
    const previousCredits = usage.entries[`bard:${item.id}`]?.credits || 0;
    usage.entries[`bard:${item.id}`] = {
      hash,
      modelId: MODEL_ID,
      voiceId,
      voiceKey: item.voiceKey,
      credits: previousCredits + credits,
      generatedAt: new Date().toISOString(),
    };
    saveUsage(usage);
    console.log(`[ok] ${item.id}.mp3 (${item.voiceKey} / ${credits} credits; total ${usage.totalCreditsUsed}/${HARD_CREDIT_CAP})`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
