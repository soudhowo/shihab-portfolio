// Your signature playlist, played through Spotify's official embed, one after the other.
// To add a song: in Spotify use Share → Copy song link, paste the ID that comes after
// /track/ into `spotifyId`, and fill in title, artist and cover (the album art URL).
export type SignatureTrack = {
  title: string
  artist: string
  spotifyId: string
  cover: string | null
}

export const signaturePlaylist: SignatureTrack[] = [
  {
    title: "WHATS POPPIN",
    artist: "Jack Harlow",
    spotifyId: "1jaTQ3nqY3oAAYyCTbIvnM",
    cover: "https://i.scdn.co/image/ab67616d0000b27305a448540b069450ccfba889",
  },
  {
    title: "That Way",
    artist: "Lil Uzi Vert",
    spotifyId: "2ajzBr7vwHTEBeqDzcsNRC",
    cover: "https://i.scdn.co/image/ab67616d0000b2735267529d83ab73cf102fcbbd",
  },
  {
    title: "Futsal Shuffle 2020",
    artist: "Lil Uzi Vert",
    spotifyId: "2Zykq8p6eYzEDanzCwI3Yd",
    cover: "https://i.scdn.co/image/ab67616d0000b273128d95d09561d556c65bc08b",
  },
  {
    title: "Heartless",
    artist: "Kanye West",
    spotifyId: "4EWCNWgDS8707fNSZ1oaA5",
    cover: "https://i.scdn.co/image/ab67616d0000b273346d77e155d854735410ed18",
  },
]
