import type { TypeComparison } from '../comparisons';

export const comparisonDatabaseEn: Record<string, TypeComparison> = {
  'infp-infj': {
    type1: 'INFP',
    type2: 'INFJ',
    slug: 'infp-infj',
    summary: 'INFPs and INFJs look similar at first glance, as both are introverted, intuitive, and prioritize feeling-based judgment. However, differences in cognitive functions make their approaches to processing information and making decisions very different.',
    keyDifferences: [
      {
        aspect: 'Dominant function',
        type1Trait: 'Fi (Introverted Feeling) - judges based on inner values',
        type2Trait: 'Ni (Introverted Intuition) - prioritizes deep insight and vision'
      },
      {
        aspect: 'Decision-making',
        type1Trait: 'Prioritizes personal values and authenticity above all',
        type2Trait: 'Values the overall vision and harmony'
      },
      {
        aspect: 'Planning',
        type1Trait: 'Flexible and fluid (P type), explores possibilities until the deadline',
        type2Trait: 'Planned and structured (J type), decides in advance to gain security'
      },
      {
        aspect: 'Expression',
        type1Trait: 'Deep inner feelings but restrained expression, expressed through art',
        type2Trait: 'Expresses consideration for others and actively creates harmony'
      },
      {
        aspect: 'Pursuit of ideals',
        type1Trait: 'Ideals through personal authenticity and self-expression',
        type2Trait: 'Ideals through social impact and people\'s growth'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Fi (Introverted Feeling)', 'Ne (Extraverted Intuition)', 'Si (Introverted Sensing)', 'Te (Extraverted Thinking)'],
      type2Stack: ['Ni (Introverted Intuition)', 'Fe (Extraverted Feeling)', 'Ti (Introverted Thinking)', 'Se (Extraverted Sensing)'],
      analysis: 'INFPs use Fi-Ne to explore diverse possibilities based on personal values. INFJs use Ni-Fe to paint a unified vision and realize it in harmony with others. Because of this difference, INFPs prioritize "personal authenticity," while INFJs prioritize "group harmony and growth."'
    },
    careerDifferences: {
      type1Careers: ['Author', 'Counselor', 'Artist', 'Writer', 'Social Worker'],
      type2Careers: ['Psychological Counselor', 'Teacher', 'Coach', 'Organizational Development Consultant', 'HR Manager'],
      overlap: ['Counseling', 'Education', 'Writing', 'Creative fields'],
      explanation: 'INFPs prefer creative work where they can leverage personal self-expression and authenticity. INFJs seek roles that support people\'s growth and have a long-term impact on organizations and communities.'
    },
    relationshipStyle: {
      type1Style: 'Seeks deep emotional connection but also values independence and personal space. Places importance on a partner\'s authenticity and shared values.',
      type2Style: 'Seeks deep spiritual connection and mutual understanding. Wants to support a partner\'s growth and share a long-term vision.',
      comparison: 'Both types seek deep relationships, but INFPs value "can I be myself?" while INFJs value "can we grow together?"'
    },
    commonMisconceptions: [
      'Both are idealists, but INFPs pursue ideals based on personal values, while INFJs pursue ideals that include social impact',
      'INFPs seem emotional but are inward; INFJs seem calm but are sensitive to others\' emotions',
      'Both are introverted, but INFJs adapt more easily in social situations thanks to Fe (Extraverted Feeling)',
      'INFPs seem indecisive but are exploring possibilities; INFJs decide quickly but may later have doubts'
    ],
    howToDistinguish: [
      {
        question: 'How do you feel about deadlines and plans?',
        type1Answer: 'INFP: Deadlines are pressure, but I want to explore possibilities until the last minute. I prefer plans that can be changed flexibly.',
        type2Answer: 'INFJ: I feel at ease when I make a plan in advance and finish before the deadline. Unplanned changes are stressful.'
      },
      {
        question: 'What are your criteria for values and decisions?',
        type1Answer: 'INFP: My inner values and authenticity. "Is this right for me? Can I be my true self?"',
        type2Answer: 'INFJ: The overall vision and harmony. "Will this have a positive impact on people in the long term?"'
      },
      {
        question: 'How do you relate to others?',
        type1Answer: 'INFP: I prefer deep one-on-one relationships. In groups I tend to become an observer. I keep my feelings inside.',
        type2Answer: 'INFJ: I sense and consider others\' feelings. I try to create group harmony. I want to support others\' growth.'
      },
      {
        question: 'What is your information-processing style?',
        type1Answer: 'INFP: I consider multiple possibilities at once (Ne). I expand my imagination with "what if...?"',
        type2Answer: 'INFJ: I converge on one deep vision (Ni). I intuitively understand "this is how it will turn out."'
      }
    ]
  },

  'intj-entj': {
    type1: 'INTJ',
    type2: 'ENTJ',
    slug: 'intj-entj',
    summary: 'INTJs and ENTJs are both intuitive thinkers who are strategic and logical, but differences in the direction of energy (introversion/extraversion) lead to different leadership styles and approaches to execution.',
    keyDifferences: [
      {
        aspect: 'Energy source',
        type1Trait: 'Introvert (I) - recharges through time alone thinking, prefers independent work',
        type2Trait: 'Extravert (E) - recharges through interaction with people, gains energy from leading teams'
      },
      {
        aspect: 'Leadership',
        type1Trait: 'Behind-the-scenes strategist, exerts influence as an expert',
        type2Trait: 'Front-facing leader, commands the entire organization'
      },
      {
        aspect: 'Decision-making',
        type1Trait: 'Analyzes thoroughly before deciding (Ni first)',
        type2Trait: 'Decides quickly and moves to action (Te first)'
      },
      {
        aspect: 'Communication',
        type1Trait: 'Minimal and necessary, prefers deep discussion',
        type2Trait: 'Proactive, builds broad networks'
      },
      {
        aspect: 'Focus',
        type1Trait: 'Vision and long-term strategy (Ni-Te)',
        type2Trait: 'Execution and results (Te-Ni)'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Ni (Introverted Intuition)', 'Te (Extraverted Thinking)', 'Fi (Introverted Feeling)', 'Se (Extraverted Sensing)'],
      type2Stack: ['Te (Extraverted Thinking)', 'Ni (Introverted Intuition)', 'Se (Extraverted Sensing)', 'Fi (Introverted Feeling)'],
      analysis: 'INTJs use Ni-Te to form strategies from deep insight and execute them logically. ENTJs prioritize efficient execution with Te-Ni and have a vision that supports it. This difference in function order creates the difference in approach.'
    },
    careerDifferences: {
      type1Careers: ['Strategy Consultant', 'Systems Architect', 'Researcher', 'Investment Analyst', 'Specialist'],
      type2Careers: ['CEO', 'Executive', 'Project Manager', 'Entrepreneur', 'Politician'],
      overlap: ['Management Consulting', 'Strategy Development', 'IT Management', 'Business Development'],
      explanation: 'INTJs prefer roles that leverage specialized knowledge and a unique vision. ENTJs seek roles that lead organizations and drive large-scale execution.'
    },
    relationshipStyle: {
      type1Style: 'Prefers a small number of deep relationships. Respects a partner\'s independence and seeks intellectual stimulation.',
      type2Style: 'Sociable with a broad network. Wants to achieve goals together with a partner.',
      comparison: 'Both types value efficiency and logic, but INTJs bring quiet depth to a relationship, while ENTJs bring active leadership.'
    },
    commonMisconceptions: [
      'Both are strategic, but INTJs start from vision and ENTJs from execution',
      'INTJs are introverted but express their opinions clearly. ENTJs are extraverted and actively exert influence',
      'Both show little emotion, but INTJs have deep values through Fi (Introverted Feeling), while ENTJs prioritize efficiency',
      'INTJs are perfectionists; ENTJs are results-oriented'
    ],
    howToDistinguish: [
      {
        question: 'How do you feel about leadership roles?',
        type1Answer: 'INTJ: I will take it on if necessary, but I want to contribute behind the scenes as an expert. I do not like standing in front of a crowd.',
        type2Answer: 'ENTJ: I naturally step forward and take leadership. I find leading an organization rewarding.'
      },
      {
        question: 'What is your decision-making process?',
        type1Answer: 'INTJ: I analyze thoroughly, understand the big picture, and then decide. I am bad at being rushed.',
        type2Answer: 'ENTJ: I decide quickly and move to action immediately. Action comes before analysis.'
      },
      {
        question: 'How do you recharge your energy?',
        type1Answer: 'INTJ: I immerse myself in reading or thinking during time alone. Social activities are tiring.',
        type2Answer: 'ENTJ: I gain energy by meeting people, debating, and driving projects forward.'
      },
      {
        question: 'What is your role on a team?',
        type1Answer: 'INTJ: I contribute as a strategy and problem-solving expert. I want to work independently.',
        type2Answer: 'ENTJ: I lead the whole team as team leader and motivate the members.'
      }
    ]
  },

  'enfp-enfj': {
    type1: 'ENFP',
    type2: 'ENFJ',
    slug: 'enfp-enfj',
    summary: 'ENFPs and ENFJs are both extraverted and intuitive and value engagement with people, but differences in decision criteria (feeling vs. perceiving) lead to different approaches and priorities.',
    keyDifferences: [
      {
        aspect: 'Dominant function',
        type1Trait: 'Ne (Extraverted Intuition) - prioritizes exploring possibilities',
        type2Trait: 'Fe (Extraverted Feeling) - prioritizes harmony and people\'s needs'
      },
      {
        aspect: 'Planning',
        type1Trait: 'Flexible and spontaneous (P type), enjoys change',
        type2Trait: 'Planned and organized (J type), prefers structure'
      },
      {
        aspect: 'Focus',
        type1Trait: 'Ideas and possibilities, "I can do this too!"',
        type2Trait: 'People\'s growth and harmony, "Everyone happy"'
      },
      {
        aspect: 'Decision-making',
        type1Trait: 'Based on personal values (Fi)',
        type2Trait: 'Considers group harmony (Fe)'
      },
      {
        aspect: 'Execution',
        type1Trait: 'Impulsive, interested in multiple projects',
        type2Trait: 'Planned, values consistent execution'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Ne (Extraverted Intuition)', 'Fi (Introverted Feeling)', 'Te (Extraverted Thinking)', 'Si (Introverted Sensing)'],
      type2Stack: ['Fe (Extraverted Feeling)', 'Ni (Introverted Intuition)', 'Se (Extraverted Sensing)', 'Ti (Introverted Thinking)'],
      analysis: 'ENFPs use Ne-Fi to explore new possibilities and judge by personal values. ENFJs use Fe-Ni to prioritize harmony among people and guide with a long-term vision. Because of this difference, ENFPs become "explorers" and ENFJs become "guides."'
    },
    careerDifferences: {
      type1Careers: ['Marketer', 'Creator', 'Innovator', 'Journalist', 'Consultant'],
      type2Careers: ['Teacher', 'Coach', 'HR Specialist', 'NPO Leader', 'Counselor'],
      overlap: ['Communication roles', 'Creative fields', 'Coaching', 'Team building'],
      explanation: 'ENFPs prefer roles that leverage creativity and new ideas. ENFJs seek roles that support people\'s growth and create organizational harmony.'
    },
    relationshipStyle: {
      type1Style: 'Passionate and spontaneous. Wants to enjoy new experiences with a partner. Also values independence.',
      type2Style: 'Dedicated and supportive. Wants to support a partner\'s growth and build a harmonious relationship.',
      comparison: 'Both types are warm and emotional, but ENFPs seek free exploration in a relationship, while ENFJs seek stable growth.'
    },
    commonMisconceptions: [
      'Both are sociable, but ENFPs engage with people out of curiosity, and ENFJs out of consideration for people',
      'ENFPs seem free-spirited but have deep values. ENFJs are planned and highly responsible',
      'Both are idealists, but ENFPs pursue possibilities and ENFJs pursue people\'s growth',
      'ENFPs have many hobbies and scattered focus. ENFJs move toward consistent goals'
    ],
    howToDistinguish: [
      {
        question: 'How do you feel about plans and deadlines?',
        type1Answer: 'ENFP: Flexible is better. Plans can change, and I want to respond to new ideas.',
        type2Answer: 'ENFJ: Planning in advance gives me peace of mind. I want to meet deadlines and fulfill my responsibilities.'
      },
      {
        question: 'What are your decision-making criteria?',
        type1Answer: 'ENFP: My own values and intuition. "Does this have meaning for me?"',
        type2Answer: 'ENFJ: Group harmony and impact on people. "Is this good for everyone?"'
      },
      {
        question: 'What is your role in a group?',
        type1Answer: 'ENFP: I offer ideas and liven up the atmosphere. I provide new perspectives.',
        type2Answer: 'ENFJ: I bring the group together and create an environment where everyone can participate. I take leadership.'
      },
      {
        question: 'How do you focus your attention?',
        type1Answer: 'ENFP: I pursue multiple projects and interests at once. I want to expand possibilities.',
        type2Answer: 'ENFJ: I move in a planned way toward consistent goals. I want to support people\'s growth.'
      }
    ]
  },

  'istj-isfj': {
    type1: 'ISTJ',
    type2: 'ISFJ',
    slug: 'istj-isfj',
    summary: 'ISTJs and ISFJs are both introverted and sensing with a strong sense of responsibility, but differences in judgment criteria (thinking vs. feeling) lead to different decision-making approaches and priorities.',
    keyDifferences: [
      {
        aspect: 'Judgment criteria',
        type1Trait: 'Te (Extraverted Thinking) - prioritizes logic and efficiency',
        type2Trait: 'Fe (Extraverted Feeling) - prioritizes harmony and people\'s feelings'
      },
      {
        aspect: 'Decision-making',
        type1Trait: 'Based on objective facts and rules',
        type2Trait: 'Values impact on people and emotional consideration'
      },
      {
        aspect: 'Communication',
        type1Trait: 'Direct and fact-focused, communicates what is necessary',
        type2Trait: 'Warm and considerate, takes others\' feelings into account'
      },
      {
        aspect: 'Handling conflict',
        type1Trait: 'Discusses logically and seeks resolution',
        type2Trait: 'Avoids conflict and tries to maintain harmony'
      },
      {
        aspect: 'Work focus',
        type1Trait: 'Task completion and efficiency',
        type2Trait: 'Supporting people and cooperation'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Si (Introverted Sensing)', 'Te (Extraverted Thinking)', 'Fi (Introverted Feeling)', 'Ne (Extraverted Intuition)'],
      type2Stack: ['Si (Introverted Sensing)', 'Fe (Extraverted Feeling)', 'Ti (Introverted Thinking)', 'Ne (Extraverted Intuition)'],
      analysis: 'Both have Si as their dominant function and value past experience and established methods, but ISTJs judge with Te (logic and efficiency) and ISFJs with Fe (harmony and consideration). This difference produces different responses to the same situation.'
    },
    careerDifferences: {
      type1Careers: ['Accountant', 'Engineer', 'Auditor', 'Project Manager', 'Legal Professional'],
      type2Careers: ['Nurse', 'Teacher', 'Administrative Staff', 'Customer Service', 'HR Staff'],
      overlap: ['Management', 'Quality Control', 'Organizational Operations', 'Traditional occupations'],
      explanation: 'ISTJs prefer roles that value logic and systems. ISFJs seek roles that support people and create harmony.'
    },
    relationshipStyle: {
      type1Style: 'Sincere and highly responsible. Shows love through practical support. Restrained emotional expression.',
      type2Style: 'Dedicated and warm. Sensitive to a partner\'s needs and shows attentive consideration.',
      comparison: 'Both types are loyal and seek stability, but ISTJs support practically while ISFJs support emotionally.'
    },
    commonMisconceptions: [
      'Both are highly responsible, but ISTJs prioritize rules and ISFJs prioritize people',
      'ISTJs may seem cold but are sincere. ISFJs are warm and caring toward others',
      'Both are traditional, but ISTJs value efficiency and ISFJs value harmony',
      'ISTJs are strict; ISFJs are flexible (out of consideration for people)'
    ],
    howToDistinguish: [
      {
        question: 'How do you respond when facing conflict or a problem?',
        type1Answer: 'ISTJ: I discuss logically based on facts and rules and find a solution.',
        type2Answer: 'ISFJ: I avoid conflict and prioritize compromise and harmony. I do not want to hurt the other person\'s feelings.'
      },
      {
        question: 'What are your decision-making criteria?',
        type1Answer: 'ISTJ: Logic, efficiency, existing rules. "Is this the most rational?"',
        type2Answer: 'ISFJ: Impact on people, emotional consideration. "Will this hurt the other person?"'
      },
      {
        question: 'What is your role on a team?',
        type1Answer: 'ISTJ: I complete tasks efficiently and ensure quality. I value rule compliance.',
        type2Answer: 'ISFJ: I support team members and create a harmonious environment.'
      },
      {
        question: 'How do you give feedback?',
        type1Answer: 'ISTJ: Direct and fact-based. I clearly point out areas for improvement.',
        type2Answer: 'ISFJ: Gentle and considerate. I convey things without hurting the other person\'s feelings.'
      }
    ]
  },
  'intp-intj': {
    type1: 'INTP',
    type2: 'INTJ',
    slug: 'intp-intj',
    summary: 'INTPs and INTJs are both "architect" types with strong intellectual curiosity and logic, but INTPs prefer understanding processes and flexible exploration, while INTJs value achieving results and efficient execution.',
    keyDifferences: [
      {
        aspect: 'Thinking approach',
        type1Trait: 'Ti (Introverted Thinking) - pursues precise definitions and internal logical consistency',
        type2Trait: 'Te (Extraverted Thinking) - pursues practical effectiveness and efficiency of external systems'
      },
      {
        aspect: 'Information processing',
        type1Trait: 'Ne (Extraverted Intuition) - divergent. Considers all possibilities and keeps options open',
        type2Trait: 'Ni (Introverted Intuition) - convergent. Narrows down to the best conclusion and heads toward the goal'
      },
      {
        aspect: 'Planning',
        type1Trait: 'P type - flexible and improvisational. Enjoys unexpected discoveries',
        type2Trait: 'J type - planned and decisive. Wants to reduce and manage uncertainty'
      },
      {
        aspect: 'Communication',
        type1Trait: 'Detailed and accurate, but may take time to reach conclusions',
        type2Trait: 'Concise and conclusion-oriented. Tends to dislike purposeless conversation'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Ti (Introverted Thinking)', 'Ne (Extraverted Intuition)', 'Si (Introverted Sensing)', 'Fe (Extraverted Feeling)'],
      type2Stack: ['Ni (Introverted Intuition)', 'Te (Extraverted Thinking)', 'Fi (Introverted Feeling)', 'Se (Extraverted Sensing)'],
      analysis: 'INTPs use Ti-Ne and emphasize understanding how things work ("why it happens") and exploring possibilities. INTJs use Ni-Te and emphasize building a vision ("how can it be realized") and executing it.'
    },
    careerDifferences: {
      type1Careers: ['Researcher', 'Programmer', 'Philosopher', 'Professor', 'Systems Analyst'],
      type2Careers: ['Management Strategist', 'Project Manager', 'Systems Architect', 'Entrepreneur', 'Consultant'],
      overlap: ['Engineer', 'Scientist', 'Analyst', 'Technical roles'],
      explanation: 'INTPs prefer research-oriented environments with few deadlines that satisfy pure intellectual curiosity. INTJs prefer influential roles where they can give form to a vision and build and improve systems.'
    },
    relationshipStyle: {
      type1Style: 'Respects independence and seeks intellectual stimulation. Not good at expressing emotions and demands logic from a partner as well.',
      type2Style: 'Values long-term commitment. Seeks growth with a partner and shared goals.',
      comparison: 'INTPs seek "interesting discussions," while INTJs seek "constructive relationships."'
    },
    commonMisconceptions: [
      'Both are intelligent, but INTPs have a scholar\'s temperament while INTJs have a strategist\'s temperament',
      'INTPs seem indecisive but are gathering information. INTJs seem stubborn but have a vision',
      'INTPs obsess over precise definitions; INTJs obsess over the overall structure'
    ],
    howToDistinguish: [
      {
        question: 'How do you approach solving a problem?',
        type1Answer: 'INTP: I understand the fundamental principles and analyze from every angle. I may prioritize theoretical correctness over practical utility.',
        type2Answer: 'INTJ: I identify the most efficient and effective solution and make an execution plan. I am not interested in theories that cannot be used.'
      },
      {
        question: 'How do you react when you receive new information?',
        type1Answer: 'INTP: I welcome it with "Interesting! Maybe I can revise my previous theory" and reconsider.',
        type2Answer: 'INTJ: I either feel "this gets in the way of the plan" or immediately judge whether it helps achieve the goal.'
      }
    ]
  },
  'isfp-infp': {
    type1: 'ISFP',
    type2: 'INFP',
    slug: 'isfp-infp',
    summary: 'ISFPs and INFPs both have Introverted Feeling (Fi) as their dominant function and value personal values and authenticity, but ISFPs value sensory experience in the real world, while INFPs value meaning and possibilities in the ideal world.',
    keyDifferences: [
      {
        aspect: 'Perceptual focus',
        type1Trait: 'Se (Extraverted Sensing) - "here and now" experience, beauty, concrete action',
        type2Trait: 'Ne (Extraverted Intuition) - future possibilities, meaning, abstract ideas'
      },
      {
        aspect: 'Expression style',
        type1Trait: 'Visual and physical expression (fashion, art, actions)',
        type2Trait: 'Verbal and conceptual expression (poetry, stories, metaphors)'
      },
      {
        aspect: 'Interests',
        type1Trait: 'Concrete experiences, nature, animals, craftsmanship',
        type2Trait: 'Human psychology, philosophy, social issues, fantasy'
      },
      {
        aspect: 'Behavioral style',
        type1Trait: 'Practical and highly adaptable. Tries things first',
        type2Trait: 'Dreamy and idealistic. Thinks deeply before acting'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Fi (Introverted Feeling)', 'Se (Extraverted Sensing)', 'Ni (Introverted Intuition)', 'Te (Extraverted Thinking)'],
      type2Stack: ['Fi (Introverted Feeling)', 'Ne (Extraverted Intuition)', 'Si (Introverted Sensing)', 'Te (Extraverted Thinking)'],
      analysis: 'Both value "being true to oneself" through Fi, but ISFPs use Se to experience and express the world through the five senses. INFPs use Ne to expand the world within their minds and explore meaning.'
    },
    careerDifferences: {
      type1Careers: ['Fashion Designer', 'Chef', 'Veterinarian', 'Artisan', 'Interior Coordinator'],
      type2Careers: ['Writer', 'Psychological Counselor', 'Editor', 'Human Rights Activist', 'Philosopher'],
      overlap: ['Artist', 'Musician', 'Healing-related work', 'Creative roles'],
      explanation: 'ISFPs prefer practical work that leverages concrete aesthetic sense. INFPs prefer work involving words and concepts that touches people\'s hearts.'
    },
    relationshipStyle: {
      type1Style: 'Shows love through actions and gifts rather than words. Wants to spend enjoyable time together.',
      type2Style: 'Seeks deep spiritual connection and dialogue. Wants to share each other\'s dreams and ideals.',
      comparison: 'ISFPs seek "sensory sharing," while INFPs seek "spiritual sharing."'
    },
    commonMisconceptions: [
      'Both are artists, but ISFPs are visual and INFPs are literary',
      'ISFPs may seem unrealistic, but they are actually very observant',
      'INFPs may seem weak, but they become very strong for their beliefs'
    ],
    howToDistinguish: [
      {
        question: 'What do you want to do on your day off?',
        type1Answer: 'ISFP: I want to eat good food, go out into nature, and enjoy shopping.',
        type2Answer: 'INFP: I want to read at a cafe, daydream, and have deep conversations.'
      },
      {
        question: 'What do you think about abstract theories and philosophy?',
        type1Answer: 'ISFP: I am not very interested unless it relates to real life. I like concrete, visible things.',
        type2Answer: 'INFP: I am very interested. I like thinking about the meaning of life and the psychology of the universe.'
      }
    ]
  }
};
