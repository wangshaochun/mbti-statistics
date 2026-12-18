import type { CharacterItem, CharacterSeries } from '../characters';

export const characterSeriesZh: CharacterSeries[] = [
  { key: 'all', label: '全部' },
  { key: 'literature', label: '经典文学' },
  { key: 'tv', label: '国产剧' },
  { key: 'animation', label: '国产动画' },
  { key: 'games', label: '国产游戏' },
  { key: 'public-figures', label: '中国知名人物', kind: 'real' },
];

export const charactersZh: CharacterItem[] = [
  { name: '孙悟空', seriesKey: 'literature', type: 'ENTP', description: '《西游记》中不肯受陈规束缚，常靠变化和机智破局的齐天大圣。', image: '🐒' },
  { name: '诸葛亮', seriesKey: 'literature', type: 'INTJ', description: '《三国演义》中谋定而后动，常把眼下的局势放进长远计划来考虑。', image: '🪭' },
  { name: '林黛玉', seriesKey: 'literature', type: 'INFP', description: '《红楼梦》中才情敏锐，借诗表达自己不愿随俗的心事。', image: '🌸' },
  { name: '薛宝钗', seriesKey: 'literature', type: 'ISFJ', description: '《红楼梦》中处事周全，常留意旁人的需要和家中的规矩。', image: '🧵' },
  { name: '鲁智深', seriesKey: 'literature', type: 'ESTP', description: '《水浒传》中看见不平便挺身而出，习惯在行动中应对变数。', image: '🌳' },
  { name: '包拯', seriesKey: 'tv', type: 'ISTJ', description: '电视剧《包青天》中重证据、讲法度，即使面对权贵也坚持按案情判断。', image: '⚖️' },
  { name: '安迪', seriesKey: 'tv', type: 'ENTJ', description: '《欢乐颂》中擅长以清晰的目标和果断的决定处理工作危机。', image: '📊' },
  { name: '王熙凤', seriesKey: 'tv', type: 'ESTJ', description: '1987 年版《红楼梦》中主持贾府事务，善于分派人手、落实规矩。', image: '📋' },
  { name: '佟湘玉', seriesKey: 'tv', type: 'ESFJ', description: '《武林外传》中经营同福客栈，既操心生计，也忙着照应伙计。', image: '🏮' },
  { name: '李云龙', seriesKey: 'tv', type: 'ESTP', description: '《亮剑》中善于根据战局临场应变、及时拍板的指挥员。', image: '🧭' },
  { name: '哪吒', seriesKey: 'animation', type: 'ESFP', description: '《哪吒之魔童降世》中情绪直率、行动大胆，不愿让出身替自己做决定。', image: '🔥' },
  { name: '大鱼海棠的椿', seriesKey: 'animation', type: 'INFJ', description: '《大鱼海棠》中坚持自己的道义判断，为偿还救命之恩承担后果。', image: '🐟' },
  { name: '熊二', seriesKey: 'animation', type: 'ENFP', description: '《熊出没》中好奇又热心，常因一时兴起把伙伴带进新冒险。', image: '🐻' },
  { name: '罗小黑', seriesKey: 'animation', type: 'ISFP', description: '《罗小黑战记》中随心行动、珍惜伙伴的小猫妖。', image: '🐈‍⬛' },
  { name: '灰太狼', seriesKey: 'animation', type: 'INTP', description: '《喜羊羊与灰太狼》中总想造出新装置，失败后又换一种办法试验。', image: '🔧' },
  { name: '赵灵儿', seriesKey: 'games', type: 'ENFJ', description: '《仙剑奇侠传》中在个人情感和族人的安危之间承担责任，鼓舞同行的伙伴。', image: '🪷' },
  { name: '魈', seriesKey: 'games', type: 'ISTP', description: '《原神》中寡言独行、习惯以行动守护璃月的夜叉。', image: '🍃' },

  // 名人类型是编辑解读，简介只陈述可查的生平与作品。
  { name: '钱学森', seriesKey: 'public-figures', type: 'INTJ', description: '航天科学家，参与奠定中国导弹与航天事业的基础。', image: '🚀' },
  { name: '陈景润', seriesKey: 'public-figures', type: 'INTP', description: '数学家，以哥德巴赫猜想研究中的陈氏定理而知名。', image: '🔢' },
  { name: '任正非', seriesKey: 'public-figures', type: 'ENTJ', description: '华为创始人，长期参与企业战略与管理。', image: '📡' },
  { name: '马东', seriesKey: 'public-figures', type: 'ENTP', description: '主持人、制作人，以《奇葩说》等辩论综艺为人熟知。', image: '🎙️' },
  { name: '鲁迅', seriesKey: 'public-figures', type: 'INFJ', description: '作家，著有《呐喊》《彷徨》等小说集。', image: '🖋️' },
  { name: '三毛', seriesKey: 'public-figures', type: 'INFP', description: '以《撒哈拉的故事》等散文深受华语读者喜爱的作家。', image: '🏜️' },
  { name: '董卿', seriesKey: 'public-figures', type: 'ENFJ', description: '电视主持人，主持过《中国诗词大会》和《朗读者》。', image: '📖' },
  { name: '沈腾', seriesKey: 'public-figures', type: 'ENFP', description: '喜剧演员，代表作包括《夏洛特烦恼》和《飞驰人生》。', image: '🎭' },
  { name: '袁隆平', seriesKey: 'public-figures', type: 'ISTJ', description: '农业科学家，长期从事杂交水稻育种研究与推广。', image: '🌾' },
  { name: '屠呦呦', seriesKey: 'public-figures', type: 'ISFJ', description: '药学家，因青蒿素相关研究获 2015 年诺贝尔生理学或医学奖。', image: '🌿' },
  { name: '郎平', seriesKey: 'public-figures', type: 'ESTJ', description: '前排球运动员及教练，率中国女排获得里约奥运会冠军。', image: '🏐' },
  { name: '何炅', seriesKey: 'public-figures', type: 'ESFJ', description: '电视主持人，以《快乐大本营》等节目为人熟知。', image: '🎤' },
  { name: '苏炳添', seriesKey: 'public-figures', type: 'ISTP', description: '短跑运动员，在东京奥运会男子百米半决赛跑出 9 秒 83。', image: '👟' },
  { name: '周杰伦', seriesKey: 'public-figures', type: 'ISFP', description: '华语创作歌手，代表作包括《东风破》和《青花瓷》。', image: '🎹' },
  { name: '成龙', seriesKey: 'public-figures', type: 'ESTP', description: '华语动作演员，以《警察故事》等片中的特技和动作喜剧知名。', image: '🎬' },
  { name: '谢娜', seriesKey: 'public-figures', type: 'ESFP', description: '综艺节目主持人，曾长期主持《快乐大本营》。', image: '🎉' },
];
