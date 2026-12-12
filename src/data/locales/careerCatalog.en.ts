import type { CareerCatalogCategory } from '../careerCatalog';

export const careerCatalogEn: CareerCatalogCategory[] = [
  {
    name: 'Business & Management',
    careers: [
      { name: 'Executive / Entrepreneur', description: 'Leads organizations and formulates strategy', bestTypes: ['ENTJ', 'INTJ', 'ESTJ', 'ENTP'], goodTypes: ['ENFJ', 'ISTJ', 'ESTP'] },
      { name: 'Management Consultant', description: 'Analyzes business challenges and proposes solutions', bestTypes: ['ENTJ', 'INTJ', 'ENTP', 'ESTJ'], goodTypes: ['INTP', 'ENFJ', 'ISTJ'] },
      { name: 'Project Manager', description: 'Manages entire projects and drives goal achievement', bestTypes: ['ENTJ', 'ESTJ', 'INTJ', 'ISTJ'], goodTypes: ['ENFJ', 'ENTP', 'ESTP'] },
      { name: 'Sales', description: 'Builds customer relationships and proposes products and services', bestTypes: ['ENFP', 'ESTP', 'ESFP', 'ENFJ'], goodTypes: ['ENTP', 'ESFJ', 'ENTJ'] },
      { name: 'Marketing', description: 'Analyzes markets and strategically promotes products', bestTypes: ['ENFP', 'ENTP', 'ENTJ', 'ENFJ'], goodTypes: ['INTJ', 'INFJ', 'ESTP'] },
    ],
  },
  {
    name: 'Education & Support',
    careers: [
      { name: 'Teacher / Instructor', description: 'Conveys knowledge and supports student growth', bestTypes: ['ENFJ', 'INFJ', 'ENFP', 'ESFJ'], goodTypes: ['ISFJ', 'INFP', 'ENTJ'] },
      { name: 'Counselor', description: 'Supports people through their concerns toward solutions', bestTypes: ['INFJ', 'INFP', 'ENFJ', 'ISFJ'], goodTypes: ['ENFP', 'ESFJ', 'INTP'] },
      { name: 'Coach / Trainer', description: 'Supports the skill development of individuals and teams', bestTypes: ['ENFJ', 'ENFP', 'ENTJ', 'ESFJ'], goodTypes: ['INFJ', 'ESTJ', 'ESTP'] },
      { name: 'Human Resources (HR)', description: 'Supports organizations through hiring and talent development', bestTypes: ['ENFJ', 'ESFJ', 'INFJ', 'ENFP'], goodTypes: ['ISFJ', 'ENTJ', 'INFP'] },
      { name: 'Social Worker', description: 'Supports people in social welfare settings', bestTypes: ['INFJ', 'ISFJ', 'ENFJ', 'INFP'], goodTypes: ['ESFJ', 'ENFP', 'ISFP'] },
    ],
  },
  {
    name: 'Creative & Arts',
    careers: [
      { name: 'Designer', description: 'Designs visuals and spaces to create value', bestTypes: ['ISFP', 'INFP', 'ENFP', 'INFJ'], goodTypes: ['INTJ', 'INTP', 'ESFP'] },
      { name: 'Artist', description: 'Creates works with a unique sensibility', bestTypes: ['INFP', 'ISFP', 'INFJ', 'ENFP'], goodTypes: ['INTP', 'INTJ', 'ESFP'] },
      { name: 'Writer / Editor', description: 'Conveys information and stories through words', bestTypes: ['INFP', 'INFJ', 'ENFP', 'INTP'], goodTypes: ['INTJ', 'ENTP', 'ISFJ'] },
      { name: 'Creative Director', description: 'Oversees creative projects', bestTypes: ['ENFP', 'ENTP', 'ENTJ', 'INFJ'], goodTypes: ['INTJ', 'ENFJ', 'INFP'] },
      { name: 'YouTuber / Content Creator', description: 'Captivates people with original content', bestTypes: ['ENFP', 'ESFP', 'ENTP', 'ESTP'], goodTypes: ['ENFJ', 'INFP', 'ESFJ'] },
    ],
  },
  {
    name: 'IT & Technology',
    careers: [
      { name: 'Programmer / Engineer', description: 'Writes code and builds systems', bestTypes: ['INTP', 'INTJ', 'ISTP', 'ISTJ'], goodTypes: ['ENTP', 'INFJ', 'ENTJ'] },
      { name: 'Data Scientist', description: 'Analyzes data and derives valuable insights', bestTypes: ['INTJ', 'INTP', 'ISTJ', 'ENTJ'], goodTypes: ['ENTP', 'INFJ', 'ESTJ'] },
      { name: 'Systems Architect', description: 'Designs and optimizes entire systems', bestTypes: ['INTJ', 'INTP', 'ENTJ', 'ISTJ'], goodTypes: ['ENTP', 'ESTJ', 'INFJ'] },
      { name: 'UX Designer', description: 'Researches and designs user experiences', bestTypes: ['INFJ', 'ENFP', 'INFP', 'INTP'], goodTypes: ['INTJ', 'ENFJ', 'ENTP'] },
      { name: 'Security Specialist', description: 'Ensures system security', bestTypes: ['INTJ', 'ISTJ', 'INTP', 'ISTP'], goodTypes: ['ENTJ', 'ESTJ', 'ENTP'] },
    ],
  },
  {
    name: 'Medical & Care',
    careers: [
      { name: 'Nurse', description: 'Cares for patients and manages their health', bestTypes: ['ISFJ', 'ESFJ', 'INFJ', 'ISFP'], goodTypes: ['ENFJ', 'INFP', 'ESFP'] },
      { name: 'Doctor', description: 'Protects people\'s health through diagnosis and treatment', bestTypes: ['INTJ', 'ENTJ', 'ISTJ', 'INFJ'], goodTypes: ['INTP', 'ESTJ', 'ENFJ'] },
      { name: 'Psychologist', description: 'Studies the human mind and deepens understanding', bestTypes: ['INFJ', 'INFP', 'INTP', 'INTJ'], goodTypes: ['ENFJ', 'ENFP', 'ENTP'] },
      { name: 'Physical Therapist', description: 'Supports the recovery of physical function', bestTypes: ['ISFJ', 'ISFP', 'INFP', 'ESFJ'], goodTypes: ['INFJ', 'ISTJ', 'ENFJ'] },
      { name: 'Caregiver', description: 'Supports the daily lives of older adults and people with disabilities', bestTypes: ['ISFJ', 'ESFJ', 'ISFP', 'INFP'], goodTypes: ['ENFJ', 'INFJ', 'ESFP'] },
    ],
  },
  {
    name: 'Administration & Office',
    careers: [
      { name: 'Accounting / Finance', description: 'Financial management and accurate record-keeping', bestTypes: ['ISTJ', 'ISFJ', 'ESTJ', 'INTJ'], goodTypes: ['ESFJ', 'INTP', 'ENTJ'] },
      { name: 'Administrative Staff', description: 'Office work that supports organizational operations', bestTypes: ['ISFJ', 'ISTJ', 'ESFJ', 'ESTJ'], goodTypes: ['INFJ', 'ENFJ', 'INFP'] },
      { name: 'Quality Control', description: 'Ensures the quality of products and services', bestTypes: ['ISTJ', 'ESTJ', 'INTJ', 'ISFJ'], goodTypes: ['INTP', 'ENTJ', 'ISTP'] },
      { name: 'Auditor', description: 'Verifies the propriety of finances and operations', bestTypes: ['ISTJ', 'INTJ', 'ESTJ', 'INTP'], goodTypes: ['ENTJ', 'ISFJ', 'ENTP'] },
      { name: 'Civil Servant', description: 'Contributes to society through public service', bestTypes: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'], goodTypes: ['INFJ', 'ENFJ', 'INTJ'] },
    ],
  },
  {
    name: 'Research & Analysis',
    careers: [
      { name: 'Researcher / Scientist', description: 'Explores new knowledge and makes discoveries', bestTypes: ['INTP', 'INTJ', 'INFJ', 'ISTJ'], goodTypes: ['ENTP', 'INFP', 'ISTP'] },
      { name: 'Analyst', description: 'Analyzes data and markets and provides insights', bestTypes: ['INTJ', 'INTP', 'ISTJ', 'ENTJ'], goodTypes: ['ENTP', 'INFJ', 'ESTJ'] },
      { name: 'Strategy Consultant', description: 'Advanced strategy formulation and problem-solving', bestTypes: ['INTJ', 'ENTJ', 'ENTP', 'INTP'], goodTypes: ['INFJ', 'ESTJ', 'ENFJ'] },
      { name: 'University Professor', description: 'Researches a specialty and develops the next generation', bestTypes: ['INTJ', 'INTP', 'INFJ', 'ENTP'], goodTypes: ['ENTJ', 'INFP', 'ISTJ'] },
      { name: 'Inventor', description: 'Brings innovative ideas to life', bestTypes: ['INTP', 'ENTP', 'INTJ', 'INFP'], goodTypes: ['ENFP', 'ISTP', 'ENTJ'] },
    ],
  },
  {
    name: 'Entertainment & Service',
    careers: [
      { name: 'Event Producer', description: 'Plans and executes entire events', bestTypes: ['ENFP', 'ENFJ', 'ESFP', 'ENTP'], goodTypes: ['ESTP', 'ENTJ', 'ESFJ'] },
      { name: 'Customer Service / Hospitality', description: 'Provides customers with the best experience', bestTypes: ['ESFJ', 'ESFP', 'ENFJ', 'ISFJ'], goodTypes: ['ENFP', 'ESTP', 'ISFP'] },
      { name: 'Hairdresser / Stylist', description: 'A professional who brings out beauty', bestTypes: ['ESFP', 'ISFP', 'ENFP', 'ESFJ'], goodTypes: ['ESTP', 'ISFJ', 'INFP'] },
      { name: 'MC / Host', description: 'Energizes events and manages their flow', bestTypes: ['ENFP', 'ESFP', 'ENFJ', 'ESTP'], goodTypes: ['ENTP', 'ESFJ', 'ENTJ'] },
      { name: 'Athlete / Trainer', description: 'Uses physical abilities to deliver performance', bestTypes: ['ESTP', 'ISTP', 'ESFP', 'ENFP'], goodTypes: ['ESTJ', 'ISTJ', 'ENTP'] },
    ],
  },
];
