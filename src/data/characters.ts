export type CharacterSeries = {
  key: string;
  label: string;
  kind?: 'real';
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
  { key: 'public-figures', label: '日本の著名人', kind: 'real' },
];

export const charactersJa: CharacterItem[] = [
  { name: 'モンキー・D・ルフィ', seriesKey: 'one-piece', type: 'ENFP', description: '自由を愛する冒険家', image: '🏴‍☠️' },
  { name: 'ロロノア・ゾロ', seriesKey: 'one-piece', type: 'ISTJ', description: '規律正しい剣士', image: '⚔️' },
  { name: 'ナミ', seriesKey: 'one-piece', type: 'ENTJ', description: '戦略的なナビゲーター', image: '🗺️' },
  { name: 'サンジ', seriesKey: 'one-piece', type: 'ESFJ', description: '思いやり深いコック', image: '👨‍🍳' },
  { name: 'ウソップ', seriesKey: 'one-piece', type: 'ENTP', description: '機転と発明でピンチを切り抜ける狙撃手', image: '🎯' },
  { name: '日向翔陽', seriesKey: 'haikyuu', type: 'ESFP', description: 'エネルギッシュなスパイカー', image: '🏐' },
  { name: '影山飛雄', seriesKey: 'haikyuu', type: 'ISTJ', description: '完璧主義のセッター', image: '👑' },
  { name: '月島蛍', seriesKey: 'haikyuu', type: 'INTP', description: '冷静な分析家', image: '🦕' },
  { name: '菅原孝支', seriesKey: 'haikyuu', type: 'ESFJ', description: '支える副主将', image: '🤝' },
  { name: '竈門炭治郎', seriesKey: 'demon-slayer', type: 'ENFJ', description: '思いやり深い主人公', image: '🔥' },
  { name: '我妻善逸', seriesKey: 'demon-slayer', type: 'ISFP', description: '心優しい雷の使い手', image: '⚡' },
  { name: '嘴平伊之助', seriesKey: 'demon-slayer', type: 'ESTP', description: '野生的な戦士', image: '🐗' },
  { name: '冨岡義勇', seriesKey: 'demon-slayer', type: 'ISTP', description: '寡黙な水柱', image: '🌊' },
  { name: '産屋敷耀哉', seriesKey: 'demon-slayer', type: 'INFJ', description: '穏やかに隊士を導く鬼殺隊の当主', image: '🌿' },
  { name: '緑谷出久', seriesKey: 'my-hero-academia', type: 'INFP', description: '理想主義のヒーロー', image: '💚' },
  { name: '爆豪勝己', seriesKey: 'my-hero-academia', type: 'ENTJ', description: '野心的なライバル', image: '💥' },
  { name: '轟焦凍', seriesKey: 'my-hero-academia', type: 'INTJ', description: '冷静な戦略家', image: '❄️🔥' },
  { name: '麗日お茶子', seriesKey: 'my-hero-academia', type: 'ESFJ', description: '明るく支え合うヒーロー', image: '✨' },
  { name: '飯田天哉', seriesKey: 'my-hero-academia', type: 'ESTJ', description: '規律を重んじる1年A組の学級委員長', image: '👓' },
  { name: '千尋', seriesKey: 'ghibli', type: 'ISFJ', description: '成長する少女', image: '🏮' },
  { name: 'ハウル', seriesKey: 'ghibli', type: 'ENFP', description: '魅力的な魔法使い', image: '🪶' },
  { name: 'トトロ', seriesKey: 'ghibli', type: 'ISFP', description: '優しい森の精霊', image: '🌳' },

  // 著名人のタイプは編集上の推測で、本人が公表した診断結果ではない。
  { name: '黒澤明', seriesKey: 'public-figures', type: 'INTJ', description: '『七人の侍』や『羅生門』を手がけた映画監督', image: '🎬' },
  { name: '湯川秀樹', seriesKey: 'public-figures', type: 'INTP', description: '中間子の存在を予言し、日本人初のノーベル賞を受賞した物理学者', image: '⚛️' },
  { name: '織田信長', seriesKey: 'public-figures', type: 'ENTJ', description: '安土城を築き、天下統一を進めた戦国大名', image: '🏯' },
  { name: 'タモリ', seriesKey: 'public-figures', type: 'ENTP', description: '『笑っていいとも！』や『ブラタモリ』で知られるタレント', image: '🕶️' },
  { name: '宮沢賢治', seriesKey: 'public-figures', type: 'INFJ', description: '『銀河鉄道の夜』や『注文の多い料理店』を書いた詩人・童話作家', image: '🌌' },
  { name: '宇多田ヒカル', seriesKey: 'public-figures', type: 'INFP', description: '『First Love』などで知られるシンガーソングライター', image: '🎧' },
  { name: '黒柳徹子', seriesKey: 'public-figures', type: 'ENFJ', description: '『徹子の部屋』の司会者で、『窓ぎわのトットちゃん』の著者', image: '🎙️' },
  { name: '大泉洋', seriesKey: 'public-figures', type: 'ENFP', description: '『水曜どうでしょう』に出演し、TEAM NACSでも活動する俳優', image: '🎭' },
  { name: 'イチロー', seriesKey: 'public-figures', type: 'ISTJ', description: '米大リーグでシーズン262安打を記録した元プロ野球選手', image: '⚾' },
  { name: '上皇后美智子', seriesKey: 'public-figures', type: 'ISFJ', description: '国際児童図書評議会（IBBY）の活動に長年関わってきた上皇后', image: '📚' },
  { name: '野村克也', seriesKey: 'public-figures', type: 'ESTJ', description: '捕手として三冠王に輝き、監督としてヤクルトを3度の日本一に導いた', image: '🧢' },
  { name: '吉永小百合', seriesKey: 'public-figures', type: 'ESFJ', description: '『キューポラのある街』などに出演し、原爆詩の朗読も続ける俳優', image: '🎞️' },
  { name: '佐藤琢磨', seriesKey: 'public-figures', type: 'ISTP', description: 'インディ500で2度優勝したレーシングドライバー', image: '🏎️' },
  { name: '草間彌生', seriesKey: 'public-figures', type: 'ISFP', description: '水玉模様や鏡を使ったインスタレーションで知られる芸術家', image: '🎨' },
  { name: '本田宗一郎', seriesKey: 'public-figures', type: 'ESTP', description: '本田技研工業を創業した技術者・実業家', image: '🏍️' },
  { name: '渡辺直美', seriesKey: 'public-figures', type: 'ESFP', description: 'ビヨンセのものまねで広く知られるようになったコメディアン', image: '💃' },
];
