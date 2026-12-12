import type { CharacterItem, CharacterSeries } from '../characters';

export const characterSeriesZh: CharacterSeries[] = [
  { key: 'all', label: '全部' },
  { key: 'one-piece', label: '海贼王' },
  { key: 'haikyuu', label: '排球少年!!' },
  { key: 'demon-slayer', label: '鬼灭之刃' },
  { key: 'my-hero-academia', label: '我的英雄学院' },
  { key: 'ghibli', label: '吉卜力作品' },
  { key: 'k-pop', label: 'K-POP' },
];

export const charactersZh: CharacterItem[] = [
  { name: '蒙奇·D·路飞', seriesKey: 'one-piece', type: 'ENFP', description: '热爱自由的冒险家', image: '🏴‍☠️' },
  { name: '罗罗诺亚·索隆', seriesKey: 'one-piece', type: 'ISTJ', description: '恪守纪律的剑士', image: '⚔️' },
  { name: '娜美', seriesKey: 'one-piece', type: 'ENTJ', description: '善于谋划的航海士', image: '🗺️' },
  { name: '山治', seriesKey: 'one-piece', type: 'ESFJ', description: '体贴入微的厨师', image: '👨‍🍳' },
  { name: '日向翔阳', seriesKey: 'haikyuu', type: 'ESFP', description: '精力充沛的扣球手', image: '🏐' },
  { name: '影山飞雄', seriesKey: 'haikyuu', type: 'ISTJ', description: '完美主义的二传手', image: '👑' },
  { name: '月岛萤', seriesKey: 'haikyuu', type: 'INTP', description: '冷静的分析者', image: '🦕' },
  { name: '菅原孝支', seriesKey: 'haikyuu', type: 'ESFJ', description: '支撑队伍的副队长', image: '🤝' },
  { name: '灶门炭治郎', seriesKey: 'demon-slayer', type: 'ENFJ', description: '心地善良的主角', image: '🔥' },
  { name: '我妻善逸', seriesKey: 'demon-slayer', type: 'ISFP', description: '心地善良的雷之剑士', image: '⚡' },
  { name: '嘴平伊之助', seriesKey: 'demon-slayer', type: 'ESTP', description: '野性十足的战士', image: '🐗' },
  { name: '富冈义勇', seriesKey: 'demon-slayer', type: 'INTJ/ISTP', description: '沉默寡言的水柱', image: '🌊' },
  { name: '绿谷出久', seriesKey: 'my-hero-academia', type: 'INFP', description: '理想主义的英雄', image: '💚' },
  { name: '爆豪胜己', seriesKey: 'my-hero-academia', type: 'ENTJ', description: '野心勃勃的对手', image: '💥' },
  { name: '轰焦冻', seriesKey: 'my-hero-academia', type: 'INTJ', description: '冷静的战略家', image: '❄️🔥' },
  { name: '丽日御茶子', seriesKey: 'my-hero-academia', type: 'ENFJ/ESFJ', description: '开朗互助的英雄', image: '✨' },
  { name: '千寻', seriesKey: 'ghibli', type: 'ISFJ', description: '不断成长的少女', image: '🏮' },
  { name: '哈尔', seriesKey: 'ghibli', type: 'ENFP', description: '魅力十足的魔法师', image: '🪶' },
  { name: '龙猫', seriesKey: 'ghibli', type: 'ISFP', description: '温柔的森林精灵', image: '🌳' },
  { name: 'BTS RM', seriesKey: 'k-pop', type: 'ENFP', description: '魅力型领袖', image: '🎤' },
  { name: 'BTS Jin', seriesKey: 'k-pop', type: 'ENFP/ESFJ', description: '机智风趣的开心果', image: '🎵' },
  { name: 'BTS SUGA', seriesKey: 'k-pop', type: 'INTJ', description: '内向的天才', image: '🎹' },
  { name: 'TREASURE YOSHI', seriesKey: 'k-pop', type: 'ESFP', description: '开朗的表演者', image: '💎' },
];
