export type CareerStat = {
  career: string;
  types: string[];
  reason: string;
};

export type TypeStatItem = {
  type: string;
  percentage: number;
  color: string;
};

export type RegionalStats = {
  countryStats: TypeStatItem[];
  diffHighlightType: string;
  rareThreshold: number;
  dimensions: {
    ei: string;
    sn: string;
    tf: string;
    jp: string;
  };
  categories: {
    diplomat: string;
    explorer: string;
    analyst: string;
    sentinel: string;
  };
};

export const globalStatsData: TypeStatItem[] = [
  { type: 'ISFJ', percentage: 13, color: 'bg-blue-500' },
  { type: 'ISTJ', percentage: 13, color: 'bg-blue-300' },
  { type: 'ESFJ', percentage: 12, color: 'bg-blue-400' },
  { type: 'ESTJ', percentage: 11, color: 'bg-blue-200' },
  { type: 'ISFP', percentage: 8, color: 'bg-orange-500' },
  { type: 'ESFP', percentage: 7, color: 'bg-orange-400' },
  { type: 'ENFP', percentage: 7, color: 'bg-green-500' },
  { type: 'ISTP', percentage: 5, color: 'bg-orange-200' },
  { type: 'INFP', percentage: 4, color: 'bg-green-400' },
  { type: 'ESTP', percentage: 4, color: 'bg-orange-300' },
  { type: 'INTP', percentage: 3, color: 'bg-purple-400' },
  { type: 'ENTP', percentage: 3, color: 'bg-purple-500' },
  { type: 'ENTJ', percentage: 3, color: 'bg-purple-200' },
  { type: 'INTJ', percentage: 2, color: 'bg-purple-300' },
  { type: 'ENFJ', percentage: 2, color: 'bg-green-300' },
  { type: 'INFJ', percentage: 1, color: 'bg-green-200' },
];

export const regionalStatsJa: RegionalStats = {
  countryStats: [
    { type: 'INFP', percentage: 16.44, color: 'bg-green-400' },
    { type: 'ENFP', percentage: 13.79, color: 'bg-green-500' },
    { type: 'INTP', percentage: 7.19, color: 'bg-purple-400' },
    { type: 'ISFJ', percentage: 6.81, color: 'bg-blue-500' },
    { type: 'INFJ', percentage: 6.79, color: 'bg-green-200' },
    { type: 'ESFJ', percentage: 6.75, color: 'bg-blue-400' },
    { type: 'ISFP', percentage: 6.74, color: 'bg-orange-500' },
    { type: 'ESFP', percentage: 6.01, color: 'bg-orange-400' },
    { type: 'ENFJ', percentage: 5.59, color: 'bg-green-300' },
    { type: 'ENTP', percentage: 5.18, color: 'bg-purple-500' },
    { type: 'INTJ', percentage: 3.69, color: 'bg-purple-300' },
    { type: 'ISTJ', percentage: 3.57, color: 'bg-blue-300' },
    { type: 'ESTJ', percentage: 3.38, color: 'bg-blue-200' },
    { type: 'ISTP', percentage: 2.87, color: 'bg-orange-200' },
    { type: 'ESTP', percentage: 2.62, color: 'bg-orange-300' },
    { type: 'ENTJ', percentage: 2.57, color: 'bg-purple-200' },
  ],
  diffHighlightType: 'ENFP',
  rareThreshold: 4,
  dimensions: {
    ei: '48% : 52%',
    sn: '35% : 65%',
    tf: '29% : 71%',
    jp: '32% : 68%',
  },
  categories: {
    diplomat: '42.61%',
    explorer: '22.24%',
    sentinel: '20.51%',
    analyst: '18.63%',
  },
};

export const careerStatsJa: CareerStat[] = [
  {
    career: '教育関係',
    types: ['ISFJ', 'ESFJ', 'ESTJ'],
    reason:
      '日本の教育現場では、「規律」「責任感」「献身性」「協調性」が重視されます。ISFJとESFJは献身的で面倒見が良い保護者のようなタイプであり、特に小学校教育で多く見られると推定されます。ESTJは組織の規律を重んじるため、管理職や厳格な指導を求める環境で多い傾向があります。',
  },
  {
    career: 'IT・エンジニア',
    types: ['ISTJ', 'INTJ', 'INTP', 'ISTP'],
    reason:
      'これは世界的に共通する傾向です。論理的思考（T）と内省的（I）な性質が強く要求されます。特に日本では、正確さと持続性を重んじるISTJが、堅実なシステム開発や品質管理の分野で非常に多いと推測されます。INTJとINTPは複雑なシステム構築や研究開発部門で力を発揮します。',
  },
  {
    career: '営業・販売',
    types: ['ESFJ', 'ESTP', 'ESTJ'],
    reason:
      '日本の営業職は、単なる「販売」ではなく、「顧客との長期的な信頼関係（関係性構築）」が極めて重要視されます。この点で、協調性と共感力に優れるESFJが非常に適しています。また、現実的で駆け引きが得意なESTP、そして目標達成志向が強く勤勉なESTJも多いとされています。',
  },
  {
    career: '医療・介護',
    types: ['ISFJ', 'ESFJ', 'ISFP'],
    reason:
      'これはほぼ世界で一致する傾向です。特に「献身性」と「細やかな気配り」を美徳とする日本の医療・介護現場では、ISFJが最も典型的なタイプだと考えられます。ESFJはチームのまとめ役や患者様とのコミュニケーション役として、ISFPは優しくて患者本位のケアを提供するタイプとして多く存在します。',
  },
  {
    career: 'クリエイティブ',
    types: ['INFP', 'ISFP', 'INTP'],
    reason:
      '内面的な価値観や情感を表現するINFPやISFPは、作家、画家、ミュージシャンなどに多いタイプです。INTPは独創的な発想で既存の枠組みを破るようなコンセプト作りを得意とします。日本の「職人気質」はISTPが強く関与している分野でもあります。',
  },
  {
    career: '管理・経営',
    types: ['ESTJ', 'ENTJ', 'ISTJ'],
    reason:
      '日本の管理職は、世界的に見てもESTJ（「管理者」タイプ）の割合が非常に高いと言われています。その理由は、組織の秩序と伝統を重んじ、責任感が強く、実用的な業務執行を得意とする点が、日本の企業風土に合致するためです。ENTJはより革新的で戦略的な経営者や起業家に、ISTJは財務や管理部門の責任者に見られる傾向があります。',
  },
  {
    career: '研究・分析',
    types: ['INTJ', 'INTP', 'ISTJ'],
    reason:
      'この分野も世界的な傾向と大きくは変わりません。理論と未来志向のINTJ、論理と可能性を追求するINTPが、アカデミックな研究や基礎研究部門で核心を担います。一方、事実とデータを正確に積み上げることを得意とするISTJは、市場調査、データ分析、品質管理などの分野で重要な役割を果たしています。',
  },
];
