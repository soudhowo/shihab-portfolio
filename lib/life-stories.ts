// Content for the Life Beyond Code page.
// Edit captions here: each photo has a thumbnail (wall) and a full-size version (lightbox).

export type Photo = {
  name: string // file name in /public/img/{thumb,full}/ without extension
  caption: string
  position?: string // CSS object-position for the square crop on the wall
}

export type Story = {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  achievements: string[]
  accent: "coral" | "khaki" | "charcoal" | "paper"
  photos: Photo[]
  gif?: { src: string; caption: string }
  gamingProfiles?: { platform: string; handle: string; url?: string }[]
}

export const stories: Story[] = [
  {
    id: "football",
    number: "01",
    title: "More than a Game ❤️",
    subtitle: "From being unsold to A champion",
    description:
      "I have always had a thing for football. More than computers, more than any code. I would always be the first one to arrive in the field and the last to leave. I was never the best player in the field yet I yearned to be at the top. Always wanted to showcase what I was capable of. After joining BRAC, I wanted to play for the main team. It was a dream of mine to play for such a team I've heard so much about. But I had to pass my first obstacle, the BUFL. 32 clubs participated here but only one team would take home the championship. This was such a big deal as it was the 10th season and all the alumni were invited to play. I wanted to showcase my talent so bad. Yet I was unsold in the auction. I was heartbroken. But I had the ego, I wanted to show everyone what I was capable of. I took my team to win the title with my performance and got awarded the most valuable player of the tournament. Irony isn't it? Then I got called up for the main team. For me that was the dream come true. I was so happy just to be a part of that team. In my debut match I scored twice. We played game after game and won all of them. We beat IUB in the finals after defeating NSU in the semis. For me it was like a miracle. Couldn't have done it without my hunger to win. The cup I won for BRAC was last won 5 years ago and not won since. Feels good to be at the top ngl xD",
    achievements: ["BUFL'10 MVP", "BUFL'10 CHAMPION", "INTER UNIVERSITY CHAMPION"],
    accent: "coral",
    gif: { src: "/sport_gif.gif", caption: "the MVP speech 🎤" },
    photos: [
      { name: "sports1", caption: "trophy in hand 🏆" },
      { name: "sports2", caption: "we are the champions" },
      { name: "sports3", caption: "MVP on stage" },
      { name: "sports4", caption: "BUFL'10 silverware" },
      { name: "sports5", caption: "inter-uni champs '23" },
      { name: "sports6", caption: "made it official", position: "top" },
      { name: "sports7", caption: "champions, in b&w" },
      { name: "sports8", caption: "the whole squad" },
    ],
  },
  {
    id: "lens",
    number: "02",
    title: "Through the Lens",
    subtitle: "Capturing Life's Moments",
    description:
      "Not flexing but I think I have the eye of the photographer xD Or that's what my mom used to say. Nevertheless, I stop when there's a sky or I don't know when something catches my eye maybe?",
    achievements: ["Street Photography", "Nature Photography"],
    accent: "khaki",
    photos: [
      { name: "lens-2", caption: "path to the sea" },
      { name: "lens-3", caption: "look up" },
      { name: "lens-4", caption: "above the clouds" },
      { name: "lens-5", caption: "green everywhere" },
      { name: "lens-6", caption: "sky on fire" },
      { name: "lens-7", caption: "blue hour" },
      { name: "lens-8", caption: "treehouse vibes" },
      { name: "lens-9", caption: "tall trees, small me" },
      { name: "lens-14", caption: "canopy" },
      { name: "lens-15", caption: "had to stop for this sky" },
    ],
  },
  {
    id: "gamer",
    number: "03",
    title: "The Gamer",
    subtitle: "I play for fun (jk)",
    description:
      "As I said, I used to play for fun. Then I don't know when it became all competitive. Maybe it's my hunger to win or just the ego that hates to lose. Either way, not a fun time (unless I win xD)",
    achievements: ["FPS games", "open world survival", "Esports Interest"],
    accent: "charcoal",
    photos: [],
    gamingProfiles: [
      { platform: "Discord", handle: "skinnyscorpio" },
      { platform: "Steam", handle: "sk1nny", url: "https://steamcommunity.com/id/shihab47/" },
      { platform: "Riot Games", handle: "skinnydapu" },
    ],
  },
  {
    id: "moments",
    number: "04",
    title: "Living by the moment",
    subtitle: "one moment at a time",
    description: "Always loved my friends. Love to travel. Love my Family. Yes, I'm that guy xD",
    achievements: ["Likes to travel", "chill with friends"],
    accent: "paper",
    photos: [
      { name: "life-1", caption: "beach day" },
      { name: "life-2", caption: "movie night crew" },
      { name: "life-3", caption: "the boys" },
      { name: "life-4", caption: "lost in the woods" },
      { name: "life-6", caption: "for Bangladesh 🇧🇩" },
      { name: "life-7", caption: "tiny friend" },
      { name: "life-8", caption: "panjabi fit check" },
      { name: "life-9", caption: "matching in red" },
      { name: "life-11", caption: "squad selfie" },
      { name: "life-12", caption: "pink everything" },
    ],
  },
]
