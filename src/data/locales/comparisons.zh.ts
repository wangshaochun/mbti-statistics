import type { TypeComparison } from '../comparisons';

export const comparisonDatabaseZh: Record<string, TypeComparison> = {
  'infp-infj': {
    type1: 'INFP',
    type2: 'INFJ',
    slug: 'infp-infj',
    summary: 'INFP 与 INFJ 都内向、直觉，并重视情感判断，乍看之下很相似；但由于认知功能不同，他们在信息处理与决策方式上有很大差异。',
    keyDifferences: [
      {
        aspect: '主导功能',
        type1Trait: 'Fi（内向情感）——以内心的价值观为判断基准',
        type2Trait: 'Ni（内向直觉）——优先深层洞察与愿景'
      },
      {
        aspect: '决策方式',
        type1Trait: '将个人价值观与真实性置于首位',
        type2Trait: '重视整体愿景与和谐'
      },
      {
        aspect: '计划性',
        type1Trait: '灵活而流动（P 型），会一直探索可能性到截止日期前',
        type2Trait: '有计划且结构化（J 型），提前做决定以获得安心感'
      },
      {
        aspect: '表达',
        type1Trait: '内心情感深厚但表达克制，通过艺术表达',
        type2Trait: '表达对他人的体贴，积极营造和谐'
      },
      {
        aspect: '理想追求',
        type1Trait: '通过个人真实性与自我表达实现理想',
        type2Trait: '通过社会影响与他人的成长实现理想'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Fi（内向情感）', 'Ne（外向直觉）', 'Si（内向感觉）', 'Te（外向思考）'],
      type2Stack: ['Ni（内向直觉）', 'Fe（外向情感）', 'Ti（内向思考）', 'Se（外向感觉）'],
      analysis: 'INFP 以 Fi-Ne 基于个人价值观探索多样可能性。INFJ 以 Ni-Fe 描绘统一的愿景，并在与他人的和谐中将其实现。由于这一差异，INFP 优先“个人的真实性”，而 INFJ 优先“集体的和谐与成长”。'
    },
    careerDifferences: {
      type1Careers: ['作家', '咨询师', '艺术家', '撰稿人', '社会工作者'],
      type2Careers: ['心理咨询师', '教师', '教练', '组织发展顾问', 'HR 经理'],
      overlap: ['心理咨询', '教育', '写作', '创意领域'],
      explanation: 'INFP 喜欢能发挥个人自我表达与真实性的创造性工作。INFJ 追求支持他人成长、对组织或社区产生长期影响的角色。'
    },
    relationshipStyle: {
      type1Style: '渴望深厚的情感联结，但也重视独立性与个人空间。看重伴侣的真实性与价值观的一致。',
      type2Style: '追求深层的精神联结与相互理解。希望支持伴侣的成长，并共享长期愿景。',
      comparison: '两种类型都追求深度关系，但 INFP 重视“能否做真实的自己”，INFJ 重视“能否共同成长”。'
    },
    commonMisconceptions: [
      '两者都是理想主义者，但 INFP 追求基于个人价值观的理想，INFJ 追求包含社会影响的理想',
      'INFP 看似情绪化，实则内敛；INFJ 看似冷静，实则对他人的情感敏感',
      '两者都内向，但 INFJ 借助 Fe（外向情感）更容易适应社交场合',
      'INFP 看似优柔寡断，其实是在探索可能性；INFJ 决策快，但之后也可能产生疑虑'
    ],
    howToDistinguish: [
      {
        question: '对于截止日期和计划，你有什么感觉？',
        type1Answer: 'INFP: 截止日期是压力，但想一直探索可能性到最后一刻。计划能灵活更改会更好。',
        type2Answer: 'INFJ: 提前制定计划、比截止日期更早完成会感到安心。计划外的变更会带来压力。'
      },
      {
        question: '你的价值观和决策标准是什么？',
        type1Answer: 'INFP: 自己内心的价值观与真实性。“这对自己是否正确？能否做真实的自己？”',
        type2Answer: 'INFJ: 整体愿景与和谐。“这在长期来看是否会对他人产生好的影响？”'
      },
      {
        question: '你如何与他人相处？',
        type1Answer: 'INFP: 喜欢深入的一对一关系。在群体中容易成为观察者。自己的情感会藏在心里。',
        type2Answer: 'INFJ: 察觉并照顾他人的情感。会努力营造群体的和谐。希望支持他人的成长。'
      },
      {
        question: '你的信息处理风格是？',
        type1Answer: 'INFP: 同时思考多种可能性（Ne）。用“也许……”展开想象。',
        type2Answer: 'INFJ: 收敛于一个深层愿景（Ni）。凭直觉理解“事情会变成这样”。'
      }
    ]
  },

  'intj-entj': {
    type1: 'INTJ',
    type2: 'ENTJ',
    slug: 'intj-entj',
    summary: 'INTJ 与 ENTJ 都是直觉思考型，兼具战略性与逻辑性，但由于能量方向（内向/外向）不同，领导风格与执行方式也有所差异。',
    keyDifferences: [
      {
        aspect: '能量来源',
        type1Trait: '内向型（I）——通过独处思考充电，喜欢独立工作',
        type2Trait: '外向型（E）——通过与人交流充电，从带领团队中获得活力'
      },
      {
        aspect: '领导力',
        type1Trait: '幕后的战略家，以专家身份发挥影响力',
        type2Trait: '站在前台的领导者，统率整个组织'
      },
      {
        aspect: '决策',
        type1Trait: '充分分析后再决定（Ni 优先）',
        type2Trait: '迅速决断并付诸行动（Te 优先）'
      },
      {
        aspect: '沟通',
        type1Trait: '必要最小限度，喜欢深入讨论',
        type2Trait: '积极主动，构建广泛人脉'
      },
      {
        aspect: '焦点',
        type1Trait: '愿景与长期战略（Ni-Te）',
        type2Trait: '执行与结果（Te-Ni）'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Ni（内向直觉）', 'Te（外向思考）', 'Fi（内向情感）', 'Se（外向感觉）'],
      type2Stack: ['Te（外向思考）', 'Ni（内向直觉）', 'Se（外向感觉）', 'Fi（内向情感）'],
      analysis: 'INTJ 以 Ni-Te 从深层洞察中制定战略，并逻辑性地执行。ENTJ 以 Te-Ni 优先高效执行，并拥有支撑执行的愿景。这种功能顺序的差异，造就了方法上的不同。'
    },
    careerDifferences: {
      type1Careers: ['战略顾问', '系统架构师', '研究者', '投资分析师', '专家'],
      type2Careers: ['CEO', '经营高管', '项目经理', '创业者', '政治家'],
      overlap: ['管理咨询', '战略制定', 'IT 管理职', '业务开发'],
      explanation: 'INTJ 喜欢发挥专业知识与独特愿景的角色。ENTJ 追求带领组织、推动大规模执行的角色。'
    },
    relationshipStyle: {
      type1Style: '喜欢少数而深入的关系。尊重伴侣的独立性，追求智力上的刺激。',
      type2Style: '善于社交，拥有广泛人脉。希望与伴侣共同达成目标。',
      comparison: '两种类型都重视效率与逻辑，但 INTJ 为关系带来安静的深度，ENTJ 带来积极的领导力。'
    },
    commonMisconceptions: [
      '两者都有战略眼光，但 INTJ 从愿景出发，ENTJ 从执行出发',
      'INTJ 内向，但观点明确。ENTJ 外向，积极施加影响',
      '两者情感表达都较少，但 INTJ 以 Fi（内向情感）拥有深厚价值观，ENTJ 优先效率',
      'INTJ 是完美主义，ENTJ 是结果主义'
    ],
    howToDistinguish: [
      {
        question: '对于领导角色，你有什么感觉？',
        type1Answer: 'INTJ: 必要时会承担，但更想作为专家在幕后贡献。不喜欢站在众人面前。',
        type2Answer: 'ENTJ: 自然而然地走到前面承担领导。从带领组织中获得成就感。'
      },
      {
        question: '你的决策过程是？',
        type1Answer: 'INTJ: 充分分析，理解全局后再决定。不擅长被催促。',
        type2Answer: 'ENTJ: 迅速决断，立即付诸行动。比起分析更优先行动。'
      },
      {
        question: '你如何充电？',
        type1Answer: 'INTJ: 在独处时间沉浸于阅读或思考。社交活动会让人疲惫。',
        type2Answer: 'ENTJ: 通过见人、讨论、推动项目获得活力。'
      },
      {
        question: '你在团队中的角色是？',
        type1Answer: 'INTJ: 作为战略制定或问题解决的专家做贡献。希望独立工作。',
        type2Answer: 'ENTJ: 作为团队领导统率全局，激励成员。'
      }
    ]
  },

  'enfp-enfj': {
    type1: 'ENFP',
    type2: 'ENFJ',
    slug: 'enfp-enfj',
    summary: 'ENFP 与 ENFJ 都外向、直觉，重视与他人的互动，但判断标准（情感 vs 知觉）的不同，使他们的方法与优先顺序有所差异。',
    keyDifferences: [
      {
        aspect: '主导功能',
        type1Trait: 'Ne（外向直觉）——优先探索可能性',
        type2Trait: 'Fe（外向情感）——优先和谐与他人的需求'
      },
      {
        aspect: '计划性',
        type1Trait: '灵活自发（P 型），享受变化',
        type2Trait: '有计划且有条理（J 型），喜欢结构'
      },
      {
        aspect: '焦点',
        type1Trait: '点子与可能性，“还能这样做！”',
        type2Trait: '他人的成长与和谐，“让大家都幸福”'
      },
      {
        aspect: '决策',
        type1Trait: '基于个人价值观（Fi）',
        type2Trait: '考虑群体和谐（Fe）'
      },
      {
        aspect: '执行',
        type1Trait: '冲动，对多个项目感兴趣',
        type2Trait: '有计划，重视持续执行'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Ne（外向直觉）', 'Fi（内向情感）', 'Te（外向思考）', 'Si（内向感觉）'],
      type2Stack: ['Fe（外向情感）', 'Ni（内向直觉）', 'Se（外向感觉）', 'Ti（内向思考）'],
      analysis: 'ENFP 以 Ne-Fi 探索新的可能性，并依据个人价值观做判断。ENFJ 以 Fe-Ni 优先考虑人们的和谐，并以长期愿景引导。由于这一差异，ENFP 成为“探索者”，ENFJ 成为“引导者”。'
    },
    careerDifferences: {
      type1Careers: ['营销人员', '创作者', '创新者', '记者', '顾问'],
      type2Careers: ['教师', '教练', 'HR 专家', 'NPO 领导者', '咨询师'],
      overlap: ['沟通类职位', '创意领域', '教练辅导', '团队建设'],
      explanation: 'ENFP 喜欢发挥创造力与新点子的角色。ENFJ 追求支持他人成长、营造组织和谐的角色。'
    },
    relationshipStyle: {
      type1Style: '热情而自发。希望与伴侣一起享受新的体验。也重视独立性。',
      type2Style: '全心投入且支持性强。希望支持伴侣的成长，建立和谐的关系。',
      comparison: '两种类型都温暖而重感情，但 ENFP 在关系中追求自由的探索，ENFJ 追求稳定的成长。'
    },
    commonMisconceptions: [
      '两者都善于社交，但 ENFP 因好奇心与人交往，ENFJ 因体贴他人与人交往',
      'ENFP 看似自由奔放，实则有深厚的价值观。ENFJ 有计划性且责任感强',
      '两者都是理想主义者，但 ENFP 追求可能性，ENFJ 追求他人的成长',
      'ENFP 兴趣广泛、焦点分散。ENFJ 朝着一致的目标前进'
    ],
    howToDistinguish: [
      {
        question: '对于计划和截止日期，你有什么感觉？',
        type1Answer: 'ENFP: 灵活一些更好。计划可以更改，希望能应对新的点子。',
        type2Answer: 'ENFJ: 提前计划让人安心。希望遵守截止日期，履行责任。'
      },
      {
        question: '你的决策标准是？',
        type1Answer: 'ENFP: 自己的价值观与直觉。“这对自己是否有意义？”',
        type2Answer: 'ENFJ: 群体的和谐与对他人的影响。“这对大家是否都好？”'
      },
      {
        question: '你在群体中的角色是？',
        type1Answer: 'ENFP: 提出点子，活跃气氛。提供新的视角。',
        type2Answer: 'ENFJ: 凝聚群体，营造所有人都能参与的环境。承担领导角色。'
      },
      {
        question: '你如何分配注意力？',
        type1Answer: 'ENFP: 同时追求多个项目或兴趣。希望拓展可能性。',
        type2Answer: 'ENFJ: 朝着一致的目标有计划地前进。希望支持他人的成长。'
      }
    ]
  },

  'istj-isfj': {
    type1: 'ISTJ',
    type2: 'ISFJ',
    slug: 'istj-isfj',
    summary: 'ISTJ 与 ISFJ 都内向、感觉型，责任感强，但判断标准（思考 vs 情感）的不同，使他们的决策方式与优先顺序有所差异。',
    keyDifferences: [
      {
        aspect: '判断标准',
        type1Trait: 'Te（外向思考）——优先逻辑与效率',
        type2Trait: 'Fe（外向情感）——优先和谐与他人的感受'
      },
      {
        aspect: '决策',
        type1Trait: '基于客观事实与规则',
        type2Trait: '重视对他人的影响与情感关怀'
      },
      {
        aspect: '沟通',
        type1Trait: '直接、重视事实，传达必要的事情',
        type2Trait: '温暖体贴，考虑对方的感受'
      },
      {
        aspect: '面对冲突',
        type1Trait: '通过逻辑讨论寻求解决',
        type2Trait: '回避冲突，努力保持和谐'
      },
      {
        aspect: '工作焦点',
        type1Trait: '完成任务与效率',
        type2Trait: '支持他人与协作'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Si（内向感觉）', 'Te（外向思考）', 'Fi（内向情感）', 'Ne（外向直觉）'],
      type2Stack: ['Si（内向感觉）', 'Fe（外向情感）', 'Ti（内向思考）', 'Ne（外向直觉）'],
      analysis: '两者都以 Si 为主导功能，重视过去的经验与既定的方法，但 ISTJ 以 Te（逻辑·效率）判断，ISFJ 以 Fe（和谐·体贴）判断。这一差异使他们在相同情况下做出不同的应对。'
    },
    careerDifferences: {
      type1Careers: ['会计师', '工程师', '审计师', '项目经理', '法律专家'],
      type2Careers: ['护士', '教师', '行政职员', '客户服务', '人事专员'],
      overlap: ['管理职', '质量管理', '组织运营', '传统职业'],
      explanation: 'ISTJ 喜欢重视逻辑与系统的角色。ISFJ 追求支持他人、营造和谐的角色。'
    },
    relationshipStyle: {
      type1Style: '诚实且责任感强。通过实际的支援表达爱意。情感表达较为克制。',
      type2Style: '全心投入且温暖。对对方的需求敏感，给予细致体贴。',
      comparison: '两种类型都忠诚并追求稳定，但 ISTJ 以务实的方式支持，ISFJ 以情感的方式支持。'
    },
    commonMisconceptions: [
      '两者责任感都很强，但 ISTJ 优先规则，ISFJ 优先人',
      'ISTJ 看似冷淡，实则诚实。ISFJ 温暖，关心他人',
      '两者都传统，但 ISTJ 重视效率，ISFJ 重视和谐',
      'ISTJ 严格，ISFJ 灵活（出于对人的体贴）'
    ],
    howToDistinguish: [
      {
        question: '面对冲突或问题时，你会如何应对？',
        type1Answer: 'ISTJ: 基于事实和规则进行逻辑讨论，找到解决方案。',
        type2Answer: 'ISFJ: 回避冲突，优先妥协与和谐。不想伤害对方的感情。'
      },
      {
        question: '你的决策标准是？',
        type1Answer: 'ISTJ: 逻辑、效率、既有规则。“这是否最合理？”',
        type2Answer: 'ISFJ: 对他人的影响、情感关怀。“这是否会伤害对方？”'
      },
      {
        question: '你在团队中的角色是？',
        type1Answer: 'ISTJ: 高效完成任务，保证质量。重视遵守规则。',
        type2Answer: 'ISFJ: 支持团队成员，营造和谐的环境。'
      },
      {
        question: '你如何给予反馈？',
        type1Answer: 'ISTJ: 直接且基于事实。明确指出需要改进的地方。',
        type2Answer: 'ISFJ: 温和体贴。以不伤害对方感情的方式传达。'
      }
    ]
  },
  'intp-intj': {
    type1: 'INTP',
    type2: 'INTJ',
    slug: 'intp-intj',
    summary: 'INTP 与 INTJ 都求知欲旺盛、富有逻辑，属于“建筑师”类型，但 INTP 喜欢理解过程与灵活探索，INTJ 重视达成结果与高效执行。',
    keyDifferences: [
      {
        aspect: '思考方式',
        type1Trait: 'Ti（内向思考）——追求准确定义与内部逻辑的一致性',
        type2Trait: 'Te（外向思考）——追求实际效果与外部系统的效率化'
      },
      {
        aspect: '信息处理',
        type1Trait: 'Ne（外向直觉）——发散式。考虑所有可能性，保留选项',
        type2Trait: 'Ni（内向直觉）——收敛式。筛选出最佳结论，朝目标前进'
      },
      {
        aspect: '计划性',
        type1Trait: 'P 型——灵活即兴。享受意外的发现',
        type2Trait: 'J 型——有计划且果断。希望减少并管理不确定性'
      },
      {
        aspect: '沟通',
        type1Trait: '详细而准确，但得出结论可能需要时间',
        type2Trait: '简洁且重视结论。有厌恶无目的对话的倾向'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Ti（内向思考）', 'Ne（外向直觉）', 'Si（内向感觉）', 'Fe（外向情感）'],
      type2Stack: ['Ni（内向直觉）', 'Te（外向思考）', 'Fi（内向情感）', 'Se（外向感觉）'],
      analysis: 'INTP 以 Ti-Ne 重视理解“为什么会这样”的机制并探索可能性。INTJ 以 Ni-Te 重视构建“如何实现”的愿景并执行。'
    },
    careerDifferences: {
      type1Careers: ['研究者', '程序员', '哲学家', '教授', '系统分析师'],
      type2Careers: ['经营战略家', '项目经理', '系统架构师', '创业者', '顾问'],
      overlap: ['工程师', '科学家', '分析师', '技术职'],
      explanation: 'INTP 喜欢能满足纯粹求知欲、截止日期较少的研发环境。INTJ 喜欢能将愿景化为现实、构建并改善系统、具有影响力的角色。'
    },
    relationshipStyle: {
      type1Style: '尊重自立性，追求智力刺激。不擅长情感表达，也希望伴侣讲逻辑。',
      type2Style: '重视长期承诺。追求与伴侣共同成长并共享目标。',
      comparison: 'INTP 追求“有趣的讨论”，INTJ 追求“建设性的关系”。'
    },
    commonMisconceptions: [
      '两者都很聪明，但 INTP 是学者气质，INTJ 是参谋气质',
      'INTP 看似优柔寡断，其实是在收集信息。INTJ 看似固执，实则有愿景',
      'INTP 拘泥于细致的定义，INTJ 拘泥于整体结构'
    ],
    howToDistinguish: [
      {
        question: '解决问题时，你会如何入手？',
        type1Answer: 'INTP: 理解根本原理，从各个角度分析。有时会优先考虑理论上的正确性而非解决方案的实用性。',
        type2Answer: 'INTJ: 找出最高效、最有效的解决方案，并制定执行计划。对无法使用的理论不感兴趣。'
      },
      {
        question: '当有新信息进来时，你的反应是？',
        type1Answer: 'INTP: “有意思！也许能修正此前的理论”，欢迎并重新思考。',
        type2Answer: 'INTJ: 觉得“这会妨碍计划”，或者立即判断它是否有助于达成目标。'
      }
    ]
  },
  'isfp-infp': {
    type1: 'ISFP',
    type2: 'INFP',
    slug: 'isfp-infp',
    summary: 'ISFP 与 INFP 都以 Fi（内向情感）为主导功能，因此重视个人价值观与真实性，但 ISFP 重视现实世界中的感官体验，INFP 重视理想世界中的意义与可能性。',
    keyDifferences: [
      {
        aspect: '认知焦点',
        type1Trait: 'Se（外向感觉）——“此时此地”的体验、美、具体行动',
        type2Trait: 'Ne（外向直觉）——未来的可能性、意义、抽象概念'
      },
      {
        aspect: '表达方式',
        type1Trait: '视觉性、物理性的表达（时尚、艺术、行动）',
        type2Trait: '语言性、概念性的表达（诗歌、故事、隐喻）'
      },
      {
        aspect: '兴趣对象',
        type1Trait: '具体体验、自然、动物、手工艺',
        type2Trait: '人的心理、哲学、社会问题、幻想'
      },
      {
        aspect: '行动风格',
        type1Trait: '务实且适应力强。先做再说',
        type2Trait: '爱做梦、追逐理想。行动前深入思考'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Fi（内向情感）', 'Se（外向感觉）', 'Ni（内向直觉）', 'Te（外向思考）'],
      type2Stack: ['Fi（内向情感）', 'Ne（外向直觉）', 'Si（内向感觉）', 'Te（外向思考）'],
      analysis: '两者都以 Fi 重视“做自己”，但 ISFP 用 Se 通过五感品味世界并表达。INFP 用 Ne 在心中拓展世界，探索意义。'
    },
    careerDifferences: {
      type1Careers: ['时装设计师', '厨师', '兽医', '工匠', '室内设计师'],
      type2Careers: ['作家', '心理咨询师', '编辑', '人权活动家', '哲学家'],
      overlap: ['艺术家', '音乐家', '与疗愈相关的工作', '创意职'],
      explanation: 'ISFP 喜欢能发挥具体审美品味的务实工作。INFP 喜欢处理语言与概念、触动人心的工作。'
    },
    relationshipStyle: {
      type1Style: '通过行动或礼物而非语言表达爱意。希望一起度过愉快的时光。',
      type2Style: '追求深层的精神联结与对话。希望分享彼此的梦想与理想。',
      comparison: 'ISFP 追求“感官上的共享”，INFP 追求“精神上的共享”。'
    },
    commonMisconceptions: [
      '两者都是艺术家，但 ISFP 偏视觉，INFP 偏文学',
      'ISFP 看似不现实，其实观察力非常敏锐',
      'INFP 看似柔弱，但为了信念会变得非常坚强'
    ],
    howToDistinguish: [
      {
        question: '休息日你想做什么？',
        type1Answer: 'ISFP: 想吃好吃的、去大自然中走走、享受购物。',
        type2Answer: 'INFP: 想在咖啡馆读书、沉浸在幻想中、进行深入的交谈。'
      },
      {
        question: '你如何看待抽象理论或哲学？',
        type1Answer: 'ISFP: 如果与现实生活无关就不太感兴趣。喜欢具体、看得见的东西。',
        type2Answer: 'INFP: 非常感兴趣。喜欢思考人生的意义或宇宙的心理。'
      }
    ]
  }
};
