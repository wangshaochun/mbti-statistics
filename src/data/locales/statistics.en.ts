import type { CareerStat, RegionalStats } from '../statistics';

export const regionalStatsEn: RegionalStats = {
  countryStats: [
    { type: 'INFP', percentage: 11.6, color: 'bg-green-400' },
    { type: 'ENFP', percentage: 11.2, color: 'bg-green-500' },
    { type: 'ENFJ', percentage: 10.5, color: 'bg-green-300' },
    { type: 'ENTJ', percentage: 8.0, color: 'bg-purple-200' },
    { type: 'INFJ', percentage: 7.6, color: 'bg-green-200' },
    { type: 'INTJ', percentage: 7.5, color: 'bg-purple-300' },
    { type: 'INTP', percentage: 7.1, color: 'bg-purple-400' },
    { type: 'ISFP', percentage: 6.2, color: 'bg-orange-500' },
    { type: 'ENTP', percentage: 5.1, color: 'bg-purple-500' },
    { type: 'ISFJ', percentage: 4.7, color: 'bg-blue-500' },
    { type: 'ISTJ', percentage: 4.4, color: 'bg-blue-300' },
    { type: 'ESFJ', percentage: 4.1, color: 'bg-blue-400' },
    { type: 'ESFP', percentage: 4.0, color: 'bg-orange-400' },
    { type: 'ISTP', percentage: 3.6, color: 'bg-orange-200' },
    { type: 'ESTJ', percentage: 2.7, color: 'bg-blue-200' },
    { type: 'ESTP', percentage: 1.8, color: 'bg-orange-300' },
  ],
  diffHighlightType: 'ENFJ',
  rareThreshold: 4,
  dimensions: {
    ei: '48.7% : 51.3%',
    sn: '31.5% : 68.5%',
    tf: '40.2% : 59.8%',
    jp: '49.5% : 50.5%',
  },
  categories: {
    diplomat: '40.9%',
    analyst: '27.7%',
    sentinel: '15.9%',
    explorer: '15.6%',
  },
};

export const careerStatsEn: CareerStat[] = [
  {
    career: 'Education & Academia',
    types: ['ENFJ', 'ISFJ', 'ESFJ', 'INFJ'],
    reason:
      'In American K-12 schools and higher education, student engagement, individualized mentorship, and inclusive classroom leadership are heavily emphasized. ENFJ and ESFJ excel at motivating diverse classrooms and building school community, while ISFJ and INFJ are widely represented in elementary education, special education, and academic advising.',
  },
  {
    career: 'Software Engineering & Tech',
    types: ['INTJ', 'INTP', 'ENTJ', 'ISTJ'],
    reason:
      'Across Silicon Valley and the broader US tech ecosystem, architectural vision, rapid problem-solving, and scalable systems thinking drive career success. INTJ and INTP thrive in software architecture, AI/ML research, and full-stack engineering, while ENTJ frequently transitions into engineering leadership, product management, and tech entrepreneurship.',
  },
  {
    career: 'Sales, Marketing & Business Development',
    types: ['ENFP', 'ESTP', 'ENTJ', 'ESFJ'],
    reason:
      'In the US market, consultative B2B/SaaS sales, brand storytelling, and high-stakes negotiation reward both charisma and strategic drive. ENFP and ESFJ excel at client relationship management and creative growth marketing, while ESTP and ENTJ dominate enterprise deal-closing, account executive roles, and revenue leadership.',
  },
  {
    career: 'Healthcare, Nursing & Mental Health',
    types: ['ISFJ', 'ESFJ', 'INFJ', 'ENFJ'],
    reason:
      'In clinical healthcare, nursing, and the rapidly growing US mental health sector, bedside empathy must pair with composure under pressure. ISFJ and ESFJ form the backbone of patient care and clinical coordination, while INFJ and ENFJ are heavily represented among licensed therapists, counselors, and healthcare advocates.',
  },
  {
    career: 'Creative Arts, Media & Design',
    types: ['INFP', 'ENFP', 'ISFP', 'ENTP'],
    reason:
      'From entertainment and publishing to UX/UI design and creator-economy media, American creative industries prize originality and authentic voice. INFP and ISFP gravitate toward writing, visual arts, and design craft, while ENFP and ENTP shine in creative direction, screenwriting, and digital media production.',
  },
  {
    career: 'Executive Leadership, Finance & Consulting',
    types: ['ENTJ', 'ESTJ', 'INTJ', 'ISTJ'],
    reason:
      'In Fortune 500 management, Wall Street finance, and management consulting, decisive execution, data-driven strategy, and operational accountability are paramount. ENTJ and ESTJ are disproportionately represented in C-suite and director roles, while INTJ and ISTJ anchor corporate strategy, investment analysis, and risk compliance.',
  },
  {
    career: 'Scientific Research & Data Analytics',
    types: ['INTP', 'INTJ', 'ISTJ', 'ENTP'],
    reason:
      'In R&D labs, biotech, data science, and policy think tanks, analytical rigor and hypothesis testing are essential. INTP and INTJ lead in theoretical modeling, quantitative research, and machine learning, while ISTJ ensures methodological precision in clinical trials, biostatistics, and data engineering.',
  },
];
