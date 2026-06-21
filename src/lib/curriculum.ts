export type Level = "igcse" | "alevel";

export const LEVEL_META: Record<Level, { name: string; tagline: string; gradient: string; color: string }> = {
  igcse: {
    name: "IGCSE",
    tagline: "IGCSE Music · Syllabus 0410",
    gradient: "var(--gradient-igcse)",
    color: "var(--color-igcse)",
  },
  alevel: {
    name: "A Level",
    tagline: "A-Level Music · Syllabus 9MU0",
    gradient: "var(--gradient-alevel)",
    color: "var(--color-alevel)",
  },
};

export const SUBJECTS: Record<Level, string[]> = {
  igcse: ["Music"],
  alevel: ["Music"],
};

export const FLASHCARDS: Record<Level, Record<string, { q: string; a: string }[]>> = {
  igcse: {
    Music: [
      { q: "What are the four main periods of Western classical music in order?", a: "Baroque (1600–1750), Classical (1750–1820), Romantic (1820–1900), 20th Century / Modern (1900–present)." },
      { q: "Name three characteristics of Baroque music.", a: "Ornamented melodies, basso continuo, terraced dynamics, use of harpsichord, polyphonic texture, fugues." },
      { q: "What is the typical texture of Classical music?", a: "Homophonic — clear melody with chordal accompaniment." },
      { q: "What does 'tonality' mean?", a: "The key of a piece — the system of major or minor keys that gives music a sense of harmonic centre." },
      { q: "Define 'metre' in music.", a: "The recurring pattern of strong and weak beats — e.g. 4/4, 3/4, 6/8." },
      { q: "What is 'call and response' (antiphony)?", a: "A musical conversation where one voice or group plays a phrase and another answers." },
      { q: "Name three common world-music ensembles.", a: "Gamelan (Indonesia), Samba (Brazil), African Drumming (West Africa), Steel Pan (Caribbean)." },
      { q: "What is a 'raga' in Indian classical music?", a: "A melodic framework — a set of notes and rules that define the mood and character of a piece." },
      { q: "Define 'polyphony'.", a: "Two or more independent melodic lines sounding simultaneously." },
      { q: "What is the difference between major and minor tonality?", a: "Major sounds bright / happy; minor sounds darker / sad — the 3rd note of the scale is lowered in minor." },
    ],
  },
  alevel: {
    Music: [
      { q: "Define 'sonata form' and its three main sections.", a: "Exposition (themes presented), Development (themes explored/transformed), Recapitulation (themes return in tonic)." },
      { q: "What is a 'leitmotif' (Wagner)?", a: "A recurring musical theme associated with a particular character, idea, or emotion." },
      { q: "Describe the 'second Viennese school' and its technique.", a: "Schoenberg, Berg, Webern — serialism / twelve-tone technique: all 12 chromatic pitches used equally." },
      { q: "What is 'minimalism' in music?", a: "Repetition of short musical phrases with gradual change (additive / phase processes) — Reich, Glass, Riley." },
      { q: "Explain 'word painting' (madrigalism).", a: "Music that literally reflects the meaning of the words — e.g. rising melody on 'ascend'." },
      { q: "What is 'hemiola'?", a: "A rhythmic device where two bars of 3/4 are perceived as three bars of 2/4 — common in Baroque dances." },
      { q: "Describe the role of a 'fugue subject' and 'answer'.", a: "Subject = main theme stated alone; Answer = subject transposed (usually to dominant) entering in another voice." },
      { q: "What is 'melismatic' vs 'syllabic' text setting?", a: "Melismatic = many notes per syllable; Syllabic = one note per syllable." },
      { q: "Name three extended chromatic chords used in Romantic music.", a: "Neapolitan 6th, Augmented 6th (Italian/French/German), diminished 7th, secondary dominants." },
      { q: "What is 'aleatoric' (chance) music?", a: "Music where some elements are left to chance or performer choice — pioneered by John Cage." },
    ],
  },
};

export type ResourceKind =
  | "Question Paper"
  | "Mark Scheme"
  | "QP & MS"
  | "Insert"
  | "Booklet"
  | "Audio"
  | "Dictation"
  | "Specification"
  | "Exam Exchanges";

export type PaperResource = { label: ResourceKind | string; url?: string };

export type ExamSession = {
  id: string;
  title: string;
  resources: PaperResource[];
};

const gd = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export const PAST_PAPERS: Record<Level, ExamSession[]> = {
  igcse: [
    // Add IGCSE sessions here when provided.
  ],
  alevel: [
    {
      id: "june-2018",
      title: "June 2018",
      resources: [
        { label: "Question Paper", url: gd("17pIVgile_5vSPgwMLie0nSz1HdS4xMqv") },
        { label: "Mark Scheme", url: gd("18_pYF0hfQ4Xv3eQGi3ba7TigmDPCMl5d") },
        { label: "Dictation", url: gd("1hciwfD7jXQ-SIRgjJ8zeNa2mVW1dRv8J") },
        { label: "Audio", url: gd("1DjZA9BjtuLcI-ryVkfPyr5XurmPs2zme") },
      ],
    },
    {
      id: "june-2019",
      title: "June 2019",
      resources: [
        { label: "Question Paper", url: gd("17zoAG6DfiJtQKW_eK7-i_cKV819Ogx1g") },
        { label: "Mark Scheme", url: gd("1_P0PWE3836s6r4t5dxeItwFEkxqk--XL") },
        { label: "Dictation", url: gd("1bwNGYnppNl8FCCYDXggepFrTsE4g0IDl") },
        { label: "Audio", url: gd("17_JkIANjzJQbVD-GmTiCiyu-vLJUUnXk") },
      ],
    },
    {
      id: "oct-2020",
      title: "October 2020",
      resources: [
        { label: "Question Paper", url: gd("1GFUQX2yphIV1VdO2RU8Zv9KsqwUp9m2l") },
        { label: "Mark Scheme", url: gd("19tGhJkS7MR1V5xO9TNgS319eoLg1ir-5") },
        { label: "Booklet", url: gd("1du95bBYUqSsTWJn3EbuqNXFWahcwMNi1") },
        { label: "Dictation", url: gd("13qF7yFP3jLld8VmypPAlYnFZn6WfcKjq") },
        { label: "Audio", url: gd("1aKtwKLUpcR9g1iLtal642ugaDgcdTvvd") },
      ],
    },
    {
      id: "june-2023",
      title: "June 2023",
      resources: [
        { label: "Question Paper", url: gd("1lR6CEICeFjGlkQfhSVIxv0eAwb3IoE5a") },
        { label: "Mark Scheme", url: gd("1sHliWy2AJW688mihaDVD_bXJwDWW-Yqk") },
        { label: "Audio", url: gd("1VGJr7CM3CjInWaaX-7doo_HQHPGpB5AO") },
      ],
    },
    {
      id: "june-2024",
      title: "June 2024",
      resources: [
        { label: "Question Paper", url: gd("1mmqT4VY2ZkhZnF7gA3aYyOLeu4AnVpCd") },
        { label: "Mark Scheme", url: gd("1gsfj4DX4oQGhc7Q2ksC0Vkryqzs52-72") },
        { label: "Audio", url: gd("1R3y5Ga28IuG2-n-0ne7yen1i_zt1g9v0") },
      ],
    },
    {
      id: "june-2025",
      title: "June 2025",
      resources: [
        { label: "Audio", url: gd("13L2bAq03k8962efJAp3sI53De50Sqzcp") },
      ],
    },
  ],
};
