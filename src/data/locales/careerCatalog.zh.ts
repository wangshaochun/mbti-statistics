import type { CareerCatalogCategory } from '../careerCatalog';

export const careerCatalogZh: CareerCatalogCategory[] = [
  {
    name: '商业与管理',
    careers: [
      { name: '企业经营者·创业者', description: '领导组织并制定战略', bestTypes: ['ENTJ', 'INTJ', 'ESTJ', 'ENTP'], goodTypes: ['ENFJ', 'ISTJ', 'ESTP'] },
      { name: '管理咨询顾问', description: '分析企业课题并提出解决方案', bestTypes: ['ENTJ', 'INTJ', 'ENTP', 'ESTJ'], goodTypes: ['INTP', 'ENFJ', 'ISTJ'] },
      { name: '项目经理', description: '管理整个项目，引导目标达成', bestTypes: ['ENTJ', 'ESTJ', 'INTJ', 'ISTJ'], goodTypes: ['ENFJ', 'ENTP', 'ESTP'] },
      { name: '销售', description: '与客户建立关系，推荐产品与服务', bestTypes: ['ENFP', 'ESTP', 'ESFP', 'ENFJ'], goodTypes: ['ENTP', 'ESFJ', 'ENTJ'] },
      { name: '市场营销', description: '分析市场，以策略性方式推广产品', bestTypes: ['ENFP', 'ENTP', 'ENTJ', 'ENFJ'], goodTypes: ['INTJ', 'INFJ', 'ESTP'] },
    ],
  },
  {
    name: '教育与支持',
    careers: [
      { name: '教师·讲师', description: '传授知识，支持学生成长', bestTypes: ['ENFJ', 'INFJ', 'ENFP', 'ESFJ'], goodTypes: ['ISFJ', 'INFP', 'ENTJ'] },
      { name: '心理咨询师', description: '陪伴人们的烦恼，支持其解决问题', bestTypes: ['INFJ', 'INFP', 'ENFJ', 'ISFJ'], goodTypes: ['ENFP', 'ESFJ', 'INTP'] },
      { name: '教练·培训师', description: '支持个人与团队的能力开发', bestTypes: ['ENFJ', 'ENFP', 'ENTJ', 'ESFJ'], goodTypes: ['INFJ', 'ESTJ', 'ESTP'] },
      { name: '人力资源（HR）', description: '通过招聘与人才培养支持组织', bestTypes: ['ENFJ', 'ESFJ', 'INFJ', 'ENFP'], goodTypes: ['ISFJ', 'ENTJ', 'INFP'] },
      { name: '社会工作者', description: '在社会福利一线为人们提供支持', bestTypes: ['INFJ', 'ISFJ', 'ENFJ', 'INFP'], goodTypes: ['ESFJ', 'ENFP', 'ISFP'] },
    ],
  },
  {
    name: '创意与艺术',
    careers: [
      { name: '设计师', description: '设计视觉与空间，创造价值', bestTypes: ['ISFP', 'INFP', 'ENFP', 'INFJ'], goodTypes: ['INTJ', 'INTP', 'ESFP'] },
      { name: '艺术家', description: '以独特的感性创作作品', bestTypes: ['INFP', 'ISFP', 'INFJ', 'ENFP'], goodTypes: ['INTP', 'INTJ', 'ESFP'] },
      { name: '作家·编辑', description: '用文字传递信息与故事', bestTypes: ['INFP', 'INFJ', 'ENFP', 'INTP'], goodTypes: ['INTJ', 'ENTP', 'ISFJ'] },
      { name: '创意总监', description: '统筹创意项目', bestTypes: ['ENFP', 'ENTP', 'ENTJ', 'INFJ'], goodTypes: ['INTJ', 'ENFJ', 'INFP'] },
      { name: 'YouTuber·内容创作者', description: '以原创内容吸引人们', bestTypes: ['ENFP', 'ESFP', 'ENTP', 'ESTP'], goodTypes: ['ENFJ', 'INFP', 'ESFJ'] },
    ],
  },
  {
    name: 'IT与技术',
    careers: [
      { name: '程序员·工程师', description: '编写代码，构建系统', bestTypes: ['INTP', 'INTJ', 'ISTP', 'ISTJ'], goodTypes: ['ENTP', 'INFJ', 'ENTJ'] },
      { name: '数据科学家', description: '分析数据，提炼有价值的洞察', bestTypes: ['INTJ', 'INTP', 'ISTJ', 'ENTJ'], goodTypes: ['ENTP', 'INFJ', 'ESTJ'] },
      { name: '系统架构师', description: '设计并优化整个系统', bestTypes: ['INTJ', 'INTP', 'ENTJ', 'ISTJ'], goodTypes: ['ENTP', 'ESTJ', 'INFJ'] },
      { name: 'UX 设计师', description: '研究并设计用户体验', bestTypes: ['INFJ', 'ENFP', 'INFP', 'INTP'], goodTypes: ['INTJ', 'ENFJ', 'ENTP'] },
      { name: '安全专家', description: '保障系统的安全性', bestTypes: ['INTJ', 'ISTJ', 'INTP', 'ISTP'], goodTypes: ['ENTJ', 'ESTJ', 'ENTP'] },
    ],
  },
  {
    name: '医疗与护理',
    careers: [
      { name: '护士', description: '护理患者并管理健康', bestTypes: ['ISFJ', 'ESFJ', 'INFJ', 'ISFP'], goodTypes: ['ENFJ', 'INFP', 'ESFP'] },
      { name: '医生', description: '通过诊断与治疗守护人们的健康', bestTypes: ['INTJ', 'ENTJ', 'ISTJ', 'INFJ'], goodTypes: ['INTP', 'ESTJ', 'ENFJ'] },
      { name: '心理学家', description: '研究人的心理，加深理解', bestTypes: ['INFJ', 'INFP', 'INTP', 'INTJ'], goodTypes: ['ENFJ', 'ENFP', 'ENTP'] },
      { name: '物理治疗师', description: '支持身体机能的恢复', bestTypes: ['ISFJ', 'ISFP', 'INFP', 'ESFJ'], goodTypes: ['INFJ', 'ISTJ', 'ENFJ'] },
      { name: '护理员', description: '支持老年人和残障人士的生活', bestTypes: ['ISFJ', 'ESFJ', 'ISFP', 'INFP'], goodTypes: ['ENFJ', 'INFJ', 'ESFP'] },
    ],
  },
  {
    name: '行政与事务',
    careers: [
      { name: '会计·财务', description: '财务管理与准确记录', bestTypes: ['ISTJ', 'ISFJ', 'ESTJ', 'INTJ'], goodTypes: ['ESFJ', 'INTP', 'ENTJ'] },
      { name: '行政·总务', description: '支撑组织运营的事务工作', bestTypes: ['ISFJ', 'ISTJ', 'ESFJ', 'ESTJ'], goodTypes: ['INFJ', 'ENFJ', 'INFP'] },
      { name: '质量管理', description: '保证产品与服务的质量', bestTypes: ['ISTJ', 'ESTJ', 'INTJ', 'ISFJ'], goodTypes: ['INTP', 'ENTJ', 'ISTP'] },
      { name: '审计', description: '检验财务与业务的合规性', bestTypes: ['ISTJ', 'INTJ', 'ESTJ', 'INTP'], goodTypes: ['ENTJ', 'ISFJ', 'ENTP'] },
      { name: '公务员', description: '通过公共服务贡献社会', bestTypes: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'], goodTypes: ['INFJ', 'ENFJ', 'INTJ'] },
    ],
  },
  {
    name: '研究与分析',
    careers: [
      { name: '研究人员·科学家', description: '探索新知识并做出发现', bestTypes: ['INTP', 'INTJ', 'INFJ', 'ISTJ'], goodTypes: ['ENTP', 'INFP', 'ISTP'] },
      { name: '分析师', description: '分析数据与市场，提供洞察', bestTypes: ['INTJ', 'INTP', 'ISTJ', 'ENTJ'], goodTypes: ['ENTP', 'INFJ', 'ESTJ'] },
      { name: '战略咨询顾问', description: '高水平的战略制定与问题解决', bestTypes: ['INTJ', 'ENTJ', 'ENTP', 'INTP'], goodTypes: ['INFJ', 'ESTJ', 'ENFJ'] },
      { name: '大学教授', description: '研究专业领域，培养下一代', bestTypes: ['INTJ', 'INTP', 'INFJ', 'ENTP'], goodTypes: ['ENTJ', 'INFP', 'ISTJ'] },
      { name: '发明家', description: '把创新的想法变为现实', bestTypes: ['INTP', 'ENTP', 'INTJ', 'INFP'], goodTypes: ['ENFP', 'ISTP', 'ENTJ'] },
    ],
  },
  {
    name: '娱乐与服务',
    careers: [
      { name: '活动策划人', description: '策划并执行整个活动', bestTypes: ['ENFP', 'ENFJ', 'ESFP', 'ENTP'], goodTypes: ['ESTP', 'ENTJ', 'ESFJ'] },
      { name: '接待·酒店服务', description: '为客人提供最佳体验', bestTypes: ['ESFJ', 'ESFP', 'ENFJ', 'ISFJ'], goodTypes: ['ENFP', 'ESTP', 'ISFP'] },
      { name: '美发师·造型师', description: '展现美的专业人士', bestTypes: ['ESFP', 'ISFP', 'ENFP', 'ESFJ'], goodTypes: ['ESTP', 'ISFJ', 'INFP'] },
      { name: '主持人·司仪', description: '活跃气氛并掌控活动进程', bestTypes: ['ENFP', 'ESFP', 'ENFJ', 'ESTP'], goodTypes: ['ENTP', 'ESFJ', 'ENTJ'] },
      { name: '运动员·教练', description: '发挥身体能力，展现出色表现', bestTypes: ['ESTP', 'ISTP', 'ESFP', 'ENFP'], goodTypes: ['ESTJ', 'ISTJ', 'ENTP'] },
    ],
  },
];
