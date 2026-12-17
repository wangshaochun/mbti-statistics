import type { CareerStat, RegionalStats } from '../statistics';

export const regionalStatsZh: RegionalStats = {
  countryStats: [
    { type: 'INFP', percentage: 10.63, color: 'bg-green-400' },
    { type: 'ESFJ', percentage: 10.16, color: 'bg-blue-400' },
    { type: 'ISFJ', percentage: 9.52, color: 'bg-blue-500' },
    { type: 'ENFP', percentage: 9.43, color: 'bg-green-500' },
    { type: 'ISFP', percentage: 8.41, color: 'bg-orange-500' },
    { type: 'ESFP', percentage: 6.81, color: 'bg-orange-400' },
    { type: 'INTP', percentage: 5.71, color: 'bg-purple-400' },
    { type: 'ENFJ', percentage: 5.69, color: 'bg-green-300' },
    { type: 'INFJ', percentage: 5.6, color: 'bg-green-200' },
    { type: 'ESTJ', percentage: 5.41, color: 'bg-blue-200' },
    { type: 'ISTJ', percentage: 4.74, color: 'bg-blue-300' },
    { type: 'ENTP', percentage: 4.35, color: 'bg-purple-500' },
    { type: 'INTJ', percentage: 3.74, color: 'bg-purple-300' },
    { type: 'ISTP', percentage: 3.59, color: 'bg-orange-200' },
    { type: 'ESTP', percentage: 3.2, color: 'bg-orange-300' },
    { type: 'ENTJ', percentage: 3.03, color: 'bg-purple-200' },
  ],
  diffHighlightType: 'INFP',
  rareThreshold: 4,
  dimensions: {
    ei: '44.9% : 55.1%',
    sn: '53.0% : 47.0%',
    tf: '37.8% : 62.2%',
    jp: '54.9% : 45.1%',
  },
  categories: {
    diplomat: '31.35%',
    sentinel: '29.83%',
    explorer: '22.01%',
    analyst: '16.83%',
  },
};

export const careerStatsZh: CareerStat[] = [
  {
    career: '教育与培训行业',
    types: ['ISFJ', 'ESFJ', 'ENFJ', 'ISTJ'],
    reason:
      '在中国的基础教育、高校教学及职业培训体系中，既强调扎实的教学基本功与责任心，也重视家校沟通与学生心理引导。ISFJ 与 ESFJ 细致耐心、极具责任感，在中小学教师与班主任群体中占比突出；ENFJ 擅长启发式教学与生涯规划，而 ISTJ 则在理科教学、教研管理与教务规范化中表现稳健。',
  },
  {
    career: '互联网·IT与硬科技研发',
    types: ['INTJ', 'INTP', 'ISTJ', 'ENTP'],
    reason:
      '中国庞大的数字经济、互联网大厂与人工智能、半导体等硬科技产业，对系统架构能力与高强度技术攻坚提出了极高要求。INTP 与 INTJ 在算法研究、大模型开发与复杂系统架构中占据核心位置；ISTJ 凭借严谨的执行力成为后端工程、运维与质量保障（QA）的中坚力量；ENTP 则活跃于产品创新与技术创业领域。',
  },
  {
    career: '市场营销·商务拓展与电商运营',
    types: ['ESFJ', 'ESTP', 'ENFP', 'ENTJ'],
    reason:
      '在中国快节奏的商业环境中，大客户销售（ToB 政企/大客户）极为看重长期信任与人脉维护，擅长共情与资源协调的 ESFJ 极具优势；而在直播电商、新消费品牌增长与渠道拓展中，反应敏锐、善于捕捉风口的 ESTP 与富有创意感染力的 ENFP 表现亮眼，ENTJ 则常担任销售总监或商业化负责人。',
  },
  {
    career: '医疗健康与临床护理',
    types: ['ISFJ', 'ISTJ', 'ESFJ', 'INFJ'],
    reason:
      '国内三甲医院及各级医疗机构工作强度大、流程规范严密，要求从业者兼具严谨的专业素养与深切的人文关怀。ISFJ 与 ESFJ 在临床护理、全科诊疗与医患沟通中展现出极强的同理心与奉献精神；ISTJ 在外科、检验影像及循证医学操作中高度可靠；INFJ 则在心理咨询与身心医学领域快速增长。',
  },
  {
    career: '数字文创·新媒体与设计',
    types: ['INFP', 'ENFP', 'ISFP', 'INTP'],
    reason:
      '随着短视频、游戏动漫、国潮设计及自媒体内容生态的繁荣，中国年轻一代的 INFP 与 ENFP 在文案创作、IP 孵化、影视编导与独立艺术领域高度聚集。ISFP 擅长视觉设计、摄影与手工艺美学，而 INTP 与 ISTP 则在游戏策划、交互设计及特效技术制作中大放异彩。',
  },
  {
    career: '企业管理·金融与体制内行政',
    types: ['ESTJ', 'ISTJ', 'ENTJ', 'ESFJ'],
    reason:
      '在大型国有企业、金融机构、行政机关及成熟民企中，组织协同、合规风控与目标落地至关重要。ESTJ 与 ISTJ 凭借严谨的规则意识、统筹执行力与稳健作风，在行政管理、财务审计与项目运营中占比极高；而在高速成长的科技企业与创投圈，极具战略野心与变革魄力的 ENTJ 则是典型的领军人物。',
  },
  {
    career: '科研院所·数据分析与战略咨询',
    types: ['INTJ', 'INTP', 'ISTJ', 'ENTJ'],
    reason:
      '在高校科研院所、智库、量化金融及商业数据分析领域，深度逻辑推演与实证研究能力是核心竞争力。INTJ 与 INTP 擅长从海量信息中提炼底层规律、构建理论与预测模型；ISTJ 在精算、统计核查与行业研报撰写中严谨扎实；ENTJ 则擅长将研究成果转化为商业战略与政策建议。',
  },
];
