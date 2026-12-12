export type CharacterSeries = {
  key: string;
  label: string;
};

export type CharacterItem = {
  name: string;
  seriesKey: string;
  type: string;
  description: string;
  image: string;
};

export const characterSeriesJa: CharacterSeries[] = [
  { key: 'all', label: '全て' },
  { key: 'one-piece', label: 'ワンピース' },
  { key: 'haikyuu', label: 'ハイキュー!!' },
  { key: 'demon-slayer', label: '鬼滅の刃' },
  { key: 'my-hero-academia', label: '僕のヒーローアカデミア' },
  { key: 'ghibli', label: 'ジブリ作品' },
  { key: 'k-pop', label: 'K-POP' },
];

export const charactersJa: CharacterItem[] = [
  { name: 'モンキー・D・ルフィ', seriesKey: 'one-piece', type: 'ENFP', description: '自由を愛する冒険家', image: '🏴‍☠️' },
  { name: 'ロロノア・ゾロ', seriesKey: 'one-piece', type: 'ISTJ', description: '規律正しい剣士', image: '⚔️' },
  { name: 'ナミ', seriesKey: 'one-piece', type: 'ENTJ', description: '戦略的なナビゲーター', image: '🗺️' },
  { name: 'サンジ', seriesKey: 'one-piece', type: 'ESFJ', description: '思いやり深いコック', image: '👨‍🍳' },
  { name: '日向翔陽', seriesKey: 'haikyuu', type: 'ESFP', description: 'エネルギッシュなスパイカー', image: '🏐' },
  { name: '影山飛雄', seriesKey: 'haikyuu', type: 'ISTJ', description: '完璧主義のセッター', image: '👑' },
  { name: '月島蛍', seriesKey: 'haikyuu', type: 'INTP', description: '冷静な分析家', image: '🦕' },
  { name: '菅原孝支', seriesKey: 'haikyuu', type: 'ESFJ', description: '支える副主将', image: '🤝' },
  { name: '竈門炭治郎', seriesKey: 'demon-slayer', type: 'ENFJ', description: '思いやり深い主人公', image: '🔥' },
  { name: '我妻善逸', seriesKey: 'demon-slayer', type: 'ISFP', description: '心優しい雷の使い手', image: '⚡' },
  { name: '嘴平伊之助', seriesKey: 'demon-slayer', type: 'ESTP', description: '野生的な戦士', image: '🐗' },
  { name: '冨岡義勇', seriesKey: 'demon-slayer', type: 'INTJ/ISTP', description: '寡黙な水柱', image: '🌊' },
  { name: '緑谷出久', seriesKey: 'my-hero-academia', type: 'INFP', description: '理想主義のヒーロー', image: '💚' },
  { name: '爆豪勝己', seriesKey: 'my-hero-academia', type: 'ENTJ', description: '野心的なライバル', image: '💥' },
  { name: '轟焦凍', seriesKey: 'my-hero-academia', type: 'INTJ', description: '冷静な戦略家', image: '❄️🔥' },
  { name: '麗日お茶子', seriesKey: 'my-hero-academia', type: 'ENFJ/ESFJ', description: '明るく支え合うヒーロー', image: '✨' },
  { name: '千尋', seriesKey: 'ghibli', type: 'ISFJ', description: '成長する少女', image: '🏮' },
  { name: 'ハウル', seriesKey: 'ghibli', type: 'ENFP', description: '魅力的な魔法使い', image: '🪶' },
  { name: 'トトロ', seriesKey: 'ghibli', type: 'ISFP', description: '優しい森の精霊', image: '🌳' },
  { name: 'BTS RM', seriesKey: 'k-pop', type: 'ENFP', description: 'カリスマ的リーダー', image: '🎤' },
  { name: 'BTS Jin', seriesKey: 'k-pop', type: 'ENFP/ESFJ', description: 'ウィットに富んだお茶目', image: '🎵' },
  { name: 'BTS SUGA', seriesKey: 'k-pop', type: 'INTJ', description: '内向的な天才', image: '🎹' },
  { name: 'TREASURE ヨシ', seriesKey: 'k-pop', type: 'ESFP', description: '明るいエンターテイナー', image: '💎' },
];
