import type { CareerCatalogCategory } from '../careerCatalog';

export const careerCatalogKo: CareerCatalogCategory[] = [
  {
    name: '비즈니스·경영',
    careers: [
      { name: '경영자·창업가', description: '조직을 이끌고 전략을 수립', bestTypes: ['ENTJ', 'INTJ', 'ESTJ', 'ENTP'], goodTypes: ['ENFJ', 'ISTJ', 'ESTP'] },
      { name: '경영 컨설턴트', description: '기업의 과제를 분석하고 해결책을 제시', bestTypes: ['ENTJ', 'INTJ', 'ENTP', 'ESTJ'], goodTypes: ['INTP', 'ENFJ', 'ISTJ'] },
      { name: '프로젝트 매니저', description: '프로젝트 전반을 관리하고 목표 달성으로 이끔', bestTypes: ['ENTJ', 'ESTJ', 'INTJ', 'ISTJ'], goodTypes: ['ENFJ', 'ENTP', 'ESTP'] },
      { name: '영업·세일즈', description: '고객과의 관계를 구축하고 제품이나 서비스를 제안', bestTypes: ['ENFP', 'ESTP', 'ESFP', 'ENFJ'], goodTypes: ['ENTP', 'ESFJ', 'ENTJ'] },
      { name: '마케팅', description: '시장을 분석하고 전략적으로 제품을 홍보', bestTypes: ['ENFP', 'ENTP', 'ENTJ', 'ENFJ'], goodTypes: ['INTJ', 'INFJ', 'ESTP'] },
    ],
  },
  {
    name: '교육·지원',
    careers: [
      { name: '교사·강사', description: '지식을 전달하고 학생의 성장을 지원', bestTypes: ['ENFJ', 'INFJ', 'ENFP', 'ESFJ'], goodTypes: ['ISFJ', 'INFP', 'ENTJ'] },
      { name: '카운슬러', description: '사람들의 고민에 다가가 해결을 지원', bestTypes: ['INFJ', 'INFP', 'ENFJ', 'ISFJ'], goodTypes: ['ENFP', 'ESFJ', 'INTP'] },
      { name: '코치·트레이너', description: '개인과 팀의 역량 개발을 지원', bestTypes: ['ENFJ', 'ENFP', 'ENTJ', 'ESFJ'], goodTypes: ['INFJ', 'ESTJ', 'ESTP'] },
      { name: '인사·HR', description: '채용과 인재 육성으로 조직을 지원', bestTypes: ['ENFJ', 'ESFJ', 'INFJ', 'ENFP'], goodTypes: ['ISFJ', 'ENTJ', 'INFP'] },
      { name: '사회복지사', description: '사회복지 현장에서 사람들을 지원', bestTypes: ['INFJ', 'ISFJ', 'ENFJ', 'INFP'], goodTypes: ['ESFJ', 'ENFP', 'ISFP'] },
    ],
  },
  {
    name: '크리에이티브·예술',
    careers: [
      { name: '디자이너', description: '비주얼과 공간을 디자인하고 가치를 창출', bestTypes: ['ISFP', 'INFP', 'ENFP', 'INFJ'], goodTypes: ['INTJ', 'INTP', 'ESFP'] },
      { name: '아티스트', description: '독자적인 감성으로 작품을 창조', bestTypes: ['INFP', 'ISFP', 'INFJ', 'ENFP'], goodTypes: ['INTP', 'INTJ', 'ESFP'] },
      { name: '작가·편집자', description: '언어로 정보와 이야기를 전달', bestTypes: ['INFP', 'INFJ', 'ENFP', 'INTP'], goodTypes: ['INTJ', 'ENTP', 'ISFJ'] },
      { name: '크리에이티브 디렉터', description: '크리에이티브 프로젝트를 총괄', bestTypes: ['ENFP', 'ENTP', 'ENTJ', 'INFJ'], goodTypes: ['INTJ', 'ENFJ', 'INFP'] },
      { name: '유튜버·콘텐츠 크리에이터', description: '독창적인 콘텐츠로 사람들을 매료', bestTypes: ['ENFP', 'ESFP', 'ENTP', 'ESTP'], goodTypes: ['ENFJ', 'INFP', 'ESFJ'] },
    ],
  },
  {
    name: 'IT·기술',
    careers: [
      { name: '프로그래머·엔지니어', description: '코드를 작성하고 시스템을 구축', bestTypes: ['INTP', 'INTJ', 'ISTP', 'ISTJ'], goodTypes: ['ENTP', 'INFJ', 'ENTJ'] },
      { name: '데이터 사이언티스트', description: '데이터를 분석하고 가치 있는 통찰을 도출', bestTypes: ['INTJ', 'INTP', 'ISTJ', 'ENTJ'], goodTypes: ['ENTP', 'INFJ', 'ESTJ'] },
      { name: '시스템 아키텍트', description: '시스템 전체를 설계하고 최적화', bestTypes: ['INTJ', 'INTP', 'ENTJ', 'ISTJ'], goodTypes: ['ENTP', 'ESTJ', 'INFJ'] },
      { name: 'UX 디자이너', description: '사용자 경험을 연구하고 설계', bestTypes: ['INFJ', 'ENFP', 'INFP', 'INTP'], goodTypes: ['INTJ', 'ENFJ', 'ENTP'] },
      { name: '보안 전문가', description: '시스템의 안전성을 확보', bestTypes: ['INTJ', 'ISTJ', 'INTP', 'ISTP'], goodTypes: ['ENTJ', 'ESTJ', 'ENTP'] },
    ],
  },
  {
    name: '의료·케어',
    careers: [
      { name: '간호사', description: '환자의 케어와 건강 관리', bestTypes: ['ISFJ', 'ESFJ', 'INFJ', 'ISFP'], goodTypes: ['ENFJ', 'INFP', 'ESFP'] },
      { name: '의사', description: '진단과 치료로 사람들의 건강을 지킴', bestTypes: ['INTJ', 'ENTJ', 'ISTJ', 'INFJ'], goodTypes: ['INTP', 'ESTJ', 'ENFJ'] },
      { name: '심리학자', description: '사람의 마음을 연구하고 이해를 심화', bestTypes: ['INFJ', 'INFP', 'INTP', 'INTJ'], goodTypes: ['ENFJ', 'ENFP', 'ENTP'] },
      { name: '물리치료사', description: '신체 기능의 회복을 지원', bestTypes: ['ISFJ', 'ISFP', 'INFP', 'ESFJ'], goodTypes: ['INFJ', 'ISTJ', 'ENFJ'] },
      { name: '요양보호사', description: '노인과 장애인의 생활을 지원', bestTypes: ['ISFJ', 'ESFJ', 'ISFP', 'INFP'], goodTypes: ['ENFJ', 'INFJ', 'ESFP'] },
    ],
  },
  {
    name: '관리·사무',
    careers: [
      { name: '경리·회계', description: '재무 관리와 정확한 기록', bestTypes: ['ISTJ', 'ISFJ', 'ESTJ', 'INTJ'], goodTypes: ['ESFJ', 'INTP', 'ENTJ'] },
      { name: '사무·어드미니스트레이터', description: '조직 운영을 지원하는 사무 업무', bestTypes: ['ISFJ', 'ISTJ', 'ESFJ', 'ESTJ'], goodTypes: ['INFJ', 'ENFJ', 'INFP'] },
      { name: '품질 관리', description: '제품과 서비스의 품질을 보증', bestTypes: ['ISTJ', 'ESTJ', 'INTJ', 'ISFJ'], goodTypes: ['INTP', 'ENTJ', 'ISTP'] },
      { name: '감사', description: '재무와 업무의 적정성을 검증', bestTypes: ['ISTJ', 'INTJ', 'ESTJ', 'INTP'], goodTypes: ['ENTJ', 'ISFJ', 'ENTP'] },
      { name: '공무원', description: '공공 서비스로 사회에 기여', bestTypes: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'], goodTypes: ['INFJ', 'ENFJ', 'INTJ'] },
    ],
  },
  {
    name: '연구·분석',
    careers: [
      { name: '연구원·과학자', description: '새로운 지식을 탐구하고 발견', bestTypes: ['INTP', 'INTJ', 'INFJ', 'ISTJ'], goodTypes: ['ENTP', 'INFP', 'ISTP'] },
      { name: '애널리스트', description: '데이터와 시장을 분석하고 통찰을 제공', bestTypes: ['INTJ', 'INTP', 'ISTJ', 'ENTJ'], goodTypes: ['ENTP', 'INFJ', 'ESTJ'] },
      { name: '전략 컨설턴트', description: '고도화된 전략 수립과 문제 해결', bestTypes: ['INTJ', 'ENTJ', 'ENTP', 'INTP'], goodTypes: ['INFJ', 'ESTJ', 'ENFJ'] },
      { name: '대학 교수', description: '전문 분야를 연구하고 다음 세대를 육성', bestTypes: ['INTJ', 'INTP', 'INFJ', 'ENTP'], goodTypes: ['ENTJ', 'INFP', 'ISTJ'] },
      { name: '발명가', description: '혁신적인 아이디어를 실현', bestTypes: ['INTP', 'ENTP', 'INTJ', 'INFP'], goodTypes: ['ENFP', 'ISTP', 'ENTJ'] },
    ],
  },
  {
    name: '엔터테인먼트·서비스',
    careers: [
      { name: '이벤트 프로듀서', description: '이벤트 전반을 기획하고 실행', bestTypes: ['ENFP', 'ENFJ', 'ESFP', 'ENTP'], goodTypes: ['ESTP', 'ENTJ', 'ESFJ'] },
      { name: '접객·호스피탈리티', description: '고객에게 최고의 경험을 선사', bestTypes: ['ESFJ', 'ESFP', 'ENFJ', 'ISFJ'], goodTypes: ['ENFP', 'ESTP', 'ISFP'] },
      { name: '미용사·스타일리스트', description: '아름다움을 끌어내는 전문가', bestTypes: ['ESFP', 'ISFP', 'ENFP', 'ESFJ'], goodTypes: ['ESTP', 'ISFJ', 'INFP'] },
      { name: 'MC·진행자', description: '이벤트를 활기차게 이끌며 진행을 관리', bestTypes: ['ENFP', 'ESFP', 'ENFJ', 'ESTP'], goodTypes: ['ENTP', 'ESFJ', 'ENTJ'] },
      { name: '스포츠 선수·트레이너', description: '신체 능력을 살려 퍼포먼스를 발휘', bestTypes: ['ESTP', 'ISTP', 'ESFP', 'ENFP'], goodTypes: ['ESTJ', 'ISTJ', 'ENTP'] },
    ],
  },
];
