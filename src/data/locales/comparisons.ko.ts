import type { TypeComparison } from '../comparisons';

export const comparisonDatabaseKo: Record<string, TypeComparison> = {
  'infp-infj': {
    type1: 'INFP',
    type2: 'INFJ',
    slug: 'infp-infj',
    summary: 'INFP와 INFJ는 모두 내향적이고 직관적이며 감정적 판단을 중시하기 때문에 언뜻 비슷해 보이지만, 인지 기능의 차이로 인해 정보 처리와 의사결정 방식이 크게 다릅니다.',
    keyDifferences: [
      {
        aspect: '주기능',
        type1Trait: 'Fi(내향 감정) - 내면의 가치관을 기준으로 판단',
        type2Trait: 'Ni(내향 직관) - 깊은 통찰과 비전을 우선'
      },
      {
        aspect: '의사결정',
        type1Trait: '개인의 가치관과 진정성을 최우선',
        type2Trait: '전체적인 비전과 조화를 중시'
      },
      {
        aspect: '계획성',
        type1Trait: '유연하고 유동적(P형), 마감 직전까지 가능성을 탐색',
        type2Trait: '계획적이고 구조적(J형), 미리 결정해 안도감을 얻음'
      },
      {
        aspect: '표현',
        type1Trait: '내면의 감정은 깊지만 표출은 절제하며 예술로 표현',
        type2Trait: '타인에 대한 배려를 표현하고 조화를 적극적으로 만듦'
      },
      {
        aspect: '이상 추구',
        type1Trait: '개인의 진정성과 자기 표현을 통한 이상',
        type2Trait: '사회적 영향과 사람들의 성장을 통한 이상'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Fi(내향 감정)', 'Ne(외향 직관)', 'Si(내향 감각)', 'Te(외향 사고)'],
      type2Stack: ['Ni(내향 직관)', 'Fe(외향 감정)', 'Ti(내향 사고)', 'Se(외향 감각)'],
      analysis: 'INFP는 Fi-Ne로 개인의 가치관을 바탕으로 다양한 가능성을 탐구합니다. INFJ는 Ni-Fe로 통일된 비전을 그려내고, 그것을 타인과의 조화 속에서 실현합니다. 이 차이로 INFP는 "개인의 진정성"을, INFJ는 "집단의 조화와 성장"을 우선합니다.'
    },
    careerDifferences: {
      type1Careers: ['작가', '상담사', '아티스트', '라이터', '사회복지사'],
      type2Careers: ['심리 상담사', '교사', '코치', '조직개발 컨설턴트', 'HR 매니저'],
      overlap: ['상담', '교육', '집필', '크리에이티브 분야'],
      explanation: 'INFP는 개인의 자기 표현과 진정성을 살릴 수 있는 창의적인 일을 선호합니다. INFJ는 사람들의 성장을 지원하고 조직이나 커뮤니티에 장기적인 영향을 주는 역할을 추구합니다.'
    },
    relationshipStyle: {
      type1Style: '깊은 감정적 연결을 원하지만 독립성과 개인 공간도 중시. 파트너의 진정성과 가치관의 일치를 중요하게 여김.',
      type2Style: '깊은 정신적 연결과 상호 이해를 원함. 파트너의 성장을 지원하고 장기적인 비전을 공유하고 싶어 함.',
      comparison: '두 유형 모두 깊은 관계를 원하지만, INFP는 "있는 그대로의 자신으로 있을 수 있는가"를, INFJ는 "함께 성장할 수 있는가"를 중시합니다.'
    },
    commonMisconceptions: [
      '둘 다 이상주의자이지만, INFP는 개인 가치관에 기반한 이상, INFJ는 사회적 영향을 포함한 이상을 추구',
      'INFP는 감정적으로 보이지만 내면적, INFJ는 냉정해 보이지만 타인의 감정에 민감',
      '둘 다 내향적이지만 INFJ가 Fe(외향 감정) 덕분에 사교적인 상황에 더 적응하기 쉬움',
      'INFP는 우유부단해 보이지만 가능성을 탐색 중, INFJ는 결정이 빠르지만 나중에 의문을 품기도 함'
    ],
    howToDistinguish: [
      {
        question: '마감이나 계획에 대해 어떻게 느끼나요?',
        type1Answer: 'INFP: 마감은 압박이지만 마지막까지 가능성을 탐색하고 싶다. 계획은 유연하게 바꿀 수 있는 편이 좋다.',
        type2Answer: 'INFJ: 미리 계획을 세우고 마감보다 일찍 끝내면 안심. 예정에 없는 변경은 스트레스.'
      },
      {
        question: '가치관이나 의사결정의 기준은 무엇인가요?',
        type1Answer: 'INFP: 자신의 내면 가치관과 진정성. "이것이 나에게 맞는가? 진짜 나로 있을 수 있는가?"',
        type2Answer: 'INFJ: 전체적인 비전과 조화. "이것이 장기적으로 사람들에게 좋은 영향을 주는가?"'
      },
      {
        question: '타인과의 관계 방식은?',
        type1Answer: 'INFP: 깊은 일대일 관계를 선호. 그룹에서는 관찰자가 되기 쉬움. 자신의 감정은 속으로 감춤.',
        type2Answer: 'INFJ: 타인의 감정을 알아차리고 배려. 그룹의 조화를 만들려 함. 타인의 성장을 돕고 싶어 함.'
      },
      {
        question: '정보 처리 스타일은?',
        type1Answer: 'INFP: 여러 가능성을 동시에 생각(Ne). "어쩌면..." 하고 상상을 넓힘.',
        type2Answer: 'INFJ: 하나의 깊은 비전으로 수렴(Ni). "이렇게 될 것이다"라고 직관적으로 이해.'
      }
    ]
  },

  'intj-entj': {
    type1: 'INTJ',
    type2: 'ENTJ',
    slug: 'intj-entj',
    summary: 'INTJ와 ENTJ는 모두 직관적 사고형으로 전략적이고 논리적이지만, 에너지의 방향(내향/외향) 차이로 인해 리더십 스타일과 실행 방식이 다릅니다.',
    keyDifferences: [
      {
        aspect: '에너지원',
        type1Trait: '내향형(I) - 혼자 생각하는 시간으로 충전, 독립적인 작업을 선호',
        type2Trait: '외향형(E) - 사람과의 교류로 충전, 팀을 이끌며 활력을 얻음'
      },
      {
        aspect: '리더십',
        type1Trait: '뒤에서 지원하는 전략가, 전문가로서 영향력을 발휘',
        type2Trait: '앞에 서는 리더, 조직 전체를 통솔'
      },
      {
        aspect: '의사결정',
        type1Trait: '충분히 분석한 뒤 결정(Ni 우선)',
        type2Trait: '신속하게 결단하고 실행에 옮김(Te 우선)'
      },
      {
        aspect: '커뮤니케이션',
        type1Trait: '필요 최소한으로, 깊은 논의를 선호',
        type2Trait: '적극적이며 폭넓은 네트워크를 구축'
      },
      {
        aspect: '초점',
        type1Trait: '비전과 장기 전략(Ni-Te)',
        type2Trait: '실행과 결과(Te-Ni)'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Ni(내향 직관)', 'Te(외향 사고)', 'Fi(내향 감정)', 'Se(외향 감각)'],
      type2Stack: ['Te(외향 사고)', 'Ni(내향 직관)', 'Se(외향 감각)', 'Fi(내향 감정)'],
      analysis: 'INTJ는 Ni-Te로 깊은 통찰에서 전략을 세우고 논리적으로 실행합니다. ENTJ는 Te-Ni로 효율적인 실행을 우선하고, 그것을 뒷받침하는 비전을 가집니다. 이 기능 순서의 차이가 접근 방식의 차이를 낳습니다.'
    },
    careerDifferences: {
      type1Careers: ['전략 컨설턴트', '시스템 아키텍트', '연구자', '투자 애널리스트', '전문가'],
      type2Careers: ['CEO', '경영진', '프로젝트 매니저', '창업가', '정치인'],
      overlap: ['경영 컨설팅', '전략 수립', 'IT 관리직', '비즈니스 개발'],
      explanation: 'INTJ는 전문 지식과 독자적인 비전을 살리는 역할을 선호합니다. ENTJ는 조직을 이끌고 대규모 실행을 추진하는 역할을 추구합니다.'
    },
    relationshipStyle: {
      type1Style: '소수의 깊은 관계를 선호. 파트너의 독립성을 존중하고 지적 자극을 추구.',
      type2Style: '사교적이고 폭넓은 인맥을 가짐. 파트너와 함께 목표를 달성하고 싶어 함.',
      comparison: '두 유형 모두 효율과 논리를 중시하지만, INTJ는 조용한 깊이를, ENTJ는 활동적인 리더십을 관계에 가져옵니다.'
    },
    commonMisconceptions: [
      '둘 다 전략적이지만 INTJ는 비전에서, ENTJ는 실행에서 시작',
      'INTJ는 내향적이지만 의견은 명확. ENTJ는 외향적이며 적극적으로 영향을 줌',
      '둘 다 감정 표현이 적지만 INTJ는 Fi(내향 감정)로 깊은 가치관을 가지고, ENTJ는 효율을 우선',
      'INTJ는 완벽주의, ENTJ는 결과주의'
    ],
    howToDistinguish: [
      {
        question: '리더십 역할에 대해 어떻게 느끼나요?',
        type1Answer: 'INTJ: 필요하면 맡겠지만 전문가로서 뒤에서 기여하고 싶다. 많은 사람 앞에 서는 것은 좋아하지 않는다.',
        type2Answer: 'ENTJ: 자연스럽게 앞에 나서 리더십을 발휘한다. 조직을 이끄는 데 보람을 느낀다.'
      },
      {
        question: '의사결정 과정은?',
        type1Answer: 'INTJ: 충분히 분석하고 전체상을 이해한 뒤 결정. 재촉받는 것은 서툴다.',
        type2Answer: 'ENTJ: 신속하게 결단하고 곧바로 실행에 옮긴다. 분석보다 행동을 우선.'
      },
      {
        question: '에너지를 충전하는 방법은?',
        type1Answer: 'INTJ: 혼자 있는 시간에 독서나 사고에 몰두. 사교 활동은 피곤하다.',
        type2Answer: 'ENTJ: 사람을 만나고 논의하며 프로젝트를 추진하면서 활력을 얻는다.'
      },
      {
        question: '팀에서의 역할은?',
        type1Answer: 'INTJ: 전략 수립이나 문제 해결의 전문가로서 기여. 독립적으로 작업하고 싶다.',
        type2Answer: 'ENTJ: 팀 리더로서 전체를 통솔하고 멤버들을 동기부여한다.'
      }
    ]
  },

  'enfp-enfj': {
    type1: 'ENFP',
    type2: 'ENFJ',
    slug: 'enfp-enfj',
    summary: 'ENFP와 ENFJ는 모두 외향적이고 직관적이며 사람들과의 관계를 중시하지만, 판단 기준(감정 vs 지각)의 차이로 접근 방식과 우선순위가 다릅니다.',
    keyDifferences: [
      {
        aspect: '주기능',
        type1Trait: 'Ne(외향 직관) - 가능성의 탐구를 우선',
        type2Trait: 'Fe(외향 감정) - 조화와 사람들의 니즈를 우선'
      },
      {
        aspect: '계획성',
        type1Trait: '유연하고 자발적(P형), 변화를 즐김',
        type2Trait: '계획적이고 조직적(J형), 구조를 선호'
      },
      {
        aspect: '초점',
        type1Trait: '아이디어와 가능성, "이런 것도 할 수 있어!"',
        type2Trait: '사람들의 성장과 조화, "모두가 행복하게"'
      },
      {
        aspect: '의사결정',
        type1Trait: '개인의 가치관(Fi)에 기반',
        type2Trait: '그룹의 조화(Fe)를 고려'
      },
      {
        aspect: '실행',
        type1Trait: '충동적이며 여러 프로젝트에 관심',
        type2Trait: '계획적이며 일관된 실행을 중시'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Ne(외향 직관)', 'Fi(내향 감정)', 'Te(외향 사고)', 'Si(내향 감각)'],
      type2Stack: ['Fe(외향 감정)', 'Ni(내향 직관)', 'Se(외향 감각)', 'Ti(내향 사고)'],
      analysis: 'ENFP는 Ne-Fi로 새로운 가능성을 탐구하고 개인의 가치관으로 판단합니다. ENFJ는 Fe-Ni로 사람들의 조화를 우선하고 장기적인 비전으로 이끕니다. 이 차이로 ENFP는 "탐험가", ENFJ는 "안내자"가 됩니다.'
    },
    careerDifferences: {
      type1Careers: ['마케터', '크리에이터', '이노베이터', '저널리스트', '컨설턴트'],
      type2Careers: ['교사', '코치', 'HR 전문가', 'NPO 리더', '상담사'],
      overlap: ['커뮤니케이션 직무', '크리에이티브 분야', '코칭', '팀 빌딩'],
      explanation: 'ENFP는 창의성과 새로운 아이디어를 살리는 역할을 선호합니다. ENFJ는 사람들의 성장을 지원하고 조직의 조화를 만드는 역할을 추구합니다.'
    },
    relationshipStyle: {
      type1Style: '열정적이고 자발적. 파트너와 함께 새로운 경험을 즐기고 싶어 함. 독립성도 중시.',
      type2Style: '헌신적이고 지원적. 파트너의 성장을 지원하고 조화로운 관계를 만들고 싶어 함.',
      comparison: '두 유형 모두 따뜻하고 감정적이지만, ENFP는 자유로운 탐구를, ENFJ는 안정적인 성장을 관계에서 추구합니다.'
    },
    commonMisconceptions: [
      '둘 다 사교적이지만, ENFP는 호기심으로, ENFJ는 사람들에 대한 배려로 사람들과 관계 맺음',
      'ENFP는 자유분방해 보이지만 깊은 가치관을 가짐. ENFJ는 계획적이고 책임감이 강함',
      '둘 다 이상주의자이지만, ENFP는 가능성을, ENFJ는 사람들의 성장을 추구',
      'ENFP는 취미가 많아 초점이 분산. ENFJ는 일관된 목표를 향해 나아감'
    ],
    howToDistinguish: [
      {
        question: '계획과 마감에 대해 어떻게 느끼나요?',
        type1Answer: 'ENFP: 유연한 편이 좋다. 계획은 변경 가능하며 새로운 아이디어에 대응하고 싶다.',
        type2Answer: 'ENFJ: 사전 계획이 안심. 마감을 지키고 책임을 다하고 싶다.'
      },
      {
        question: '의사결정의 기준은?',
        type1Answer: 'ENFP: 자신의 가치관과 직감. "이것이 나에게 의미가 있는가?"',
        type2Answer: 'ENFJ: 그룹의 조화와 사람들에 대한 영향. "이것이 모두에게 좋은가?"'
      },
      {
        question: '그룹에서의 역할은?',
        type1Answer: 'ENFP: 아이디어를 내고 분위기를 띄움. 새로운 관점을 제공.',
        type2Answer: 'ENFJ: 그룹을 하나로 묶고 모두가 참여할 수 있는 환경을 만듦. 리더십을 발휘.'
      },
      {
        question: '초점을 맞추는 방식은?',
        type1Answer: 'ENFP: 여러 프로젝트와 관심사를 동시에 추구. 가능성을 넓히고 싶다.',
        type2Answer: 'ENFJ: 일관된 목표를 향해 계획적으로 나아감. 사람들의 성장을 지원하고 싶다.'
      }
    ]
  },

  'istj-isfj': {
    type1: 'ISTJ',
    type2: 'ISFJ',
    slug: 'istj-isfj',
    summary: 'ISTJ와 ISFJ는 모두 내향적이고 감각적이며 책임감이 강하지만, 판단 기준(사고 vs 감정)의 차이로 의사결정 방식과 우선순위가 다릅니다.',
    keyDifferences: [
      {
        aspect: '판단 기준',
        type1Trait: 'Te(외향 사고) - 논리와 효율을 우선',
        type2Trait: 'Fe(외향 감정) - 조화와 사람들의 마음을 우선'
      },
      {
        aspect: '의사결정',
        type1Trait: '객관적인 사실과 규칙에 기반',
        type2Trait: '사람에 대한 영향과 감정적 배려를 중시'
      },
      {
        aspect: '커뮤니케이션',
        type1Trait: '직접적이고 사실 중시, 필요한 것을 전달',
        type2Trait: '따뜻하고 배려심 있게, 상대의 마음을 고려'
      },
      {
        aspect: '갈등 대응',
        type1Trait: '논리적으로 논의해 해결을 추구',
        type2Trait: '갈등을 피하고 조화를 유지하려 함'
      },
      {
        aspect: '업무 초점',
        type1Trait: '과업 완료와 효율',
        type2Trait: '사람들의 지원과 협력'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Si(내향 감각)', 'Te(외향 사고)', 'Fi(내향 감정)', 'Ne(외향 직관)'],
      type2Stack: ['Si(내향 감각)', 'Fe(외향 감정)', 'Ti(내향 사고)', 'Ne(외향 직관)'],
      analysis: '둘 다 Si 주기능으로 과거 경험과 확립된 방법을 중시하지만, ISTJ는 Te(논리·효율)로, ISFJ는 Fe(조화·배려)로 판단합니다. 이 차이가 같은 상황에서도 다른 대응을 낳습니다.'
    },
    careerDifferences: {
      type1Careers: ['회계사', '엔지니어', '감사역', '프로젝트 매니저', '법률 전문가'],
      type2Careers: ['간호사', '교사', '사무직', '고객 서비스', '인사 담당'],
      overlap: ['관리직', '품질 관리', '조직 운영', '전통적인 직업'],
      explanation: 'ISTJ는 논리와 시스템을 중시하는 역할을 선호합니다. ISFJ는 사람들을 지원하고 조화를 만드는 역할을 추구합니다.'
    },
    relationshipStyle: {
      type1Style: '성실하고 책임감이 강함. 실용적인 지원으로 애정을 표현. 감정 표현은 절제됨.',
      type2Style: '헌신적이고 따뜻함. 상대의 니즈에 민감하고 세심한 배려를 보임.',
      comparison: '두 유형 모두 충실하고 안정을 추구하지만, ISTJ는 실무적으로, ISFJ는 감정적으로 지원합니다.'
    },
    commonMisconceptions: [
      '둘 다 책임감이 강하지만, ISTJ는 규칙을, ISFJ는 사람들을 우선',
      'ISTJ는 차갑게 보이지만 성실. ISFJ는 따뜻하고 타인을 배려',
      '둘 다 전통적이지만, ISTJ는 효율을, ISFJ는 조화를 중시',
      'ISTJ는 엄격, ISFJ는 유연(사람에 대한 배려에서)'
    ],
    howToDistinguish: [
      {
        question: '갈등이나 문제에 직면했을 때 어떻게 대응하나요?',
        type1Answer: 'ISTJ: 사실과 규칙에 기반해 논리적으로 논의하고 해결책을 찾는다.',
        type2Answer: 'ISFJ: 갈등을 피하고 타협이나 조화를 우선. 상대의 마음을 상하게 하고 싶지 않다.'
      },
      {
        question: '의사결정의 기준은?',
        type1Answer: 'ISTJ: 논리, 효율, 기존 규칙. "이것이 가장 합리적인가?"',
        type2Answer: 'ISFJ: 사람에 대한 영향, 감정적 배려. "이것이 상대를 상하게 하지 않는가?"'
      },
      {
        question: '팀에서의 역할은?',
        type1Answer: 'ISTJ: 과업을 효율적으로 완료하고 품질을 보증. 규칙 준수를 중시.',
        type2Answer: 'ISFJ: 팀 멤버를 지원하고 조화로운 환경을 만든다.'
      },
      {
        question: '피드백은 어떻게 주나요?',
        type1Answer: 'ISTJ: 직접적이고 사실 기반. 개선점을 명확히 지적.',
        type2Answer: 'ISFJ: 다정하고 배려심 있게. 상대의 마음을 상하게 하지 않도록 전달.'
      }
    ]
  },
  'intp-intj': {
    type1: 'INTP',
    type2: 'INTJ',
    slug: 'intp-intj',
    summary: 'INTP와 INTJ는 모두 지적 호기심이 왕성하고 논리적인 "건축가" 유형이지만, INTP는 과정의 이해와 유연한 탐구를 선호하고, INTJ는 결과 달성과 효율적인 실행을 중시합니다.',
    keyDifferences: [
      {
        aspect: '사고 접근',
        type1Trait: 'Ti(내향 사고) - 정확한 정의와 내부 논리의 정합성을 추구',
        type2Trait: 'Te(외향 사고) - 실용적인 효과와 외부 시스템의 효율화를 추구'
      },
      {
        aspect: '정보 처리',
        type1Trait: 'Ne(외향 직관) - 발산적. 온갖 가능성을 고려하고 선택지를 남김',
        type2Trait: 'Ni(내향 직관) - 수렴적. 최선의 결론을 좁혀 목표로 나아감'
      },
      {
        aspect: '계획성',
        type1Trait: 'P형 - 유연하고 즉흥적. 예기치 못한 발견을 즐김',
        type2Trait: 'J형 - 계획적이고 단정적. 불확실성을 줄여 관리하고 싶어 함'
      },
      {
        aspect: '커뮤니케이션',
        type1Trait: '상세하고 정확하지만 결론이 나기까지 시간이 걸릴 수 있음',
        type2Trait: '간결하고 결론 중시. 목적 없는 대화를 싫어하는 경향'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Ti(내향 사고)', 'Ne(외향 직관)', 'Si(내향 감각)', 'Fe(외향 감정)'],
      type2Stack: ['Ni(내향 직관)', 'Te(외향 사고)', 'Fi(내향 감정)', 'Se(외향 감각)'],
      analysis: 'INTP는 Ti-Ne로 "왜 그렇게 되는가"라는 구조의 이해와 가능성 탐구를 중시합니다. INTJ는 Ni-Te로 "어떻게 실현할 수 있는가"라는 비전 구축과 실행을 중시합니다.'
    },
    careerDifferences: {
      type1Careers: ['연구자', '프로그래머', '철학자', '교수', '시스템 애널리스트'],
      type2Careers: ['경영 전략가', '프로젝트 매니저', '시스템 아키텍트', '창업가', '컨설턴트'],
      overlap: ['엔지니어', '과학자', '애널리스트', '기술직'],
      explanation: 'INTP는 순수한 지적 호기심을 채울 수 있고 마감이 적은 연구 중심 환경을 선호합니다. INTJ는 비전을 실현하고 시스템을 구축·개선할 수 있는 영향력 있는 역할을 선호합니다.'
    },
    relationshipStyle: {
      type1Style: '자립성을 존중하고 지적 자극을 추구. 감정 표현이 서툴고 파트너에게도 논리를 요구.',
      type2Style: '장기적인 커밋먼트를 중시. 파트너와의 성장과 목표 공유를 추구.',
      comparison: 'INTP는 "흥미로운 논의"를, INTJ는 "건설적인 관계"를 추구합니다.'
    },
    commonMisconceptions: [
      '둘 다 머리가 좋지만, INTP는 학자 기질, INTJ는 참모 기질',
      'INTP는 우유부단해 보이지만 정보를 모으는 중. INTJ는 고집스러워 보이지만 비전이 있음',
      'INTP는 세세한 정의에 집착, INTJ는 큰 틀의 구조에 집착'
    ],
    howToDistinguish: [
      {
        question: '문제를 해결할 때 어떻게 접근하나요?',
        type1Answer: 'INTP: 근본 원리를 이해하고 모든 각도에서 분석한다. 해결책의 실용성보다 이론적 정확성을 우선하기도.',
        type2Answer: 'INTJ: 가장 효율적이고 효과적인 해결책을 특정하고 실행 계획을 세운다. 쓸모없는 이론에는 관심이 없다.'
      },
      {
        question: '새로운 정보가 들어왔을 때의 반응은?',
        type1Answer: 'INTP: "흥미롭다! 지금까지의 이론을 수정할 수 있을지도"라며 환영하고 재고한다.',
        type2Answer: 'INTJ: "계획에 방해가 된다"고 느끼거나, 목표 달성에 도움이 되는지 즉시 판단한다.'
      }
    ]
  },
  'isfp-infp': {
    type1: 'ISFP',
    type2: 'INFP',
    slug: 'isfp-infp',
    summary: 'ISFP와 INFP는 모두 내향 감정(Fi)을 주기능으로 가져 개인의 가치관과 진정성을 소중히 하지만, ISFP는 현실 세계의 감각적 경험을, INFP는 이상 세계의 의미와 가능성을 중시합니다.',
    keyDifferences: [
      {
        aspect: '인식 초점',
        type1Trait: 'Se(외향 감각) - "지금 여기"의 경험, 아름다움, 구체적인 행동',
        type2Trait: 'Ne(외향 직관) - 미래의 가능성, 의미, 추상적인 아이디어'
      },
      {
        aspect: '표현 방법',
        type1Trait: '시각적·물리적 표현(패션, 아트, 행동)',
        type2Trait: '언어적·개념적 표현(시, 이야기, 비유)'
      },
      {
        aspect: '관심 대상',
        type1Trait: '구체적인 체험, 자연, 동물, 장인 기술',
        type2Trait: '인간의 심리, 철학, 사회 문제, 판타지'
      },
      {
        aspect: '행동 스타일',
        type1Trait: '실천적이고 적응력이 높음. 우선 해보는 편',
        type2Trait: '몽환적이고 이상을 좇음. 행동하기 전에 깊이 생각'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Fi(내향 감정)', 'Se(외향 감각)', 'Ni(내향 직관)', 'Te(외향 사고)'],
      type2Stack: ['Fi(내향 감정)', 'Ne(외향 직관)', 'Si(내향 감각)', 'Te(외향 사고)'],
      analysis: '둘 다 Fi로 "자기다움"을 소중히 하지만, ISFP는 Se를 사용해 오감으로 세계를 맛보고 표현합니다. INFP는 Ne를 사용해 마음속에서 세계를 넓히고 의미를 탐구합니다.'
    },
    careerDifferences: {
      type1Careers: ['패션 디자이너', '셰프', '수의사', '장인', '인테리어 코디네이터'],
      type2Careers: ['작가', '심리 상담사', '편집자', '인권 활동가', '철학자'],
      overlap: ['아티스트', '음악가', '치유 관련 직업', '크리에이티브 직무'],
      explanation: 'ISFP는 구체적이고 미적인 감각을 살릴 수 있는 실천적인 일을 선호합니다. INFP는 언어와 개념을 다루며 사람의 마음에 닿는 일을 선호합니다.'
    },
    relationshipStyle: {
      type1Style: '말보다 행동이나 선물로 애정을 표현. 함께 즐거운 시간을 보내고 싶어 함.',
      type2Style: '깊은 정신적 연결과 대화를 추구. 서로의 꿈과 이상을 공유하고 싶어 함.',
      comparison: 'ISFP는 "감각적 공유"를, INFP는 "정신적 공유"를 추구합니다.'
    },
    commonMisconceptions: [
      '둘 다 아티스트지만, ISFP는 시각적, INFP는 문학적',
      'ISFP는 현실적이지 않다고 여겨지지만 실은 관찰력이 매우 날카로움',
      'INFP는 약해 보이지만 신념을 위해서는 매우 강해짐'
    ],
    howToDistinguish: [
      {
        question: '휴일에는 무엇을 하고 싶나요?',
        type1Answer: 'ISFP: 맛있는 음식을 먹거나 자연에 나가거나 쇼핑을 즐기고 싶다.',
        type2Answer: 'INFP: 카페에서 독서하거나 상상에 빠지거나 깊은 이야기를 나누고 싶다.'
      },
      {
        question: '추상적인 이론이나 철학에 대해 어떻게 생각하나요?',
        type1Answer: 'ISFP: 현실 생활과 관계없으면 별로 관심이 없다. 구체적이고 눈에 보이는 것을 좋아한다.',
        type2Answer: 'INFP: 매우 흥미가 있다. 인생의 의미나 우주의 심리에 대해 생각하는 것을 좋아한다.'
      }
    ]
  }
};
