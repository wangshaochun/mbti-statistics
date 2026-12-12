import type { CareerDetail } from '../careers';

export const careerDatabaseKo: Record<string, CareerDetail> = {
  'software-engineer': {
    slug: 'software-engineer',
    name: '소프트웨어 엔지니어',
    category: 'IT·테크놀로지',
    description: '소프트웨어 엔지니어는 프로그래밍 언어를 사용해 소프트웨어와 애플리케이션을 설계·개발·유지보수하는 전문직입니다. 논리적 사고력, 문제 해결 능력, 꾸준한 학습 의지가 요구됩니다.',
    requiredSkills: [
      '프로그래밍 언어 습득(Java, Python, JavaScript 등)',
      '논리적 사고력과 문제 해결 능력',
      '자료구조와 알고리즘 이해',
      '버전 관리 시스템(Git) 사용',
      '팀 협업 능력',
      '꾸준한 학습 의지와 적응력'
    ],
    suitableTypes: [
      { type: 'INTJ', rating: 5, reason: '체계적 사고와 장기적 비전으로 아키텍처 설계에 뛰어남' },
      { type: 'INTP', rating: 5, reason: '논리 분석과 신기술에 대한 호기심으로 혁신적 솔루션을 창출' },
      { type: 'ISTJ', rating: 4, reason: '세부 사항에 대한 주의와 신뢰도 높은 코드 품질 구현' },
      { type: 'ENTJ', rating: 4, reason: '리더십과 효율성으로 대규모 프로젝트를 추진' },
      { type: 'ENTP', rating: 4, reason: '창의적 문제 해결과 새로운 기술 탐구에 능함' },
      { type: 'ISTP', rating: 4, reason: '실무적 기술과 트러블슈팅 능력이 뛰어남' }
    ],
    typeAnalysis: {
      'INTJ': {
        strengths: [
          '시스템 전체를 조망하고 최적의 아키텍처를 설계할 수 있음',
          '장기적인 기술 전략을 수립하고 실행하는 능력',
          '복잡한 문제를 논리적으로 분해해 해결'
        ],
        weaknesses: [
          '세세한 버그 수정이나 유지보수 작업에 지루함을 느낌',
          '팀 내 커뮤니케이션이 부족해지기 쉬움',
          '완벽주의로 마감에 늦는 경우가 있음'
        ],
        advice: '아키텍트, 테크 리드, 시스템 설계 역할을 목표로 하세요. 정기적인 코드 리뷰로 팀 내 지식 공유를 꾀하세요.'
      },
      'INTP': {
        strengths: [
          '새로운 기술과 프레임워크를 빠르게 습득',
          '기존 문제에 혁신적인 접근법을 발견',
          '논리적 오류를 간파하는 날카로운 분석력'
        ],
        weaknesses: [
          '실무적인 마감을 경시하기 쉬움',
          '문서화를 뒤로 미루는 경향',
          '여러 프로젝트에 손을 대고 완성하지 못함'
        ],
        advice: '연구개발, 신기술 실증 실험, 알고리즘 개발 등의 분야가 적합합니다. 작업 관리 도구를 활용해 마감을 명확히 하세요.'
      },
      'ISTJ': {
        strengths: [
          '신뢰도 높고 버그가 적은 코드를 작성',
          '확립된 모범 사례를 준수',
          '시스템 유지보수와 안정 운영에 기여'
        ],
        weaknesses: [
          '새로운 기술로의 전환에 지나치게 신중',
          '창의적 문제 해결보다 기존 방법을 선호',
          '갑작스러운 사양 변경에 스트레스를 받음'
        ],
        advice: '백엔드 개발, 보안, 품질 보증 분야가 적합합니다. 신기술은 작게 시도한 뒤 도입하면 적응하기 쉬워집니다.'
      }
    },
    careerPath: [
      '주니어 엔지니어(1-2년)',
      '미들 엔지니어(3-5년)',
      '시니어 엔지니어(6-10년)',
      '테크 리드 / 아키텍트(10년 이상)',
      'CTO / 엔지니어링 매니저'
    ],
    famousPeople: [
      { name: '빌 게이츠', type: 'INTJ', achievement: 'Microsoft 창업자, 자선 활동가' },
      { name: '마크 저커버그', type: 'INTJ', achievement: 'Facebook 창업자' },
      { name: '래리 페이지', type: 'INTP', achievement: 'Google 공동 창업자' }
    ],
    relatedCareers: ['data-scientist', 'system-architect', 'devops-engineer']
  },

  'teacher': {
    slug: 'teacher',
    name: '교사·교육자',
    category: '교육',
    description: '교사는 학생의 학습과 성장을 지원하고 지식과 기술을 전달하는 전문직입니다. 인내심, 커뮤니케이션 능력, 타인에 대한 공감 능력이 중요합니다.',
    requiredSkills: [
      '전문 분야의 깊은 지식',
      '커뮤니케이션 능력과 프레젠테이션 스킬',
      '인내심과 유연성',
      '학생에 대한 공감과 이해',
      '수업 계획과 교재 작성 능력',
      '클래스 매니지먼트 스킬'
    ],
    suitableTypes: [
      { type: 'ENFJ', rating: 5, reason: '학생의 가능성을 끌어내고 성장을 지원하는 데 열정을 지님' },
      { type: 'INFJ', rating: 5, reason: '개별 학생을 깊이 이해하고 장기적인 성장을 지원' },
      { type: 'ESFJ', rating: 5, reason: '따뜻하고 지원적인 환경을 만들고 학생과의 관계 구축에 뛰어남' },
      { type: 'ENFP', rating: 4, reason: '창의적이고 즐거운 수업으로 학생의 흥미를 이끌어냄' },
      { type: 'ISTJ', rating: 4, reason: '체계적이고 조직적인 교육 제공' },
      { type: 'ISFJ', rating: 4, reason: '헌신적이고 세심한 지원 제공' }
    ],
    typeAnalysis: {
      'ENFJ': {
        strengths: [
          '학생 한 명 한 명의 가능성을 간파하고 성장을 촉진',
          '교실 안에 따뜻하고 격려하는 분위기를 조성',
          '학생과의 신뢰 관계를 깊게 쌓을 수 있음'
        ],
        weaknesses: [
          '학생의 문제를 지나치게 개인적으로 받아들임',
          '자신의 시간을 희생하기 쉬움',
          '비판적 피드백을 피하는 경향'
        ],
        advice: '학년 주임, 진로 지도, 교육 코디네이터 역할이 적합합니다. 자기 돌봄과 경계 설정을 의식적으로 실천하세요.'
      },
      'INFJ': {
        strengths: [
          '학생의 심층적인 니즈를 이해',
          '장기적인 교육 비전을 가짐',
          '개별 지도에서 진가를 발휘'
        ],
        weaknesses: [
          '다수 인원의 클래스 관리에 스트레스를 받음',
          '이상과 현실의 격차에 지쳐버림',
          '행정 업무를 부담으로 느낌'
        ],
        advice: '소수 정예 교육, 상담, 특수교육이 적합합니다. 완벽을 추구하지 말고 작은 진전을 인정하는 것이 중요합니다.'
      },
      'ESFJ': {
        strengths: [
          '학생의 니즈에 민감하게 신속히 대응',
          '학부모와 좋은 관계를 구축',
          '클래스의 조화를 유지'
        ],
        weaknesses: [
          '비판이나 갈등을 피하려 함',
          '변화와 새로운 교육 방식에 대한 저항',
          '자신에 대한 평가를 지나치게 신경 씀'
        ],
        advice: '초등학교 교사, 학급 담임, 학생 지도가 적합합니다. 건설적인 피드백을 받아들이는 유연성을 기르세요.'
      }
    },
    careerPath: [
      '교육 실습생',
      '신임 교사(1-3년)',
      '중견 교사(4-10년)',
      '수석 교사 / 학년 주임(10-15년)',
      '교감 / 교장 / 교육 행정'
    ],
    famousPeople: [
      { name: '말랄라 유사프자이', type: 'INFJ', achievement: '교육 활동가, 노벨 평화상 수상' },
      { name: '오프라 윈프리', type: 'ENFJ', achievement: '미디어계의 아이콘, 교육 자선가' }
    ],
    relatedCareers: ['counselor', 'educational-consultant', 'corporate-trainer']
  },

  'designer': {
    slug: 'designer',
    name: '디자이너',
    category: '크리에이티브',
    description: '디자이너는 시각적 커뮤니케이션을 통해 아름다움과 기능성을 겸비한 작품을 창조하는 전문직입니다. 창의성, 미적 감각, 사용자 관점이 요구됩니다.',
    requiredSkills: [
      '디자인 도구 숙련(Adobe CC, Figma 등)',
      '색채 이론과 타이포그래피 지식',
      '사용자 경험(UX) 이해',
      '클라이언트와의 커뮤니케이션 능력',
      '트렌드에 대한 감도',
      '피드백을 받아들이는 유연성'
    ],
    suitableTypes: [
      { type: 'INFP', rating: 5, reason: '독자적인 미적 비전과 깊은 감성으로 마음을 울리는 디자인을 창조' },
      { type: 'ISFP', rating: 5, reason: '실용적인 미적 감각과 세부에 대한 집념으로 세련된 작품을 탄생' },
      { type: 'ENFP', rating: 4, reason: '창의적인 아이디어와 사용자 관점으로 혁신적인 디자인을 제안' },
      { type: 'INTJ', rating: 4, reason: '체계적인 접근과 전략적 사고로 UX 설계에 뛰어남' },
      { type: 'INFJ', rating: 4, reason: '사용자의 깊은 니즈를 이해하고 의미 있는 디자인을 창조' },
      { type: 'ISTP', rating: 3, reason: '실용적이고 기능적인 디자인에 강함' }
    ],
    typeAnalysis: {
      'INFP': {
        strengths: [
          '독창적이고 개성적인 비주얼 표현',
          '감정에 호소하는 스토리텔링 디자인',
          '브랜드의 가치관을 시각화하는 능력'
        ],
        weaknesses: [
          '클라이언트의 실무적 요구와 이상 사이의 균형',
          '마감 압박에 약함',
          '비판적 피드백을 개인적으로 받아들임'
        ],
        advice: '브랜딩, 일러스트레이션, 비주얼 스토리텔링이 적합합니다. 포트폴리오를 충실히 하고 자신만의 스타일을 확립하세요.'
      },
      'ISFP': {
        strengths: [
          '세련된 미적 감각과 색채 감각',
          '세부에 집착한 정성스러운 마무리',
          '실용성과 아름다움의 균형'
        ],
        weaknesses: [
          '자기 홍보가 서툼',
          '대규모 프로젝트 관리에 어려움',
          '이론적 설명이 서툼'
        ],
        advice: '제품 디자인, UI/UX, 패키지 디자인이 적합합니다. 작품으로 말하고 신뢰할 수 있는 파트너와 협업하세요.'
      },
      'ENFP': {
        strengths: [
          '참신한 아이디어와 독특한 관점',
          '클라이언트와 좋은 관계 구축',
          '사용자의 니즈를 깊이 이해'
        ],
        weaknesses: [
          '여러 프로젝트로 초점이 분산',
          '세부 마무리가 느슨해질 수 있음',
          '루틴 업무에 쉽게 싫증을 냄'
        ],
        advice: 'UX 디자인, 크리에이티브 디렉션, 콘셉트 개발이 적합합니다. 프로젝트 관리 도구로 진행 상황을 가시화하세요.'
      }
    },
    careerPath: [
      '주니어 디자이너(1-2년)',
      '디자이너(3-5년)',
      '시니어 디자이너(6-10년)',
      '아트 디렉터 / 디자인 리드(10년 이상)',
      '크리에이티브 디렉터 / 프리랜서'
    ],
    famousPeople: [
      { name: '스티브 잡스', type: 'ENTJ', achievement: 'Apple 제품의 디자인 철학을 확립' },
      { name: '폴 랜드', type: 'INTJ', achievement: '전설적인 그래픽 디자이너' }
    ],
    relatedCareers: ['ux-designer', 'art-director', 'illustrator']
  },

  'nurse': {
    slug: 'nurse',
    name: '간호사',
    category: '의료·헬스케어',
    description: '간호사는 환자의 돌봄과 건강 관리를 담당하는 의료 전문직입니다. 공감 능력, 인내심, 실무 기술, 신속한 판단력이 요구됩니다.',
    requiredSkills: [
      '의료 지식과 임상 기술',
      '환자에 대한 공감과 경청력',
      '스트레스 내성과 냉정한 판단력',
      '팀 의료에서의 협업 능력',
      '정확성과 세부에 대한 주의',
      '체력과 정신적인 강인함'
    ],
    suitableTypes: [
      { type: 'ISFJ', rating: 5, reason: '헌신적이고 세심한 돌봄을 제공하며 환자의 안심을 지탱' },
      { type: 'ESFJ', rating: 5, reason: '따뜻하고 지원적인 태도로 환자와 가족을 서포트' },
      { type: 'INFJ', rating: 4, reason: '환자의 깊은 니즈를 이해하고 전인적인 돌봄을 제공' },
      { type: 'ISTJ', rating: 4, reason: '정확하고 신뢰할 수 있는 의료 처치와 기록 관리' },
      { type: 'ENFJ', rating: 4, reason: '환자의 회복을 격려하고 팀을 하나로 묶음' },
      { type: 'ISFP', rating: 3, reason: '다정하게 곁을 지키는 돌봄으로 환자를 지탱' }
    ],
    typeAnalysis: {
      'ISFJ': {
        strengths: [
          '환자의 니즈를 세심하게 파악해 대응',
          '헌신적이고 책임감 강한 돌봄 제공',
          '확립된 프로토콜의 확실한 실행'
        ],
        weaknesses: [
          '자신의 니즈를 뒤로 미루고 번아웃되기 쉬움',
          '갈등과 비판을 지나치게 회피',
          '변화에 적응하는 데 시간이 걸림'
        ],
        advice: '병동 간호, 만성기 돌봄, 방문 간호가 적합합니다. 자기 돌봄을 우선하고 정기적으로 휴식을 취하세요.'
      },
      'ESFJ': {
        strengths: [
          '환자 및 가족과의 신뢰 관계 구축',
          '팀 내 조화 유지',
          '따뜻하고 격려하는 분위기 조성'
        ],
        weaknesses: [
          '감정적으로 지나치게 휘말림',
          '타인의 평가를 지나치게 신경 씀',
          '엄격한 판단이나 갈등을 회피'
        ],
        advice: '외래 간호, 환자 교육, 지역사회 건강이 적합합니다. 전문가로서의 경계선을 의식하세요.'
      },
      'INFJ': {
        strengths: [
          '환자의 심리적·정서적 니즈를 깊이 이해',
          '전인적 돌봄의 관점',
          '장기적인 건강 개선을 지원'
        ],
        weaknesses: [
          '이상과 의료 현장의 격차에 고민',
          '감정 노동으로 지치기 쉬움',
          '행정 업무에 부담을 느낌'
        ],
        advice: '정신과 간호, 완화 돌봄, 환자 옹호가 적합합니다. 이상을 품되 현실적인 목표 설정을 꾀하세요.'
      }
    },
    careerPath: [
      '신입 간호사(1-3년)',
      '일반 간호사(4-7년)',
      '전문 간호사 / 인증 간호사(8-12년)',
      '수간호사 / 관리직(12년 이상)',
      '간호부장 / 간호 교육자'
    ],
    relatedCareers: ['physical-therapist', 'medical-social-worker', 'healthcare-administrator']
  },

  'entrepreneur': {
    slug: 'entrepreneur',
    name: '창업가',
    category: '비즈니스',
    description: '창업가는 새로운 비즈니스를 일으키고 리스크를 감수하며 성장시키는 전문직입니다. 비전, 실행력, 끈기, 적응력이 요구됩니다.',
    requiredSkills: [
      '비즈니스 전략과 계획 수립',
      '리더십과 팀 빌딩',
      '리스크 관리와 의사결정',
      '영업·마케팅 스킬',
      '재무 관리의 기초 지식',
      '끈기와 실패로부터 배우는 능력'
    ],
    suitableTypes: [
      { type: 'ENTJ', rating: 5, reason: '전략적 비전과 강력한 실행력으로 조직을 성장시킴' },
      { type: 'ENTP', rating: 5, reason: '혁신적 아이디어와 유연성으로 새로운 시장을 개척' },
      { type: 'ESTJ', rating: 4, reason: '효율적인 운영과 확실한 실행으로 안정적인 성장을 실현' },
      { type: 'INTJ', rating: 4, reason: '장기적 비전과 체계적 접근으로 독자적인 가치를 창출' },
      { type: 'ESTP', rating: 4, reason: '신속한 의사결정과 실천적 접근으로 기회를 잡음' },
      { type: 'ENFP', rating: 4, reason: '열정과 네트워크 구축으로 사람들을 끌어들임' }
    ],
    typeAnalysis: {
      'ENTJ': {
        strengths: [
          '명확한 비전과 전략적 실행력',
          '조직을 효율적으로 구축하고 확장',
          '어려운 결정을 신속히 내림'
        ],
        weaknesses: [
          '팀원의 감정을 경시하기 쉬움',
          '완벽을 지나치게 추구해 유연성이 부족',
          '세부 실무를 소홀히 함'
        ],
        advice: '규모 확장을 중시하는 스타트업이 적합합니다. 감성 지능(EQ)을 높이고 팀의 목소리에 귀 기울이세요.'
      },
      'ENTP': {
        strengths: [
          '혁신적인 비즈니스 모델 창출',
          '시장 변화에 빠르게 적응',
          '네트워킹과 협상력'
        ],
        weaknesses: [
          '아이디어가 너무 많아 초점이 분산',
          '루틴 업무를 경시',
          '장기 계획 실행이 서툼'
        ],
        advice: '파괴적 혁신형 비즈니스가 적합합니다. 실행 담당 파트너와 손잡고 전략에 집중하세요.'
      },
      'INTJ': {
        strengths: [
          '독자적인 시장 니치 발견',
          '장기적인 경쟁 우위 구축',
          '시스템화와 자동화 추진'
        ],
        weaknesses: [
          '네트워킹이나 영업이 서툼',
          '완벽주의로 시장 출시가 늦어짐',
          '팀 내 커뮤니케이션 부족'
        ],
        advice: '테크놀로지, 컨설팅, 전문 서비스가 적합합니다. 영업·마케팅 전문가를 조기에 채용하세요.'
      }
    },
    careerPath: [
      '아이디어 검증·프로토타입 개발',
      '시드 / 초기 고객 확보',
      '시리즈 A / 팀 확장',
      '스케일링 / 시장 확대',
      '엑시트 / 다음 벤처'
    ],
    famousPeople: [
      { name: '일론 머스크', type: 'INTJ', achievement: 'Tesla, SpaceX 창업자' },
      { name: '리처드 브랜슨', type: 'ENTP', achievement: 'Virgin Group 창업자' },
      { name: '스티브 잡스', type: 'ENTJ', achievement: 'Apple 공동 창업자' }
    ],
    relatedCareers: ['business-consultant', 'product-manager', 'venture-capitalist']
  },
  'marketer': {
    slug: 'marketer',
    name: '마케터',
    category: '영업·마케팅',
    description: '마케터는 시장 조사, 전략 수립, 프로모션 활동을 통해 제품이나 서비스의 가치를 고객에게 전달하고 매출을 확대하는 역할을 맡습니다. 창의성과 분석력이 모두 요구됩니다.',
    requiredSkills: [
      '시장 조사·데이터 분석 스킬',
      '소비자 심리 이해',
      '디지털 마케팅(SEO, SNS 광고)',
      '콘텐츠 제작·카피라이팅',
      '프로젝트 관리 능력',
      '트렌드에 대한 민감성'
    ],
    suitableTypes: [
      { type: 'ENFP', rating: 5, reason: '독창적인 아이디어와 사람들을 사로잡는 스토리텔링 능력' },
      { type: 'ENTP', rating: 5, reason: '혁신적인 전략 수립과 새로운 트렌드 예측' },
      { type: 'ESFP', rating: 4, reason: '현재 트렌드에 대한 예리한 감각과 미적 센스' },
      { type: 'INTJ', rating: 4, reason: '장기적이고 전략적인 시장 계획 수립' },
      { type: 'ENTJ', rating: 4, reason: '대규모 캠페인 지휘와 ROI 극대화' }
    ],
    typeAnalysis: {
      'ENFP': {
        strengths: ['고객의 감정에 호소하는 캠페인 제작', '브레인스토밍에서 풍부한 아이디어', '팀의 동기부여자 역할'],
        weaknesses: ['세부 수치 분석에 대한 부담감', '루틴 업무에 대한 싫증', '실행 단계에서 마무리가 느슨해지는 경향'],
        advice: '브랜드 매니저나 콘텐츠 마케터를 목표로 하세요. 데이터 분석 담당과 협력하면 크리에이티브를 성과로 연결할 수 있습니다.'
      },
      'ENTP': {
        strengths: ['경쟁사와의 차별화 전략 수립', '바이럴 마케팅 설계', '기존 틀에 얽매이지 않는 접근'],
        weaknesses: ['장기적인 운영 관리의 지속', '꾸준한 리서치 작업에 지루함', '팀과의 합의 형성보다 논의를 우선'],
        advice: '그로스 해커나 전략 컨설턴트 역할이 적합합니다. 아이디어를 실행으로 옮기기 위한 구체적인 로드맵 작성에 유의하세요.'
      },
      'INTJ': {
        strengths: ['데이터에 기반한 정밀한 전략 수립', '장기적인 브랜드 가치 구축', 'ROI(투자 대비 효과)의 철저한 분석'],
        weaknesses: ['돌발 트렌드에 대한 즉각 대응', '대인 관계 중시의 영업적 측면', '감정적 측면 경시'],
        advice: '디지털 마케팅 분석이나 마케팅 자동화 설계 등 전략과 시스템 구축에 관련된 분야에서 능력을 발휘할 수 있습니다.'
      }
    },
    careerPath: [
      '마케팅 어시스턴트',
      '디지털 마케터',
      '브랜드 매니저',
      '마케팅 디렉터',
      'CMO(최고마케팅책임자)'
    ],
    famousPeople: [
      { name: '스티브 잡스', type: 'ENTJ', achievement: 'Apple의 브랜드 구축' },
      { name: '필립 코틀러', type: 'INTJ', achievement: '마케팅 학자' }
    ],
    relatedCareers: ['sales', 'pr-specialist', 'copywriter']
  },
  'counselor': {
    slug: 'counselor',
    name: '심리 상담사',
    category: '의료·헬스케어',
    description: '심리 상담사는 클라이언트의 고민과 심리적 문제에 다가가 대화를 통해 해결을 지원하는 전문직입니다. 높은 공감 능력과 경청 스킬, 윤리의식이 요구됩니다.',
    requiredSkills: [
      '경청 스킬(액티브 리스닝)',
      '공감 능력과 수용적 태도',
      '심리학 전문 지식',
      '비밀 유지 의무 준수와 윤리의식',
      '관찰력과 통찰력',
      '자기 관리 능력(스트레스 내성)'
    ],
    suitableTypes: [
      { type: 'INFJ', rating: 5, reason: '깊은 통찰력과 공감 능력으로 클라이언트의 본질을 이해' },
      { type: 'ENFJ', rating: 5, reason: '사람을 이끌고 성장시키는 데 대한 강한 열의와 영향력' },
      { type: 'INFP', rating: 5, reason: '개인의 감정과 가치관을 깊이 존중하고 치유를 제공' },
      { type: 'ISFJ', rating: 4, reason: '인내심 있게 이야기를 듣고 구체적이고 실용적인 지원을 함' },
      { type: 'ESFJ', rating: 4, reason: '따뜻한 분위기를 만들어 안심하고 이야기할 수 있는 자리를 제공' }
    ],
    typeAnalysis: {
      'INFJ': {
        strengths: ['말로 표현되지 않는 감정을 읽어내는 직관력', '복잡한 심리 구조의 이해', '근본적인 문제 해결 지향'],
        weaknesses: ['클라이언트의 감정에 지나치게 동조(공감 피로)', '현실적 해결책보다 이상을 우선하는 경향', '자기 자신의 돌봄을 뒤로 미룸'],
        advice: '임상 심리사나 산업 상담사로서 깊은 대화가 필요한 분야가 적합합니다. 슈퍼비전을 받고 감정의 경계선을 유지하는 연습을 하세요.'
      },
      'INFP': {
        strengths: ['편견 없는 수용적 태도', '개인의 독특함 존중', '예술 치료 등 창의적 접근 활용'],
        weaknesses: ['구조화된 치료 계획 작성', '엄격한 현실을 전하는 것에 대한 저항감', '사무 처리와 기록 작성'],
        advice: '스쿨 카운슬러나 커리어 상담사처럼 개인의 가능성을 꽃피우는 지원에 적합합니다. 자신의 감정을 정돈하는 시간을 소중히 하세요.'
      },
      'ENFJ': {
        strengths: ['클라이언트의 변화를 이끄는 동기부여', '그룹 테라피 운영', '명확한 비전 제시'],
        weaknesses: ['결과를 서두르는 경향', '클라이언트의 문제를 떠안음', '부정적 피드백에 대한 과민함'],
        advice: '코칭이나 그룹 워크숍, 세미나 강사로도 활약할 수 있습니다. 상대의 페이스를 존중하고 기다리는 자세를 의식하는 것이 중요합니다.'
      }
    },
    careerPath: [
      '상담사 어시스턴트',
      '공인 심리사·임상 심리사',
      '시니어 상담사',
      '개업 상담사',
      '상담 센터장'
    ],
    famousPeople: [
      { name: '칼 로저스', type: 'INFP', achievement: '내담자 중심 치료의 창시자' },
      { name: '칼 융', type: 'INFJ', achievement: '분석심리학의 창시자' }
    ],
    relatedCareers: ['social-worker', 'hr-specialist', 'coach']
  },
  'data-scientist': {
    slug: 'data-scientist',
    name: '데이터 사이언티스트',
    category: 'IT·테크놀로지',
    description: '데이터 사이언티스트는 빅데이터를 분석·해석해 비즈니스 과제 해결과 의사결정에 도움이 되는 인사이트를 도출하는 전문가입니다. 수학, 통계학, 프로그래밍 스킬이 필요합니다.',
    requiredSkills: [
      '통계학·수학의 고급 지식',
      '머신러닝·AI 지식',
      '프로그래밍(Python, R, SQL)',
      '데이터 시각화 스킬',
      '비즈니스 과제 이해력',
      '논리적 사고력'
    ],
    suitableTypes: [
      { type: 'INTP', rating: 5, reason: '복잡한 이론 모델 구축과 본질적 패턴 발견' },
      { type: 'INTJ', rating: 5, reason: '데이터에 기반한 전략적 통찰과 예측 모델 구축' },
      { type: 'ISTP', rating: 4, reason: '효율적인 데이터 처리와 도구 활용 능력' },
      { type: 'ISTJ', rating: 4, reason: '정확한 데이터 처리와 상세한 분석' },
      { type: 'ENTJ', rating: 4, reason: '분석 결과를 비즈니스 전략에 직결시키는 능력' }
    ],
    typeAnalysis: {
      'INTP': {
        strengths: ['기존 틀에 얽매이지 않는 새로운 분석 기법 개발', '복잡한 알고리즘 이해', '근본 원인 규명'],
        weaknesses: ['분석 결과의 실무적 적용에 대한 관심 부족', '단순 작업 반복에 대한 혐오감', '설명의 추상도가 너무 높음'],
        advice: 'AI 연구나 알고리즘 개발처럼 기술적으로 깊이 파고들 수 있는 분야가 적합합니다. 비즈니스 쪽 사람과 대화할 시간을 확보하고 실용성을 의식하세요.'
      },
      'INTJ': {
        strengths: ['분석 결과에서 미래 예측 모델 구축', '목적 지향적이고 효율적인 분석 설계', '전체상을 포착한 데이터 전략'],
        weaknesses: ['데이터 예외 처리에 대한 유연성 부족', '직관과 데이터가 모순될 때의 갈등', '타인의 감정적 요인 무시'],
        advice: '비즈니스 인텔리전스(BI)나 경영 전략에 가까운 포지션에서 힘을 발휘합니다. 데이터 뒤에 있는 "인간"의 요소도 고려에 넣으세요.'
      },
      'ISTJ': {
        strengths: ['데이터 정합성 확인과 클리닝', '정형 보고서 작성의 정확성', '과거 데이터와의 비교 분석'],
        weaknesses: ['예측 불가능한 데이터 경향에 대한 대응', '새로운 분석 도구 도입에 대한 저항', '전체상보다 세부에 지나치게 집착'],
        advice: '데이터 엔지니어링이나 품질 관리, 정기 보고서 작성처럼 신뢰성이 요구되는 업무에 적합합니다. 새로운 분석 기법도 적극적으로 배우세요.'
      }
    },
    careerPath: [
      '데이터 애널리스트',
      '주니어 데이터 사이언티스트',
      '시니어 데이터 사이언티스트',
      '리드 데이터 사이언티스트',
      'CDO(최고데이터책임자)'
    ],
    famousPeople: [
      { name: '제프리 힌턴', type: 'INTP', achievement: '딥러닝의 아버지' },
      { name: '에이다 러브레이스', type: 'ENTP', achievement: '세계 최초의 프로그래머' }
    ],
    relatedCareers: ['software-engineer', 'financial-analyst', 'researcher']
  }
};
