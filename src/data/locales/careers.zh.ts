import type { CareerDetail } from '../careers';

export const careerDatabaseZh: Record<string, CareerDetail> = {
  'software-engineer': {
    slug: 'software-engineer',
    name: '软件工程师',
    category: 'IT·科技',
    description: '软件工程师是使用编程语言设计、开发与维护软件及应用程序的专业人员。需要逻辑思维能力、问题解决能力以及持续学习的意愿。',
    requiredSkills: [
      '掌握编程语言（Java、Python、JavaScript 等）',
      '逻辑思维与问题解决能力',
      '理解数据结构与算法',
      '使用版本控制系统（Git）',
      '团队协作能力',
      '持续学习的意愿与适应力'
    ],
    suitableTypes: [
      { type: 'INTJ', rating: 5, reason: '以系统性思考和长期愿景在架构设计上表现出色' },
      { type: 'INTP', rating: 5, reason: '以逻辑分析和对新技术的好奇心创造创新的解决方案' },
      { type: 'ISTJ', rating: 4, reason: '注重细节，实现可靠的代码质量' },
      { type: 'ENTJ', rating: 4, reason: '以领导力和高效推动大型项目' },
      { type: 'ENTP', rating: 4, reason: '擅长创造性的问题解决和对新技术的探索' },
      { type: 'ISTP', rating: 4, reason: '实践技能和故障排查能力出色' }
    ],
    typeAnalysis: {
      'INTJ': {
        strengths: [
          '能够俯瞰整个系统，设计最优架构',
          '制定并执行长期技术战略的能力',
          '将复杂问题逻辑化拆解并解决'
        ],
        weaknesses: [
          '对细小的缺陷修复和维护工作感到乏味',
          '容易缺乏团队内的沟通',
          '完美主义，有时会错过截止日期'
        ],
        advice: '以架构师、技术负责人、系统设计等角色为目标吧。请通过定期的代码评审，在团队内注意知识共享。'
      },
      'INTP': {
        strengths: [
          '快速掌握新技术和框架',
          '为现有问题发现创新性的解决方法',
          '看穿逻辑错误的敏锐分析力'
        ],
        weaknesses: [
          '容易轻视实际的截止日期',
          '把文档工作往后拖',
          '同时接手多个项目却无法完成'
        ],
        advice: '研究开发、新技术验证实验、算法开发等领域很适合你。请利用任务管理工具，明确截止日期。'
      },
      'ISTJ': {
        strengths: [
          '编写可靠、缺陷少的代码',
          '遵守既定的最佳实践',
          '为系统维护和稳定运行做出贡献'
        ],
        weaknesses: [
          '对迁移到新技术过于谨慎',
          '相比创造性地解决问题，更喜欢沿用现有方法',
          '对突然的规格变更感到压力'
        ],
        advice: '后端开发、安全、质量保证领域比较适合。新技术可以先小规模尝试再引入，这样更容易适应。'
      }
    },
    careerPath: [
      '初级工程师（1-2年）',
      '中级工程师（3-5年）',
      '高级工程师（6-10年）',
      '技术负责人 / 架构师（10年以上）',
      'CTO / 工程经理'
    ],
    famousPeople: [
      { name: '比尔·盖茨', type: 'INTJ', achievement: 'Microsoft 创始人、慈善家' },
      { name: '马克·扎克伯格', type: 'INTJ', achievement: 'Facebook 创始人' },
      { name: '拉里·佩奇', type: 'INTP', achievement: 'Google 联合创始人' }
    ],
    relatedCareers: ['data-scientist', 'system-architect', 'devops-engineer']
  },

  'teacher': {
    slug: 'teacher',
    name: '教师·教育工作者',
    category: '教育',
    description: '教师是支持学生学习与成长、传授知识与技能的专业人员。耐心、沟通能力以及对他人的共情能力非常重要。',
    requiredSkills: [
      '专业领域的深厚知识',
      '沟通能力与演示技巧',
      '耐心与灵活性',
      '对学生的共情与理解',
      '课程计划与教材编写能力',
      '班级管理能力'
    ],
    suitableTypes: [
      { type: 'ENFJ', rating: 5, reason: '满怀热情地发掘学生的潜力并支持其成长' },
      { type: 'INFJ', rating: 5, reason: '深入理解每一位学生，支持其长期成长' },
      { type: 'ESFJ', rating: 5, reason: '营造温暖支持的环境，擅长与学生建立关系' },
      { type: 'ENFP', rating: 4, reason: '以富有创意且有趣的课堂激发学生的兴趣' },
      { type: 'ISTJ', rating: 4, reason: '提供系统化、有组织的教育' },
      { type: 'ISFJ', rating: 4, reason: '提供全心投入且细致入微的支持' }
    ],
    typeAnalysis: {
      'ENFJ': {
        strengths: [
          '看透每一位学生的潜力，促进其成长',
          '在教室里营造温暖鼓励的氛围',
          '能与学生建立深厚的信任关系'
        ],
        weaknesses: [
          '过于把学生的问题当成自己的问题',
          '容易牺牲自己的时间',
          '有回避批评性反馈的倾向'
        ],
        advice: '年级主任、升学指导、教育协调员等角色比较适合。请有意识地做好自我关怀并设定边界。'
      },
      'INFJ': {
        strengths: [
          '理解学生的深层需求',
          '拥有长期的教育愿景',
          '在个别辅导中能发挥真正价值'
        ],
        weaknesses: [
          '对管理大班额感到压力',
          '因理想与现实的差距而疲惫',
          '对行政事务感到负担'
        ],
        advice: '小班制教育、心理咨询、特殊教育比较适合。不要追求完美，认可微小的进步很重要。'
      },
      'ESFJ': {
        strengths: [
          '对学生需求敏感并能迅速回应',
          '与家长建立良好关系',
          '维持班级的和谐'
        ],
        weaknesses: [
          '总想回避批评与冲突',
          '抵触变化和新的教育方法',
          '过度在意他人对自己的评价'
        ],
        advice: '小学教师、班主任、学生指导比较适合。请保持接受建设性反馈的灵活性。'
      }
    },
    careerPath: [
      '教育实习生',
      '新任教师（1-3年）',
      '骨干教师（4-10年）',
      '主任教师 / 年级主任（10-15年）',
      '副校长 / 校长 / 教育行政'
    ],
    famousPeople: [
      { name: '马拉拉·优素福扎伊', type: 'INFJ', achievement: '教育活动家、诺贝尔和平奖得主' },
      { name: '奥普拉·温弗瑞', type: 'ENFJ', achievement: '媒体界偶像、教育慈善家' }
    ],
    relatedCareers: ['counselor', 'educational-consultant', 'corporate-trainer']
  },

  'designer': {
    slug: 'designer',
    name: '设计师',
    category: '创意',
    description: '设计师是通过视觉传达，创造兼顾美感与功能性的作品的专业人员。需要创造力、审美品味和用户视角。',
    requiredSkills: [
      '熟练使用设计工具（Adobe CC、Figma 等）',
      '色彩理论与排版知识',
      '对用户体验（UX）的理解',
      '与客户沟通的能力',
      '对趋势的敏感度',
      '接受反馈的灵活性'
    ],
    suitableTypes: [
      { type: 'INFP', rating: 5, reason: '以独特的审美愿景和深厚感性创造打动人心的设计' },
      { type: 'ISFP', rating: 5, reason: '以务实的审美品味和对细节的坚持创作精致作品' },
      { type: 'ENFP', rating: 4, reason: '以创意点子和用户视角提出创新设计' },
      { type: 'INTJ', rating: 4, reason: '以系统化方法和战略思维擅长 UX 设计' },
      { type: 'INFJ', rating: 4, reason: '理解用户的深层需求，创造有意义的设计' },
      { type: 'ISTP', rating: 3, reason: '擅长实用且功能性强的设计' }
    ],
    typeAnalysis: {
      'INFP': {
        strengths: [
          '独创且富有个性的视觉表达',
          '诉诸情感、富有故事性的设计',
          '将品牌价值观视觉化的能力'
        ],
        weaknesses: [
          '客户的实际要求与理想之间的平衡',
          '抗不过截止日期的压力',
          '把批评性反馈当成针对个人'
        ],
        advice: '品牌塑造、插画、视觉叙事比较适合。充实作品集，确立自己的风格吧。'
      },
      'ISFP': {
        strengths: [
          '精致的审美品味与色彩感',
          '注重细节、做工细致',
          '实用性与美感的平衡'
        ],
        weaknesses: [
          '不擅长自我推广',
          '难以管理大型项目',
          '不擅长理论性说明'
        ],
        advice: '产品设计、UI/UX、包装设计比较适合。用作品说话，与值得信赖的伙伴协作吧。'
      },
      'ENFP': {
        strengths: [
          '新颖的点子与独特的视角',
          '与客户建立良好关系',
          '深入理解用户需求'
        ],
        weaknesses: [
          '多个项目导致焦点分散',
          '细节收尾有时不够扎实',
          '容易对常规工作感到厌倦'
        ],
        advice: 'UX 设计、创意指导、概念开发比较适合。用项目管理工具让进度可视化吧。'
      }
    },
    careerPath: [
      '初级设计师（1-2年）',
      '设计师（3-5年）',
      '高级设计师（6-10年）',
      '艺术指导 / 设计主管（10年以上）',
      '创意总监 / 自由职业'
    ],
    famousPeople: [
      { name: '史蒂夫·乔布斯', type: 'ENTJ', achievement: '确立了 Apple 产品的设计哲学' },
      { name: '保罗·兰德', type: 'INTJ', achievement: '传奇平面设计师' }
    ],
    relatedCareers: ['ux-designer', 'art-director', 'illustrator']
  },

  'nurse': {
    slug: 'nurse',
    name: '护士',
    category: '医疗·健康照护',
    description: '护士是负责患者护理与健康管理的医疗专业人员。需要共情能力、耐心、实务技能和迅速的判断力。',
    requiredSkills: [
      '医疗知识与临床技能',
      '对患者的共情与倾听能力',
      '抗压能力与冷静的判断力',
      '团队医疗中的协作能力',
      '准确性与对细节的关注',
      '体力与精神韧性'
    ],
    suitableTypes: [
      { type: 'ISFJ', rating: 5, reason: '提供全心投入且细致的护理，守护患者的安心' },
      { type: 'ESFJ', rating: 5, reason: '以温暖支持的态度支持患者及其家属' },
      { type: 'INFJ', rating: 4, reason: '理解患者的深层需求，提供全人照护' },
      { type: 'ISTJ', rating: 4, reason: '准确可靠的医疗操作与记录管理' },
      { type: 'ENFJ', rating: 4, reason: '鼓励患者康复，凝聚团队' },
      { type: 'ISFP', rating: 3, reason: '以温柔体贴的护理支持患者' }
    ],
    typeAnalysis: {
      'ISFJ': {
        strengths: [
          '细致察觉并回应患者需求',
          '全心投入、责任感强的护理',
          '切实执行既定流程'
        ],
        weaknesses: [
          '把自己的需求放在后面，容易耗尽精力',
          '过于回避冲突和批评',
          '适应变化需要时间'
        ],
        advice: '病房护理、慢性期护理、居家护理比较适合。请优先自我关怀，定期休息。'
      },
      'ESFJ': {
        strengths: [
          '与患者及家属建立信任关系',
          '维持团队内的和谐',
          '营造温暖鼓励的氛围'
        ],
        weaknesses: [
          '过度卷入情感',
          '过于在意他人的评价',
          '回避艰难判断与冲突'
        ],
        advice: '门诊护理、患者教育、社区健康比较适合。请有意识地保持专业边界。'
      },
      'INFJ': {
        strengths: [
          '深入理解患者的心理与情感需求',
          '全人照护的视角',
          '支持长期健康改善'
        ],
        weaknesses: [
          '为理想与医疗现场的差距而苦恼',
          '容易因情绪劳动而疲惫',
          '对行政事务感到负担'
        ],
        advice: '精神科护理、缓和医疗、患者权益倡导比较适合。请心怀理想，同时注意设定现实的目标。'
      }
    },
    careerPath: [
      '新护士（1-3年）',
      '普通护士（4-7年）',
      '专科护士 / 认证护士（8-12年）',
      '护士长 / 管理职（12年以上）',
      '护理部长 / 护理教育者'
    ],
    relatedCareers: ['physical-therapist', 'medical-social-worker', 'healthcare-administrator']
  },

  'entrepreneur': {
    slug: 'entrepreneur',
    name: '创业者',
    category: '商业',
    description: '创业者是创办新事业、承担风险并推动其成长的专业人员。需要愿景、执行力、韧性和适应力。',
    requiredSkills: [
      '商业战略与计划制定',
      '领导力与团队建设',
      '风险管理与决策',
      '销售与营销技能',
      '财务管理基础知识',
      '韧性与从失败中学习的能力'
    ],
    suitableTypes: [
      { type: 'ENTJ', rating: 5, reason: '以战略愿景和强大的执行力推动组织成长' },
      { type: 'ENTP', rating: 5, reason: '以创新点子和灵活性开拓新市场' },
      { type: 'ESTJ', rating: 4, reason: '以高效运营和切实执行实现稳定增长' },
      { type: 'INTJ', rating: 4, reason: '以长期愿景和系统化方法创造独特价值' },
      { type: 'ESTP', rating: 4, reason: '以迅速决策和务实方法抓住机会' },
      { type: 'ENFP', rating: 4, reason: '以热情和人脉构建带动他人参与' }
    ],
    typeAnalysis: {
      'ENTJ': {
        strengths: [
          '清晰的愿景与战略执行力',
          '高效构建并扩展组织',
          '迅速做出艰难决策'
        ],
        weaknesses: [
          '容易轻视团队成员的情感',
          '过度追求完美而缺乏灵活性',
          '忽视细节性实务'
        ],
        advice: '重视规模化的初创企业比较适合。请提升情商（EQ），倾听团队的声音。'
      },
      'ENTP': {
        strengths: [
          '创造创新的商业模式',
          '迅速适应市场变化',
          '人脉构建与谈判能力'
        ],
        weaknesses: [
          '点子太多导致焦点分散',
          '轻视常规业务',
          '不擅长执行长期计划'
        ],
        advice: '颠覆式创新型业务比较适合。与负责执行的伙伴搭档，专注于战略吧。'
      },
      'INTJ': {
        strengths: [
          '发现独特的市场利基',
          '构建长期竞争优势',
          '推进系统化与自动化'
        ],
        weaknesses: [
          '不擅长社交拓展和销售',
          '完美主义导致产品上市延迟',
          '团队内沟通不足'
        ],
        advice: '科技、咨询、专业服务比较适合。尽早招聘销售和营销专家吧。'
      }
    },
    careerPath: [
      '创意验证·原型开发',
      '种子期 / 获取初期客户',
      'A轮 / 团队扩张',
      '规模化 / 市场扩展',
      '退出 / 下一个创业项目'
    ],
    famousPeople: [
      { name: '埃隆·马斯克', type: 'INTJ', achievement: 'Tesla、SpaceX 创始人' },
      { name: '理查德·布兰森', type: 'ENTP', achievement: 'Virgin Group 创始人' },
      { name: '史蒂夫·乔布斯', type: 'ENTJ', achievement: 'Apple 联合创始人' }
    ],
    relatedCareers: ['business-consultant', 'product-manager', 'venture-capitalist']
  },
  'marketer': {
    slug: 'marketer',
    name: '市场营销人员',
    category: '销售·市场营销',
    description: '市场营销人员通过市场调研、战略制定和推广活动，向顾客传达产品与服务的价值，并扩大销售额。既需要创造力，也需要分析能力。',
    requiredSkills: [
      '市场调研与数据分析技能',
      '对消费者心理的理解',
      '数字营销（SEO、社交媒体广告）',
      '内容制作与文案写作',
      '项目管理能力',
      '对趋势的敏感度'
    ],
    suitableTypes: [
      { type: 'ENFP', rating: 5, reason: '以独创的点子和吸引人的叙事能力' },
      { type: 'ENTP', rating: 5, reason: '以创新的战略制定和对新趋势的预判' },
      { type: 'ESFP', rating: 4, reason: '对当下趋势的敏锐感觉与审美品味' },
      { type: 'INTJ', rating: 4, reason: '制定长期且战略性的市场计划' },
      { type: 'ENTJ', rating: 4, reason: '指挥大型营销活动并最大化 ROI' }
    ],
    typeAnalysis: {
      'ENFP': {
        strengths: ['制作打动顾客情感的营销活动', '头脑风暴中源源不断的点子', '作为团队激励者的角色'],
        weaknesses: ['对详细的数据分析有畏难情绪', '容易厌倦常规工作', '执行阶段的收尾容易不够扎实'],
        advice: '以品牌经理或内容营销人员为目标吧。与数据分析负责人合作，就能把创意转化为成果。'
      },
      'ENTP': {
        strengths: ['制定与竞争对手的差异化战略', '策划病毒式营销', '不拘泥于现有框架的方法'],
        weaknesses: ['长期运营管理的持续性', '对踏实的调研工作感到乏味', '比起与团队达成共识，更优先展开讨论'],
        advice: '增长黑客或战略顾问类的角色比较适合。请有意识地制定具体路线图，把点子落实到执行中。'
      },
      'INTJ': {
        strengths: ['基于数据的精密战略制定', '构建长期品牌价值', '对 ROI（投资回报率）的彻底分析'],
        weaknesses: ['对突发趋势的即时应对', '重视人际关系的销售层面', '轻视情感层面'],
        advice: '数字营销分析、营销自动化设计等涉及战略与系统构建的领域能发挥能力。'
      }
    },
    careerPath: [
      '营销助理',
      '数字营销人员',
      '品牌经理',
      '营销总监',
      'CMO（首席营销官）'
    ],
    famousPeople: [
      { name: '史蒂夫·乔布斯', type: 'ENTJ', achievement: 'Apple 的品牌构建' },
      { name: '菲利普·科特勒', type: 'INTJ', achievement: '营销学者' }
    ],
    relatedCareers: ['sales', 'pr-specialist', 'copywriter']
  },
  'counselor': {
    slug: 'counselor',
    name: '心理咨询师',
    category: '医疗·健康照护',
    description: '心理咨询师是陪伴来访者的烦恼与心理问题、通过对话支持其解决问题的专业人员。需要高度的共情能力、倾听技巧和伦理意识。',
    requiredSkills: [
      '倾听技巧（积极倾听）',
      '共情能力与接纳态度',
      '心理学专业知识',
      '遵守保密义务与伦理意识',
      '观察力与洞察力',
      '自我管理能力（抗压能力）'
    ],
    suitableTypes: [
      { type: 'INFJ', rating: 5, reason: '以深刻的洞察力和共情能力理解来访者的本质' },
      { type: 'ENFJ', rating: 5, reason: '对引导他人成长怀有强烈热情与影响力' },
      { type: 'INFP', rating: 5, reason: '深深尊重个人的情感与价值观，提供疗愈' },
      { type: 'ISFJ', rating: 4, reason: '耐心倾听，提供具体且实用的支持' },
      { type: 'ESFJ', rating: 4, reason: '营造温暖氛围，提供能安心倾诉的场所' }
    ],
    typeAnalysis: {
      'INFJ': {
        strengths: ['读出难以言表的情感的直觉力', '理解复杂的心理结构', '致力于从根本上解决问题'],
        weaknesses: ['过度与来访者的情感共鸣（共情疲劳）', '倾向优先考虑理想而非现实的解决方案', '把自己的照护放在后面'],
        advice: '作为临床心理师或企业心理咨询师，适合需要深度对话的领域。请接受督导，练习保持情感边界。'
      },
      'INFP': {
        strengths: ['无偏见的接纳态度', '尊重个人的独特性', '运用艺术疗法等创造性方法'],
        weaknesses: ['制定结构化的治疗计划', '对传达严酷现实有抵触感', '事务处理和记录编写'],
        advice: '学校心理咨询师、职业咨询师等支持个人潜能绽放的工作比较适合。请珍惜整理自己情绪的时间。'
      },
      'ENFJ': {
        strengths: ['激发来访者转变的动机', '带领团体治疗', '提出清晰的愿景'],
        weaknesses: ['容易急于求成', '把来访者的问题揽在自己身上', '对负面反馈过于敏感'],
        advice: '也可以作为教练、团体工作坊、研讨会讲师活跃。尊重对方的节奏，有意识地保持等待的姿态很重要。'
      }
    },
    careerPath: [
      '咨询师助理',
      '公认证心理师·临床心理师',
      '高级咨询师',
      '开业咨询师',
      '咨询中心主任'
    ],
    famousPeople: [
      { name: '卡尔·罗杰斯', type: 'INFP', achievement: '来访者中心疗法创始人' },
      { name: '卡尔·荣格', type: 'INFJ', achievement: '分析心理学创始人' }
    ],
    relatedCareers: ['social-worker', 'hr-specialist', 'coach']
  },
  'data-scientist': {
    slug: 'data-scientist',
    name: '数据科学家',
    category: 'IT·科技',
    description: '数据科学家是分析、解析大数据，并导出有助于解决商业课题和决策的见解的专家。需要数学、统计学和编程技能。',
    requiredSkills: [
      '统计学与数学的高级知识',
      '机器学习与 AI 知识',
      '编程（Python、R、SQL）',
      '数据可视化技能',
      '理解商业课题的能力',
      '逻辑思维能力'
    ],
    suitableTypes: [
      { type: 'INTP', rating: 5, reason: '构建复杂理论模型并发现本质规律' },
      { type: 'INTJ', rating: 5, reason: '基于数据的战略洞察与预测模型构建' },
      { type: 'ISTP', rating: 4, reason: '高效的数据处理与工具运用能力' },
      { type: 'ISTJ', rating: 4, reason: '准确的数据处理与详细分析' },
      { type: 'ENTJ', rating: 4, reason: '将分析结果直接与商业战略结合的能力' }
    ],
    typeAnalysis: {
      'INTP': {
        strengths: ['开发不拘泥于现有框架的新分析方法', '理解复杂算法', '查明根本原因'],
        weaknesses: ['对分析结果的实际应用兴趣淡薄', '厌恶重复性简单工作', '说明过于抽象'],
        advice: 'AI 研究、算法开发等能深入技术探索的领域比较适合。请确保与业务方交流的时间，并留意实用性。'
      },
      'INTJ': {
        strengths: ['根据分析结果构建未来预测模型', '目标导向的高效分析设计', '把握全局的数据战略'],
        weaknesses: ['对数据例外情况缺乏灵活性', '直觉与数据矛盾时的内心冲突', '忽视他人的情感因素'],
        advice: '在商业智能（BI）或贴近经营战略的岗位上能发挥实力。也请把数据背后的“人”的因素纳入考虑。'
      },
      'ISTJ': {
        strengths: ['数据一致性检查与清洗', '定期报告制作的准确性', '与历史数据的对比分析'],
        weaknesses: ['应对不可预测的数据趋势', '抵触引入新的分析工具', '过于拘泥细节而忽略全局'],
        advice: '数据工程、质量管理、定期报告制作等重视可靠性的工作比较适合。也请积极学习新的分析方法。'
      }
    },
    careerPath: [
      '数据分析师',
      '初级数据科学家',
      '高级数据科学家',
      '首席数据科学家',
      'CDO（首席数据官）'
    ],
    famousPeople: [
      { name: '杰弗里·辛顿', type: 'INTP', achievement: '深度学习之父' },
      { name: '阿达·洛夫莱斯', type: 'ENTP', achievement: '世界第一位程序员' }
    ],
    relatedCareers: ['software-engineer', 'financial-analyst', 'researcher']
  }
};
