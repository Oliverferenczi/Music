export type WiderListeningPiece = {
  id: string;
  composer: string;
  title?: string;
  url?: string;
};

export type WiderListeningArea = {
  id: string;
  title: string;
  description: string;
  pieces: WiderListeningPiece[];
};

// Paste the Google Drive PDF link into `url` for each entry.
export const WIDER_LISTENING: WiderListeningArea[] = [
  {
    id: "vocal-music",
    title: "Vocal Music",
    description: "Choral, art song and other vocal repertoire.",
    pieces: [
      { id: "vocal-1", composer: "Composer 1" },
      { id: "vocal-2", composer: "Composer 2" },
    ],
  },
  {
    id: "instrumental-music",
    title: "Instrumental Music",
    description: "Solo and chamber instrumental works.",
    pieces: [
      { id: "instr-1", composer: "Composer 1" },
      { id: "instr-2", composer: "Composer 2" },
    ],
  },
  {
    id: "music-for-film",
    title: "Music for Film",
    description: "Film scores and soundtrack music.",
    pieces: [
      { id: "film-1", composer: "Composer 1" },
      { id: "film-2", composer: "Composer 2" },
    ],
  },
  {
    id: "popular-music-and-jazz",
    title: "Popular Music and Jazz",
    description: "Popular, rock and jazz repertoire.",
    pieces: [
      { id: "pop-1", composer: "Composer 1" },
      { id: "pop-2", composer: "Composer 2" },
    ],
  },
  {
    id: "fusion",
    title: "Fusion",
    description: "Cross-cultural and genre-fusion works.",
    pieces: [
      { id: "fusion-1", composer: "Composer 1" },
      { id: "fusion-2", composer: "Composer 2" },
    ],
  },
  {
    id: "new-directions",
    title: "New Directions",
    description: "20th- and 21st-century experimental music.",
    pieces: [
      { id: "new-1", composer: "Composer 1" },
      { id: "new-2", composer: "Composer 2" },
    ],
  },
];

export function getWiderListeningArea(id: string) {
  return WIDER_LISTENING.find((a) => a.id === id);
}
