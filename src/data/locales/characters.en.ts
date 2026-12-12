import type { CharacterItem, CharacterSeries } from '../characters';

export const characterSeriesEn: CharacterSeries[] = [
  { key: 'all', label: 'All' },
  { key: 'one-piece', label: 'One Piece' },
  { key: 'haikyuu', label: 'Haikyuu!!' },
  { key: 'demon-slayer', label: 'Demon Slayer' },
  { key: 'my-hero-academia', label: 'My Hero Academia' },
  { key: 'ghibli', label: 'Ghibli Films' },
  { key: 'k-pop', label: 'K-POP' },
];

export const charactersEn: CharacterItem[] = [
  { name: 'Monkey D. Luffy', seriesKey: 'one-piece', type: 'ENFP', description: 'A freedom-loving adventurer', image: '🏴‍☠️' },
  { name: 'Roronoa Zoro', seriesKey: 'one-piece', type: 'ISTJ', description: 'A disciplined swordsman', image: '⚔️' },
  { name: 'Nami', seriesKey: 'one-piece', type: 'ENTJ', description: 'A strategic navigator', image: '🗺️' },
  { name: 'Sanji', seriesKey: 'one-piece', type: 'ESFJ', description: 'A compassionate cook', image: '👨‍🍳' },
  { name: 'Shoyo Hinata', seriesKey: 'haikyuu', type: 'ESFP', description: 'An energetic spiker', image: '🏐' },
  { name: 'Tobio Kageyama', seriesKey: 'haikyuu', type: 'ISTJ', description: 'A perfectionist setter', image: '👑' },
  { name: 'Kei Tsukishima', seriesKey: 'haikyuu', type: 'INTP', description: 'A calm analyst', image: '🦕' },
  { name: 'Koshi Sugawara', seriesKey: 'haikyuu', type: 'ESFJ', description: 'A supportive vice-captain', image: '🤝' },
  { name: 'Tanjiro Kamado', seriesKey: 'demon-slayer', type: 'ENFJ', description: 'A compassionate protagonist', image: '🔥' },
  { name: 'Zenitsu Agatsuma', seriesKey: 'demon-slayer', type: 'ISFP', description: 'A kind-hearted lightning wielder', image: '⚡' },
  { name: 'Inosuke Hashibira', seriesKey: 'demon-slayer', type: 'ESTP', description: 'A feral warrior', image: '🐗' },
  { name: 'Giyu Tomioka', seriesKey: 'demon-slayer', type: 'INTJ/ISTP', description: 'A silent Water Hashira', image: '🌊' },
  { name: 'Izuku Midoriya', seriesKey: 'my-hero-academia', type: 'INFP', description: 'An idealistic hero', image: '💚' },
  { name: 'Katsuki Bakugo', seriesKey: 'my-hero-academia', type: 'ENTJ', description: 'An ambitious rival', image: '💥' },
  { name: 'Shoto Todoroki', seriesKey: 'my-hero-academia', type: 'INTJ', description: 'A calm strategist', image: '❄️🔥' },
  { name: 'Ochaco Uraraka', seriesKey: 'my-hero-academia', type: 'ENFJ/ESFJ', description: 'A bright, supportive hero', image: '✨' },
  { name: 'Chihiro', seriesKey: 'ghibli', type: 'ISFJ', description: 'A girl who grows through her journey', image: '🏮' },
  { name: 'Howl', seriesKey: 'ghibli', type: 'ENFP', description: 'A charismatic wizard', image: '🪶' },
  { name: 'Totoro', seriesKey: 'ghibli', type: 'ISFP', description: 'A gentle forest spirit', image: '🌳' },
  { name: 'BTS RM', seriesKey: 'k-pop', type: 'ENFP', description: 'A charismatic leader', image: '🎤' },
  { name: 'BTS Jin', seriesKey: 'k-pop', type: 'ENFP/ESFJ', description: 'A witty, playful charmer', image: '🎵' },
  { name: 'BTS SUGA', seriesKey: 'k-pop', type: 'INTJ', description: 'An introverted genius', image: '🎹' },
  { name: 'TREASURE Yoshi', seriesKey: 'k-pop', type: 'ESFP', description: 'A bright entertainer', image: '💎' },
];
