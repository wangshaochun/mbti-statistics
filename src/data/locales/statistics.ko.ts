import type { CareerStat, RegionalStats } from '../statistics';

export const regionalStatsKo: RegionalStats = {
  countryStats: [
    { type: 'ISTJ', percentage: 10.7, color: 'bg-blue-300' },
    { type: 'ISTP', percentage: 9.7, color: 'bg-orange-200' },
    { type: 'ISFP', percentage: 9.2, color: 'bg-orange-500' },
    { type: 'INTJ', percentage: 7.9, color: 'bg-purple-300' },
    { type: 'INTP', percentage: 6.7, color: 'bg-purple-400' },
    { type: 'INFP', percentage: 6.3, color: 'bg-green-400' },
    { type: 'ENTJ', percentage: 6.1, color: 'bg-purple-200' },
    { type: 'ISFJ', percentage: 5.8, color: 'bg-blue-500' },
    { type: 'ESTJ', percentage: 5.6, color: 'bg-blue-200' },
    { type: 'ESFP', percentage: 5.5, color: 'bg-orange-400' },
    { type: 'ENFP', percentage: 5.2, color: 'bg-green-500' },
    { type: 'ESTP', percentage: 4.6, color: 'bg-orange-300' },
    { type: 'INFJ', percentage: 4.4, color: 'bg-green-200' },
    { type: 'ENTP', percentage: 4.3, color: 'bg-purple-500' },
    { type: 'ENFJ', percentage: 4.3, color: 'bg-green-300' },
    { type: 'ESFJ', percentage: 3.6, color: 'bg-blue-400' },
  ],
  diffHighlightType: 'ISTP',
  rareThreshold: 4.4,
  dimensions: {
    ei: '44.4% : 55.6%',
    sn: '53.8% : 46.2%',
    tf: '53.5% : 46.5%',
    jp: '50.1% : 49.9%',
  },
  categories: {
    explorer: '29.0%',
    sentinel: '25.7%',
    analyst: '25.0%',
    diplomat: '20.2%',
  },
};

export const careerStatsKo: CareerStat[] = [
  {
    career: '교육·학계 및 공무원',
    types: ['ISTJ', 'ISFJ', 'ESTJ', 'ENFJ'],
    reason:
      '한국의 교육 현장과 공공기관에서는 체계적인 행정 처리, 공정성, 높은 책임감이 중시됩니다. 한국에서 가장 비율이 높은 ISTJ와 세심한 배려심을 갖춘 ISFJ는 교직과 교육 행정에서 탄탄한 신뢰를 받으며, ENFJ와 ESTJ는 학생 지도 및 학사 조직 운영에서 뛰어난 리더십을 발휘합니다.',
  },
  {
    career: 'IT·소프트웨어 및 반도체 엔지니어링',
    types: ['INTJ', 'ISTP', 'INTP', 'ISTJ'],
    reason:
      '판교 테크노밸리를 비롯한 한국의 IT·플랫폼 기업과 반도체·모빌리티 등 첨단 제조 연구소에서는 빠른 문제 해결력과 정교한 기술 완성도가 요구됩니다. 효율성을 극대화하는 ISTP와 논리적 설계에 강한 INTJ·INTP가 개발 및 아키텍처 분야에서 두각을 나타내며, ISTJ는 품질 보증과 시스템 안정성 유지에서 핵심 역할을 맡습니다.',
  },
  {
    career: '영업·마케팅 및 커머스',
    types: ['ESTP', 'ENFP', 'ENTJ', 'ESFP'],
    reason:
      '트렌드 변화가 매우 빠른 한국 유통·이커머스 및 B2B 영업 환경에서는 순발력과 데이터 기반의 성과 창출이 동시에 요구됩니다. 현실 감각과 협상력이 뛰어난 ESTP, 바이럴 마케팅과 브랜드 기획에 강한 ENFP·ESFP, 그리고 목표 달성 지향적인 ENTJ가 높은 성과를 내는 경향이 있습니다.',
  },
  {
    career: '의료·간호 및 심리상담',
    types: ['ISFJ', 'ISTJ', 'ISFP', 'INFJ'],
    reason:
      '고도의 전문성과 신속·정확한 처치가 요구되는 한국의 대형 병원 및 의료 현장에서는 매뉴얼 준수에 철저한 ISTJ와 헌신적이고 세심한 ISFJ가 중심을 잡습니다. 또한 최근 수요가 급증한 심리상담 및 멘탈케어 분야에서는 내면의 공감을 중시하는 INFJ와 온화한 ISFP의 활약이 두드러집니다.',
  },
  {
    career: 'K-콘텐츠·디자인 및 미디어',
    types: ['ISFP', 'INFP', 'ENFP', 'INTP'],
    reason:
      '웹툰, K-POP, 영상 프로덕션, UX/UI 디자인 등 글로벌 경쟁력을 갖춘 한국 크리에이티브 산업에서는 감각적인 미학과 독창적인 스토리텔링이 핵심입니다. 미적 감각이 뛰어난 ISFP와 서사 구축에 강한 INFP가 아티스트·작가·디자이너로 많이 분포하며, ENFP와 INTP는 콘텐츠 PD 및 기획 분야에서 강점을 보입니다.',
  },
  {
    career: '대기업 경영·재무 및 전략 기획',
    types: ['ESTJ', 'ENTJ', 'ISTJ', 'INTJ'],
    reason:
      '한국 주요 기업 그룹의 기획조정실, 재무·인사 및 경영진에서는 명확한 성과 지표(KPI) 관리와 추진력이 필수적입니다. 조직 관리와 실행력에 강한 ESTJ와 대담한 비전을 제시하는 ENTJ가 임원 및 팀장급에서 높은 비율을 차지하며, 치밀한 리스크 관리를 담당하는 ISTJ·INTJ가 전략 기획을 뒷받침합니다.',
  },
  {
    career: 'R&D 연구·데이터 사이언스 및 금융 분석',
    types: ['INTJ', 'INTP', 'ISTJ', 'ISTP'],
    reason:
      '바이오, AI, 금융 퀀트 및 산업 연구원 등 고도의 분석력이 필요한 직무에서는 사실 기반(S/T)의 검증과 미래 지향적 모델링(N/T)이 결합됩니다. INTJ와 INTP는 알고리즘 고도화와 선행 기술 연구를 주도하며, ISTJ와 ISTP는 정밀한 데이터 엔지니어링과 실증 분석에서 강점을 발휘합니다.',
  },
];
