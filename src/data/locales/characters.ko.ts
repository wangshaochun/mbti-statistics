import type { CharacterItem, CharacterSeries } from '../characters';

export const characterSeriesKo: CharacterSeries[] = [
  { key: 'all', label: '전체' },
  { key: 'one-piece', label: '원피스' },
  { key: 'haikyuu', label: '하이큐!!' },
  { key: 'demon-slayer', label: '귀멸의 칼날' },
  { key: 'my-hero-academia', label: '나의 히어로 아카데미아' },
  { key: 'ghibli', label: '지브리 작품' },
  { key: 'k-pop', label: 'K-POP' },
];

export const charactersKo: CharacterItem[] = [
  { name: '몽키 D. 루피', seriesKey: 'one-piece', type: 'ENFP', description: '자유를 사랑하는 모험가', image: '🏴‍☠️' },
  { name: '롤로노아 조로', seriesKey: 'one-piece', type: 'ISTJ', description: '규율을 중시하는 검객', image: '⚔️' },
  { name: '나미', seriesKey: 'one-piece', type: 'ENTJ', description: '전략적인 내비게이터', image: '🗺️' },
  { name: '상디', seriesKey: 'one-piece', type: 'ESFJ', description: '배려심 깊은 요리사', image: '👨‍🍳' },
  { name: '히나타 쇼요', seriesKey: 'haikyuu', type: 'ESFP', description: '에너지 넘치는 스파이커', image: '🏐' },
  { name: '카게야마 토비오', seriesKey: 'haikyuu', type: 'ISTJ', description: '완벽주의 세터', image: '👑' },
  { name: '츠키시마 케이', seriesKey: 'haikyuu', type: 'INTP', description: '냉정한 분석가', image: '🦕' },
  { name: '스가와라 고시', seriesKey: 'haikyuu', type: 'ESFJ', description: '팀을 지탱하는 부주장', image: '🤝' },
  { name: '카마도 탄지로', seriesKey: 'demon-slayer', type: 'ENFJ', description: '배려심 깊은 주인공', image: '🔥' },
  { name: '아가츠마 젠이츠', seriesKey: 'demon-slayer', type: 'ISFP', description: '마음씨 고운 번개 검사', image: '⚡' },
  { name: '하시비라 이노스케', seriesKey: 'demon-slayer', type: 'ESTP', description: '야성적인 전사', image: '🐗' },
  { name: '토미오카 기유', seriesKey: 'demon-slayer', type: 'INTJ/ISTP', description: '과묵한 물기둥', image: '🌊' },
  { name: '미도리야 이즈쿠', seriesKey: 'my-hero-academia', type: 'INFP', description: '이상주의 히어로', image: '💚' },
  { name: '바쿠고 카츠키', seriesKey: 'my-hero-academia', type: 'ENTJ', description: '야심찬 라이벌', image: '💥' },
  { name: '토도로키 쇼토', seriesKey: 'my-hero-academia', type: 'INTJ', description: '냉정한 전략가', image: '❄️🔥' },
  { name: '우라라카 오차코', seriesKey: 'my-hero-academia', type: 'ENFJ/ESFJ', description: '밝게 서로를 응원하는 히어로', image: '✨' },
  { name: '치히로', seriesKey: 'ghibli', type: 'ISFJ', description: '성장하는 소녀', image: '🏮' },
  { name: '하울', seriesKey: 'ghibli', type: 'ENFP', description: '매력적인 마법사', image: '🪶' },
  { name: '토토로', seriesKey: 'ghibli', type: 'ISFP', description: '다정한 숲의 정령', image: '🌳' },
  { name: 'BTS RM', seriesKey: 'k-pop', type: 'ENFP', description: '카리스마 리더', image: '🎤' },
  { name: 'BTS Jin', seriesKey: 'k-pop', type: 'ENFP/ESFJ', description: '재치 넘치는 장난꾸러기', image: '🎵' },
  { name: 'BTS SUGA', seriesKey: 'k-pop', type: 'INTJ', description: '내향적인 천재', image: '🎹' },
  { name: 'TREASURE 요시', seriesKey: 'k-pop', type: 'ESFP', description: '밝은 엔터테이너', image: '💎' },
];
