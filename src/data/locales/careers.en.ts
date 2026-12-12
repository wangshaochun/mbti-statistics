import type { CareerDetail } from '../careers';

export const careerDatabaseEn: Record<string, CareerDetail> = {
  'software-engineer': {
    slug: 'software-engineer',
    name: 'Software Engineer',
    category: 'IT & Technology',
    description: 'Software engineers are professionals who design, develop, and maintain software and applications using programming languages. They need logical thinking, problem-solving skills, and a commitment to continuous learning.',
    requiredSkills: [
      'Proficiency in programming languages (Java, Python, JavaScript, etc.)',
      'Logical thinking and problem-solving skills',
      'Understanding of data structures and algorithms',
      'Experience with version control systems (Git)',
      'Collaboration skills within a team',
      'A commitment to continuous learning and adaptability'
    ],
    suitableTypes: [
      { type: 'INTJ', rating: 5, reason: 'Excels at architecture design with systematic thinking and long-term vision' },
      { type: 'INTP', rating: 5, reason: 'Produces innovative solutions through logical analysis and curiosity about new technologies' },
      { type: 'ISTJ', rating: 4, reason: 'Delivers high code quality through attention to detail and reliability' },
      { type: 'ENTJ', rating: 4, reason: 'Drives large-scale projects with leadership and efficiency' },
      { type: 'ENTP', rating: 4, reason: 'Strong at creative problem-solving and exploring new technologies' },
      { type: 'ISTP', rating: 4, reason: 'High practical skills and troubleshooting ability' }
    ],
    typeAnalysis: {
      'INTJ': {
        strengths: [
          'Able to see the whole system and design optimal architecture',
          'Ability to formulate and execute long-term technology strategy',
          'Logically breaks down and solves complex problems'
        ],
        weaknesses: [
          'Gets bored with detailed bug fixes and maintenance work',
          'Tends to lack communication within the team',
          'Perfectionism can cause missed deadlines'
        ],
        advice: 'Aim for roles as an architect, tech lead, or system designer. Make a habit of sharing knowledge within the team through regular code reviews.'
      },
      'INTP': {
        strengths: [
          'Quickly learns new technologies and frameworks',
          'Finds innovative approaches to existing problems',
          'Sharp analytical ability to spot logical errors'
        ],
        weaknesses: [
          'Tends to underestimate practical deadlines',
          'Puts off documentation',
          'Takes on too many projects and does not finish them'
        ],
        advice: 'Fields such as research and development, proof-of-concept experiments with new technologies, and algorithm development suit you. Use task management tools and keep deadlines clear.'
      },
      'ISTJ': {
        strengths: [
          'Writes reliable code with few bugs',
          'Adheres to established best practices',
          'Contributes to system maintenance and stable operation'
        ],
        weaknesses: [
          'Too cautious about migrating to new technologies',
          'Prefers existing methods over creative problem-solving',
          'Feels stressed by sudden specification changes'
        ],
        advice: 'Backend development, security, and quality assurance are good fits. You can adapt more easily by trying new technologies on a small scale before adopting them.'
      }
    },
    careerPath: [
      'Junior Engineer (1-2 years)',
      'Mid-level Engineer (3-5 years)',
      'Senior Engineer (6-10 years)',
      'Tech Lead / Architect (10+ years)',
      'CTO / Engineering Manager'
    ],
    famousPeople: [
      { name: 'Bill Gates', type: 'INTJ', achievement: 'Founder of Microsoft, philanthropist' },
      { name: 'Mark Zuckerberg', type: 'INTJ', achievement: 'Founder of Facebook' },
      { name: 'Larry Page', type: 'INTP', achievement: 'Co-founder of Google' }
    ],
    relatedCareers: ['data-scientist', 'system-architect', 'devops-engineer']
  },

  'teacher': {
    slug: 'teacher',
    name: 'Teacher / Educator',
    category: 'Education',
    description: 'Teachers are professionals who support students\' learning and growth and pass on knowledge and skills. Patience, communication skills, and empathy for others are important.',
    requiredSkills: [
      'Deep knowledge of the subject area',
      'Communication and presentation skills',
      'Patience and flexibility',
      'Empathy for and understanding of students',
      'Lesson planning and teaching material development skills',
      'Classroom management skills'
    ],
    suitableTypes: [
      { type: 'ENFJ', rating: 5, reason: 'Passionate about drawing out students\' potential and supporting their growth' },
      { type: 'INFJ', rating: 5, reason: 'Deeply understands each student and supports long-term growth' },
      { type: 'ESFJ', rating: 5, reason: 'Creates a warm, supportive environment and excels at building relationships with students' },
      { type: 'ENFP', rating: 4, reason: 'Engages students\' interest with creative and enjoyable lessons' },
      { type: 'ISTJ', rating: 4, reason: 'Provides systematic and organized education' },
      { type: 'ISFJ', rating: 4, reason: 'Provides dedicated and attentive support' }
    ],
    typeAnalysis: {
      'ENFJ': {
        strengths: [
          'Sees the potential in each student and encourages growth',
          'Creates a warm and encouraging atmosphere in the classroom',
          'Builds deep trust with students'
        ],
        weaknesses: [
          'Takes students\' problems too personally',
          'Tends to sacrifice their own time',
          'Tends to avoid critical feedback'
        ],
        advice: 'Roles such as grade-level coordinator, career guidance, or education coordinator suit you. Make a conscious effort to practice self-care and set boundaries.'
      },
      'INFJ': {
        strengths: [
          'Understands students\' deeper needs',
          'Has a long-term educational vision',
          'Shines in one-on-one instruction'
        ],
        weaknesses: [
          'Feels stressed managing large classes',
          'Gets worn down by the gap between ideals and reality',
          'Feels burdened by administrative work'
        ],
        advice: 'Small-group education, counseling, and special needs education are good fits. Do not demand perfection; it is important to acknowledge small progress.'
      },
      'ESFJ': {
        strengths: [
          'Sensitive to students\' needs and quick to respond',
          'Builds good relationships with parents',
          'Maintains classroom harmony'
        ],
        weaknesses: [
          'Tends to avoid criticism and conflict',
          'Resists change and new teaching methods',
          'Cares excessively about how others evaluate them'
        ],
        advice: 'Elementary school teacher, homeroom teacher, or student guidance roles suit you. Develop the flexibility to accept constructive feedback.'
      }
    },
    careerPath: [
      'Student Teacher',
      'New Teacher (1-3 years)',
      'Experienced Teacher (4-10 years)',
      'Lead Teacher / Grade-Level Coordinator (10-15 years)',
      'Vice Principal / Principal / Educational Administration'
    ],
    famousPeople: [
      { name: 'Malala Yousafzai', type: 'INFJ', achievement: 'Education activist, Nobel Peace Prize laureate' },
      { name: 'Oprah Winfrey', type: 'ENFJ', achievement: 'Media icon, education philanthropist' }
    ],
    relatedCareers: ['counselor', 'educational-consultant', 'corporate-trainer']
  },

  'designer': {
    slug: 'designer',
    name: 'Designer',
    category: 'Creative',
    description: 'Designers are professionals who create work that balances beauty and functionality through visual communication. Creativity, aesthetic sense, and a user perspective are required.',
    requiredSkills: [
      'Proficiency with design tools (Adobe CC, Figma, etc.)',
      'Knowledge of color theory and typography',
      'Understanding of user experience (UX)',
      'Communication skills with clients',
      'Sensitivity to trends',
      'Flexibility to accept feedback'
    ],
    suitableTypes: [
      { type: 'INFP', rating: 5, reason: 'Creates designs that touch the heart with a unique aesthetic vision and deep sensibility' },
      { type: 'ISFP', rating: 5, reason: 'Produces refined work with practical aesthetic sense and attention to detail' },
      { type: 'ENFP', rating: 4, reason: 'Proposes innovative designs with creative ideas and a user perspective' },
      { type: 'INTJ', rating: 4, reason: 'Excels at UX design with a systematic approach and strategic thinking' },
      { type: 'INFJ', rating: 4, reason: 'Understands users\' deep needs and creates meaningful designs' },
      { type: 'ISTP', rating: 3, reason: 'Strong at practical and functional design' }
    ],
    typeAnalysis: {
      'INFP': {
        strengths: [
          'Original and individualistic visual expression',
          'Emotional, story-driven design',
          'Ability to visualize brand values'
        ],
        weaknesses: [
          'Balancing clients\' practical demands with ideals',
          'Struggles under deadline pressure',
          'Takes critical feedback personally'
        ],
        advice: 'Branding, illustration, and visual storytelling are good fits. Build up your portfolio and establish your own style.'
      },
      'ISFP': {
        strengths: [
          'Refined aesthetic sense and color sensibility',
          'Careful, detail-oriented finish',
          'Balance between practicality and beauty'
        ],
        weaknesses: [
          'Weak at self-promotion',
          'Difficulty with large-scale project management',
          'Weak at theoretical explanation'
        ],
        advice: 'Product design, UI/UX, and packaging design are good fits. Let your work speak for you and collaborate with trusted partners.'
      },
      'ENFP': {
        strengths: [
          'Novel ideas and unique perspectives',
          'Builds good relationships with clients',
          'Deeply understands user needs'
        ],
        weaknesses: [
          'Scattered focus across multiple projects',
          'Loose ends in details',
          'Gets bored with routine work easily'
        ],
        advice: 'UX design, creative direction, and concept development are good fits. Visualize progress with project management tools.'
      }
    },
    careerPath: [
      'Junior Designer (1-2 years)',
      'Designer (3-5 years)',
      'Senior Designer (6-10 years)',
      'Art Director / Design Lead (10+ years)',
      'Creative Director / Freelancer'
    ],
    famousPeople: [
      { name: 'Steve Jobs', type: 'ENTJ', achievement: 'Established the design philosophy of Apple products' },
      { name: 'Paul Rand', type: 'INTJ', achievement: 'Legendary graphic designer' }
    ],
    relatedCareers: ['ux-designer', 'art-director', 'illustrator']
  },

  'nurse': {
    slug: 'nurse',
    name: 'Nurse',
    category: 'Medical & Healthcare',
    description: 'Nurses are medical professionals responsible for patient care and health management. Empathy, patience, practical skills, and quick judgment are required.',
    requiredSkills: [
      'Medical knowledge and clinical skills',
      'Empathy and listening skills for patients',
      'Stress tolerance and calm judgment',
      'Collaboration in team-based medical care',
      'Accuracy and attention to detail',
      'Physical stamina and mental strength'
    ],
    suitableTypes: [
      { type: 'ISFJ', rating: 5, reason: 'Provides dedicated, attentive care and supports patients\' peace of mind' },
      { type: 'ESFJ', rating: 5, reason: 'Supports patients and families with a warm, supportive attitude' },
      { type: 'INFJ', rating: 4, reason: 'Understands patients\' deep needs and provides holistic care' },
      { type: 'ISTJ', rating: 4, reason: 'Accurate and reliable medical procedures and record-keeping' },
      { type: 'ENFJ', rating: 4, reason: 'Encourages patients\' recovery and holds the team together' },
      { type: 'ISFP', rating: 3, reason: 'Supports patients with gentle, compassionate care' }
    ],
    typeAnalysis: {
      'ISFJ': {
        strengths: [
          'Attentively senses and responds to patients\' needs',
          'Provides dedicated care with a strong sense of responsibility',
          'Reliably follows established protocols'
        ],
        weaknesses: [
          'Puts their own needs last and is prone to burnout',
          'Avoids conflict and criticism too much',
          'Takes time to adapt to change'
        ],
        advice: 'Ward nursing, chronic care, and home-visit nursing are good fits. Prioritize self-care and take regular breaks.'
      },
      'ESFJ': {
        strengths: [
          'Builds trust with patients and families',
          'Maintains harmony within the team',
          'Creates a warm and encouraging atmosphere'
        ],
        weaknesses: [
          'Gets too emotionally involved',
          'Cares too much about others\' evaluations',
          'Avoids tough decisions and conflict'
        ],
        advice: 'Outpatient nursing, patient education, and community health are good fits. Be mindful of professional boundaries.'
      },
      'INFJ': {
        strengths: [
          'Deeply understands patients\' psychological and emotional needs',
          'Holistic care perspective',
          'Supports long-term health improvement'
        ],
        weaknesses: [
          'Struggles with the gap between ideals and the medical workplace',
          'Prone to exhaustion from emotional labor',
          'Feels burdened by administrative work'
        ],
        advice: 'Psychiatric nursing, palliative care, and patient advocacy are good fits. Aim for realistic goal-setting while holding onto your ideals.'
      }
    },
    careerPath: [
      'New Nurse (1-3 years)',
      'Staff Nurse (4-7 years)',
      'Nurse Specialist / Certified Nurse (8-12 years)',
      'Head Nurse / Management (12+ years)',
      'Director of Nursing / Nursing Educator'
    ],
    relatedCareers: ['physical-therapist', 'medical-social-worker', 'healthcare-administrator']
  },

  'entrepreneur': {
    slug: 'entrepreneur',
    name: 'Entrepreneur',
    category: 'Business',
    description: 'Entrepreneurs are professionals who launch new businesses and grow them while taking risks. Vision, execution ability, perseverance, and adaptability are required.',
    requiredSkills: [
      'Business strategy and planning',
      'Leadership and team building',
      'Risk management and decision-making',
      'Sales and marketing skills',
      'Basic financial management knowledge',
      'Perseverance and the ability to learn from failure'
    ],
    suitableTypes: [
      { type: 'ENTJ', rating: 5, reason: 'Grows organizations with strategic vision and strong execution' },
      { type: 'ENTP', rating: 5, reason: 'Opens new markets with innovative ideas and flexibility' },
      { type: 'ESTJ', rating: 4, reason: 'Achieves stable growth through efficient operations and reliable execution' },
      { type: 'INTJ', rating: 4, reason: 'Creates unique value with long-term vision and a systematic approach' },
      { type: 'ESTP', rating: 4, reason: 'Seizes opportunities with quick decisions and a practical approach' },
      { type: 'ENFP', rating: 4, reason: 'Engages people with passion and networking' }
    ],
    typeAnalysis: {
      'ENTJ': {
        strengths: [
          'Clear vision and strategic execution',
          'Builds and scales organizations efficiently',
          'Makes difficult decisions quickly'
        ],
        weaknesses: [
          'Tends to overlook team members\' feelings',
          'Pursues perfection too much and lacks flexibility',
          'Neglects hands-on details'
        ],
        advice: 'Scale-focused startups are a good fit. Raise your emotional intelligence (EQ) and listen to your team.'
      },
      'ENTP': {
        strengths: [
          'Creates innovative business models',
          'Adapts quickly to market changes',
          'Networking and negotiation skills'
        ],
        weaknesses: [
          'Too many ideas and scattered focus',
          'Neglects routine operations',
          'Struggles to execute long-term plans'
        ],
        advice: 'Disruptive-innovation businesses suit you. Partner with someone who handles execution and focus on strategy.'
      },
      'INTJ': {
        strengths: [
          'Finds unique market niches',
          'Builds long-term competitive advantage',
          'Promotes systematization and automation'
        ],
        weaknesses: [
          'Weak at networking and sales',
          'Perfectionism delays market entry',
          'Insufficient communication within the team'
        ],
        advice: 'Technology, consulting, and professional services are good fits. Hire sales and marketing experts early.'
      }
    },
    careerPath: [
      'Idea validation / prototype development',
      'Seed / acquiring initial customers',
      'Series A / team expansion',
      'Scaling / market expansion',
      'Exit / next venture'
    ],
    famousPeople: [
      { name: 'Elon Musk', type: 'INTJ', achievement: 'Founder of Tesla and SpaceX' },
      { name: 'Richard Branson', type: 'ENTP', achievement: 'Founder of Virgin Group' },
      { name: 'Steve Jobs', type: 'ENTJ', achievement: 'Co-founder of Apple' }
    ],
    relatedCareers: ['business-consultant', 'product-manager', 'venture-capitalist']
  },
  'marketer': {
    slug: 'marketer',
    name: 'Marketer',
    category: 'Sales & Marketing',
    description: 'Marketers communicate the value of products and services to customers and drive revenue growth through market research, strategy development, and promotional activities. Both creativity and analytical skills are required.',
    requiredSkills: [
      'Market research and data analysis skills',
      'Understanding of consumer psychology',
      'Digital marketing (SEO, social media advertising)',
      'Content creation and copywriting',
      'Project management skills',
      'Sensitivity to trends'
    ],
    suitableTypes: [
      { type: 'ENFP', rating: 5, reason: 'Original ideas and storytelling ability that attracts people' },
      { type: 'ENTP', rating: 5, reason: 'Innovative strategy development and anticipation of new trends' },
      { type: 'ESFP', rating: 4, reason: 'Sharp sense of current trends and aesthetic sensibility' },
      { type: 'INTJ', rating: 4, reason: 'Formulates long-term, strategic market plans' },
      { type: 'ENTJ', rating: 4, reason: 'Leads large-scale campaigns and maximizes ROI' }
    ],
    typeAnalysis: {
      'ENFP': {
        strengths: ['Creates campaigns that resonate with customers\' emotions', 'Abundant ideas in brainstorming', 'Serves as a team motivator'],
        weaknesses: ['Discomfort with detailed numerical analysis', 'Boredom with routine work', 'Tends to leave loose ends in the execution phase'],
        advice: 'Aim to become a brand manager or content marketer. By collaborating with data analysts, you can turn creativity into results.'
      },
      'ENTP': {
        strengths: ['Develops differentiation strategies against competitors', 'Sets up viral marketing', 'Approaches that break free from existing frameworks'],
        weaknesses: ['Sustaining long-term operational management', 'Boredom with painstaking research work', 'Prioritizes debate over building consensus with the team'],
        advice: 'Roles like growth hacker or strategy consultant suit you. Be conscious of creating concrete roadmaps to turn ideas into action.'
      },
      'INTJ': {
        strengths: ['Precise, data-driven strategy development', 'Building long-term brand value', 'Thorough ROI analysis'],
        weaknesses: ['Responding immediately to sudden trends', 'The relationship-focused, sales-oriented side', 'Neglecting emotional aspects'],
        advice: 'You can excel in areas involving strategy and system building, such as digital marketing analytics or marketing automation design.'
      }
    },
    careerPath: [
      'Marketing Assistant',
      'Digital Marketer',
      'Brand Manager',
      'Marketing Director',
      'CMO (Chief Marketing Officer)'
    ],
    famousPeople: [
      { name: 'Steve Jobs', type: 'ENTJ', achievement: 'Building the Apple brand' },
      { name: 'Philip Kotler', type: 'INTJ', achievement: 'Marketing scholar' }
    ],
    relatedCareers: ['sales', 'pr-specialist', 'copywriter']
  },
  'counselor': {
    slug: 'counselor',
    name: 'Psychological Counselor',
    category: 'Medical & Healthcare',
    description: 'Psychological counselors are professionals who support clients with their concerns and psychological issues, helping them resolve them through dialogue. High empathy, listening skills, and a strong ethical sense are required.',
    requiredSkills: [
      'Listening skills (active listening)',
      'Empathy and a receptive attitude',
      'Professional knowledge of psychology',
      'Confidentiality and ethical standards',
      'Observation and insight',
      'Self-management skills (stress tolerance)'
    ],
    suitableTypes: [
      { type: 'INFJ', rating: 5, reason: 'Understands clients\' essence with deep insight and empathy' },
      { type: 'ENFJ', rating: 5, reason: 'Strong passion and influence for guiding people and helping them grow' },
      { type: 'INFP', rating: 5, reason: 'Deeply respects individuals\' feelings and values and offers healing' },
      { type: 'ISFJ', rating: 4, reason: 'Listens patiently and provides concrete, practical support' },
      { type: 'ESFJ', rating: 4, reason: 'Creates a warm atmosphere and provides a safe place to talk' }
    ],
    typeAnalysis: {
      'INFJ': {
        strengths: ['Intuition to read unspoken emotions', 'Understanding of complex psychological structures', 'Orientation toward solving root causes'],
        weaknesses: ['Over-identifies with clients\' emotions (compassion fatigue)', 'Tends to prioritize ideals over practical solutions', 'Puts their own self-care last'],
        advice: 'Fields requiring deep dialogue, such as clinical psychologist or industrial counselor, are good fits. Receive supervision and practice maintaining emotional boundaries.'
      },
      'INFP': {
        strengths: ['Unbiased, receptive attitude', 'Respect for individual uniqueness', 'Use of creative approaches such as art therapy'],
        weaknesses: ['Creating structured treatment plans', 'Resistance to conveying harsh realities', 'Administrative tasks and record-keeping'],
        advice: 'You are suited to helping individuals\' potential blossom, such as a school counselor or career counselor. Value time to settle your own emotions.'
      },
      'ENFJ': {
        strengths: ['Motivation that promotes client transformation', 'Facilitating group therapy', 'Presenting a clear vision'],
        weaknesses: ['Tends to rush results', 'Takes on clients\' problems', 'Oversensitivity to negative feedback'],
        advice: 'You can also thrive as a coach, group workshop facilitator, or seminar instructor. It is important to respect the other person\'s pace and be patient.'
      }
    },
    careerPath: [
      'Counselor Assistant',
      'Licensed Psychologist / Clinical Psychologist',
      'Senior Counselor',
      'Private Practice Counselor',
      'Counseling Center Director'
    ],
    famousPeople: [
      { name: 'Carl Rogers', type: 'INFP', achievement: 'Founder of client-centered therapy' },
      { name: 'Carl Jung', type: 'INFJ', achievement: 'Founder of analytical psychology' }
    ],
    relatedCareers: ['social-worker', 'hr-specialist', 'coach']
  },
  'data-scientist': {
    slug: 'data-scientist',
    name: 'Data Scientist',
    category: 'IT & Technology',
    description: 'Data scientists are experts who analyze and interpret big data and derive insights that help solve business challenges and make decisions. Skills in mathematics, statistics, and programming are required.',
    requiredSkills: [
      'Advanced knowledge of statistics and mathematics',
      'Knowledge of machine learning and AI',
      'Programming (Python, R, SQL)',
      'Data visualization skills',
      'Understanding of business challenges',
      'Logical thinking'
    ],
    suitableTypes: [
      { type: 'INTP', rating: 5, reason: 'Builds complex theoretical models and discovers essential patterns' },
      { type: 'INTJ', rating: 5, reason: 'Data-driven strategic insight and predictive model building' },
      { type: 'ISTP', rating: 4, reason: 'Efficient data processing and tool utilization skills' },
      { type: 'ISTJ', rating: 4, reason: 'Accurate data processing and detailed analysis' },
      { type: 'ENTJ', rating: 4, reason: 'Ability to connect analysis results directly to business strategy' }
    ],
    typeAnalysis: {
      'INTP': {
        strengths: ['Develops new analytical methods unbound by existing frameworks', 'Understanding complex algorithms', 'Investigating root causes'],
        weaknesses: ['Little interest in practical application of analysis results', 'Dislike of repetitive simple tasks', 'Explanations are too abstract'],
        advice: 'Fields that allow deep technical exploration, such as AI research or algorithm development, are good fits. Set aside time to talk with business-side people and keep practicality in mind.'
      },
      'INTJ': {
        strengths: ['Builds predictive models of the future from analysis results', 'Purpose-driven, efficient analysis design', 'Data strategy with a holistic view'],
        weaknesses: ['Lack of flexibility in handling data exceptions', 'Conflict when intuition and data contradict', 'Ignoring others\' emotional factors'],
        advice: 'You excel in positions close to business intelligence (BI) or management strategy. Also consider the "human" element behind the data.'
      },
      'ISTJ': {
        strengths: ['Data consistency checks and cleaning', 'Accuracy in routine reporting', 'Comparative analysis with past data'],
        weaknesses: ['Dealing with unpredictable data trends', 'Resistance to introducing new analysis tools', 'Too much focus on details over the big picture'],
        advice: 'You are suited to work where reliability is required, such as data engineering, quality control, or regular reporting. Actively learn new analytical methods as well.'
      }
    },
    careerPath: [
      'Data Analyst',
      'Junior Data Scientist',
      'Senior Data Scientist',
      'Lead Data Scientist',
      'CDO (Chief Data Officer)'
    ],
    famousPeople: [
      { name: 'Geoffrey Hinton', type: 'INTP', achievement: 'Father of deep learning' },
      { name: 'Ada Lovelace', type: 'ENTP', achievement: 'The world\'s first programmer' }
    ],
    relatedCareers: ['software-engineer', 'financial-analyst', 'researcher']
  }
};
