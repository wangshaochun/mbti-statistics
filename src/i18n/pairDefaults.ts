import type { Locale } from './config';

export type PairDefaultCopy = {
  love: {
    strengths: [string, string, string];
    challenges: [string, string, string];
    advice: [string, string, string];
  };
  friendship: {
    strengths: [string, string, string];
    challenges: [string, string, string];
    advice: [string, string, string];
  };
  work: {
    strengths: [string, string, string];
    challenges: [string, string, string];
    advice: [string, string, string];
  };
  cognitive: string;
  realLife: string;
};

export const pairDefaultCopy: Record<Locale, PairDefaultCopy> = {
  ja: {
    love: {
      strengths: ['互いの個性を尊重し合える関係性', '異なる視点で新しい発見がある', '成長の機会が豊富にある'],
      challenges: [
        'コミュニケーションスタイルの違いを理解する必要がある',
        '価値観の優先順位が異なる場合がある',
        '互いの強みを活かすための調整が必要'
      ],
      advice: ['定期的に率直な対話の時間を設ける', '互いの違いを学びの機会として捉える', '共通の目標や価値観を見つけ育てる']
    },
    friendship: {
      strengths: ['互いの視点から学ぶことが多い', '多様な活動を楽しめる可能性がある', '長期的な成長を共有できる'],
      challenges: ['興味や関心の方向性が異なる', '社交スタイルやペースの違い', '理解し合うための努力が必要'],
      advice: ['共通の興味や趣味を探す', '互いのペースを尊重する', '定期的な交流で関係を深める']
    },
    work: {
      strengths: ['異なる強みで補完し合える可能性', '多角的な視点で問題を解決できる', '役割分担で効率を高められる'],
      challenges: ['作業スタイルの違いで摩擦が生じる', '優先順位の判断が異なる', 'コミュニケーション方法の調整が必要'],
      advice: ['明確な役割分担と責任範囲を設定', '定期的なコミュニケーションで認識を合わせる', '互いの働き方を理解し尊重する']
    },
    cognitive: '{type1}と{type2}は異なる認知機能の優先順位を持ち、互いに学び合える関係性です。',
    realLife: '多様性のある関係は、互いの成長と視野の拡大につながります。'
  },
  en: {
    love: {
      strengths: [
        'A relationship where both respect each other’s individuality',
        'New discoveries through different perspectives',
        'Plenty of opportunities to grow together'
      ],
      challenges: [
        'Communication styles differ and require understanding',
        'Values and priorities may not always align',
        'Adjustments are needed to use each other’s strengths'
      ],
      advice: [
        'Set aside regular time for honest conversation',
        'Treat differences as learning opportunities',
        'Find and nurture shared goals and values'
      ]
    },
    friendship: {
      strengths: [
        'There is a lot to learn from each other’s perspective',
        'You can enjoy a wide range of activities together',
        'You can share long-term growth'
      ],
      challenges: [
        'Interests may point in different directions',
        'Social styles and paces can differ',
        'Effort is needed to understand each other'
      ],
      advice: [
        'Look for shared interests and hobbies',
        'Respect each other’s pace',
        'Deepen the bond through regular contact'
      ]
    },
    work: {
      strengths: [
        'Different strengths can complement each other',
        'You can solve problems from multiple angles',
        'Clear role division can improve efficiency'
      ],
      challenges: [
        'Different work styles can create friction',
        'Priorities may be judged differently',
        'Communication methods need adjustment'
      ],
      advice: [
        'Set clear roles and responsibilities',
        'Align regularly through communication',
        'Understand and respect each other’s working style'
      ]
    },
    cognitive:
      '{type1} and {type2} prioritize different cognitive functions and can learn a great deal from each other.',
    realLife:
      'A diverse relationship supports mutual growth and broadens both perspectives.'
  },
  ko: {
    love: {
      strengths: ['서로의 개성을 존중하는 관계', '다른 관점에서 새로운 발견이 있다', '함께 성장할 기회가 풍부하다'],
      challenges: [
        '의사소통 방식의 차이를 이해할 필요가 있다',
        '가치관과 우선순위가 다를 수 있다',
        '서로의 강점을 살리기 위한 조율이 필요하다'
      ],
      advice: ['정기적으로 솔직한 대화 시간을 마련한다', '차이를 배움의 기회로 받아들인다', '공통의 목표와 가치관을 찾아 키운다']
    },
    friendship: {
      strengths: ['서로의 관점에서 배울 점이 많다', '다양한 활동을 함께 즐길 수 있다', '장기적인 성장을 공유할 수 있다'],
      challenges: ['관심사가 다른 방향을 향할 수 있다', '사교 스타일과 속도가 다르다', '서로를 이해하려는 노력이 필요하다'],
      advice: ['공통의 관심사와 취미를 찾는다', '서로의 속도를 존중한다', '정기적인 교류로 관계를 깊게 한다']
    },
    work: {
      strengths: ['서로 다른 강점으로 보완할 수 있다', '다각적인 관점에서 문제를 해결할 수 있다', '역할 분담으로 효율을 높일 수 있다'],
      challenges: ['업무 스타일 차이로 마찰이 생길 수 있다', '우선순위 판단이 다르다', '의사소통 방식을 조율할 필요가 있다'],
      advice: ['명확한 역할과 책임 범위를 정한다', '정기적인 소통으로 인식을 맞춘다', '서로의 일하는 방식을 이해하고 존중한다']
    },
    cognitive: '{type1}과 {type2}는 서로 다른 인지 기능의 우선순위를 가지고 있으며, 서로에게 배울 수 있는 관계입니다.',
    realLife: '다양성이 있는 관계는 서로의 성장과 시야 확장으로 이어집니다.'
  },
  es: {
    love: {
      strengths: [
        'Una relación en la que ambos respetan la individualidad del otro',
        'Nuevos descubrimientos gracias a perspectivas diferentes',
        'Muchas oportunidades para crecer juntos'
      ],
      challenges: [
        'Los estilos de comunicación difieren y requieren comprensión',
        'Los valores y las prioridades pueden no coincidir',
        'Se necesitan ajustes para aprovechar las fortalezas del otro'
      ],
      advice: [
        'Reservar tiempo regular para conversar con sinceridad',
        'Tomar las diferencias como oportunidades de aprendizaje',
        'Encontrar y cultivar metas y valores compartidos'
      ]
    },
    friendship: {
      strengths: [
        'Se aprende mucho de la perspectiva del otro',
        'Se pueden disfrutar juntos de actividades muy variadas',
        'Se puede compartir un crecimiento a largo plazo'
      ],
      challenges: [
        'Los intereses pueden apuntar en direcciones distintas',
        'Los estilos sociales y los ritmos pueden diferir',
        'Se necesita esfuerzo para comprenderse'
      ],
      advice: [
        'Buscar intereses y aficiones en común',
        'Respetar el ritmo de cada uno',
        'Profundizar el vínculo con contacto regular'
      ]
    },
    work: {
      strengths: [
        'Las fortalezas diferentes pueden complementarse',
        'Se pueden resolver problemas desde varios ángulos',
        'Una división clara de roles mejora la eficiencia'
      ],
      challenges: [
        'Los estilos de trabajo diferentes pueden generar roces',
        'Las prioridades pueden juzgarse de forma distinta',
        'Los métodos de comunicación necesitan ajustes'
      ],
      advice: [
        'Definir roles y responsabilidades con claridad',
        'Alinear expectativas mediante comunicación regular',
        'Entender y respetar la forma de trabajar del otro'
      ]
    },
    cognitive:
      '{type1} y {type2} priorizan funciones cognitivas diferentes y pueden aprender mucho el uno del otro.',
    realLife:
      'Una relación diversa favorece el crecimiento mutuo y amplía la perspectiva de ambos.'
  },
  zh: {
    love: {
      strengths: ['能够尊重彼此个性的关系', '不同视角带来新的发现', '共同成长的机会很多'],
      challenges: ['需要理解彼此沟通方式的差异', '价值观和优先顺序可能不同', '需要调整以发挥彼此的优势'],
      advice: ['定期安排坦诚沟通的时间', '把差异视为学习的机会', '寻找并培养共同的目标和价值观']
    },
    friendship: {
      strengths: ['能从彼此的视角学到很多', '可以一起享受丰富多样的活动', '能够分享长期的成长'],
      challenges: ['兴趣和关注的方向可能不同', '社交风格和节奏存在差异', '需要努力相互理解'],
      advice: ['寻找共同的兴趣和爱好', '尊重彼此的节奏', '通过定期交流加深关系']
    },
    work: {
      strengths: ['不同的优势可以互补', '能从多角度解决问题', '明确分工可以提高效率'],
      challenges: ['工作方式不同容易产生摩擦', '对优先事项的判断不同', '需要调整沟通方式'],
      advice: ['明确角色分工和责任范围', '通过定期沟通统一认识', '理解并尊重彼此的工作方式']
    },
    cognitive: '{type1} 与 {type2} 的认知功能优先顺序不同，是能够互相学习的关系。',
    realLife: '多元的关系有助于彼此成长，并拓宽双方的视野。'
  },
  ru: {
    love: {
      strengths: [
        'Отношения, в которых оба уважают индивидуальность друг друга',
        'Новые открытия благодаря разным точкам зрения',
        'Много возможностей для совместного роста'
      ],
      challenges: [
        'Разные стили общения требуют понимания',
        'Ценности и приоритеты могут не совпадать',
        'Нужны корректировки, чтобы использовать сильные стороны друг друга'
      ],
      advice: [
        'Регулярно находить время для честного разговора',
        'Воспринимать различия как возможность для обучения',
        'Находить и развивать общие цели и ценности'
      ]
    },
    friendship: {
      strengths: [
        'Можно многому научиться, глядя на вещи глазами другого',
        'Можно вместе наслаждаться самыми разными занятиями',
        'Можно разделить долгосрочный рост'
      ],
      challenges: [
        'Интересы могут быть направлены в разные стороны',
        'Социальные стили и темпы могут различаться',
        'Нужны усилия, чтобы понять друг друга'
      ],
      advice: [
        'Искать общие интересы и увлечения',
        'Уважать темп друг друга',
        'Укреплять связь регулярным общением'
      ]
    },
    work: {
      strengths: [
        'Разные сильные стороны могут дополнять друг друга',
        'Можно решать проблемы с разных сторон',
        'Чёткое разделение ролей повышает эффективность'
      ],
      challenges: [
        'Разные рабочие стили могут вызывать трения',
        'Приоритеты могут оцениваться по-разному',
        'Способы коммуникации требуют согласования'
      ],
      advice: [
        'Чётко определить роли и зоны ответственности',
        'Регулярно синхронизировать ожидания через общение',
        'Понимать и уважать рабочий стиль друг друга'
      ]
    },
    cognitive:
      '{type1} и {type2} по-разному расставляют приоритеты когнитивных функций и могут многому научиться друг у друга.',
    realLife:
      'Разнообразные отношения способствуют взаимному росту и расширяют кругозор обоих.'
  }
};
