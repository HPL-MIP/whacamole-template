export const TOTAL_HOLES = 9;
export const GAME_DURATION = 30;

export const MOLE_TYPES = [
  { emoji: "🐭", points: 10, color: "from-amber-400 to-amber-600",  label: "Mole",     speed: 1   },
  { emoji: "🐹", points: 20, color: "from-pink-400 to-pink-600",    label: "Hamster",  speed: 1.4 },
  { emoji: "🦔", points: 30, color: "from-purple-400 to-purple-600",label: "Hedgehog", speed: 1.8 },
  { emoji: "💎", points: 50, color: "from-cyan-300 to-blue-500",    label: "GEM!",     speed: 2.2 },
];

export const DIFFICULTIES = [
  { label: "Easy",   baseInterval: 1400, moleVisibleTime: 1800 },
  { label: "Medium", baseInterval: 1000, moleVisibleTime: 1300 },
  { label: "Hard",   baseInterval: 700,  moleVisibleTime: 900  },
  { label: "Insane", baseInterval: 450,  moleVisibleTime: 620  },
];


export const CONFIG = {
  header: {
    brandName: "Header",
  },
  subtitle: {
    line1: "SUB-TITLE COUNTER",
    line2: "SUB-TITLE",
  },
  game: {
    totalHits: 5,
    spawnInterval: 1200,
    hideDelay: 1800,
  },
  cta: {
    label: "SHOP NOW",
    href: "https://thrivecausemetics.com",
  },
};
 