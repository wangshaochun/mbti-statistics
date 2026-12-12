import type { FAQItem } from '../faqs';

export const faqDataEn: FAQItem[] = [
  // MBTI Basics
  {
    id: 'what-is-mbti',
    question: 'What is MBTI?',
    answer: 'MBTI (Myers-Briggs Type Indicator) is a personality assessment developed by Katharine Cook Briggs and Isabel Briggs Myers. Based on Carl Jung\'s psychological theory, it classifies people into 16 personality types using combinations of four dimensions (E/I, S/N, T/F, J/P). It is widely used for self-understanding, improving interpersonal relationships, and career choices.',
    category: 'MBTI Basics'
  },
  {
    id: 'mbti-accuracy',
    question: 'Are MBTI results accurate?',
    answer: 'Because MBTI is a self-report assessment, results can change depending on your mental state at the time and how you interpret the questions. Its scientific validity is debated, but it is highly useful as a tool for understanding yourself and others. To get more accurate results, we recommend taking the assessment multiple times and reading detailed descriptions of each type to choose the one that fits you best.',
    category: 'MBTI Basics'
  },
  {
    id: 'cognitive-functions',
    question: 'What are cognitive functions?',
    answer: 'Cognitive functions are eight mental functions that describe how we take in information and make decisions. They are Se (extraverted sensing), Si (introverted sensing), Ne (extraverted intuition), Ni (introverted intuition), Te (extraverted thinking), Ti (introverted thinking), Fe (extraverted feeling), and Fi (introverted feeling), and each MBTI type uses them in a specific order. Understanding cognitive functions enables deeper self-understanding.',
    category: 'MBTI Basics'
  },
  {
    id: 'mbti-vs-big5',
    question: 'What is the difference between MBTI and the Big Five?',
    answer: 'MBTI is a categorical assessment that sorts people into 16 types and is well suited to understanding the characteristics and tendencies of each type. The Big Five (openness, conscientiousness, extraversion, agreeableness, neuroticism), on the other hand, is a dimensional assessment that measures each trait with a score. MBTI is suited to everyday self-understanding and communication, while the Big Five is suited to academic research and detailed personality analysis.',
    category: 'MBTI Basics'
  },

  // Questions About the Test
  {
    id: 'type-change',
    question: 'Can your MBTI type change?',
    answer: 'Yes, MBTI types can change. It is natural for personality tendencies to shift through life experiences, environmental changes, and personal growth. Especially when young (teens to twenties), your type may appear to change during the process of self-discovery. However, basic tendencies (especially the dominant function) are said to be relatively stable.',
    category: 'About the Test'
  },
  {
    id: 'two-types',
    question: 'I am torn between two types. What should I do?',
    answer: 'If you are torn between two types, try the following: 1) Compare the cognitive functions of each type and consider which comes more naturally to you, 2) Reflect on your reaction patterns when stressed or tired, 3) Recall your childhood self and explore your original tendencies, 4) Read detailed descriptions of both types and choose the one you can relate to on a deeper level. You may also be a borderline case (having characteristics of both E and I, for example).',
    category: 'About the Test'
  },
  {
    id: 'accurate-diagnosis',
    question: 'How can I get a more accurate result?',
    answer: 'Tips for an accurate assessment: 1) Answer honestly while relaxed, 2) Base your answers on how you actually behave, not on your "ideal self," 3) Try multiple tests and compare the results, 4) Read detailed descriptions of each type and choose the one you relate to most, 5) Ask friends and family for objective opinions, 6) Take time for self-observation. Taking the official MBTI assessment is also recommended.',
    category: 'About the Test'
  },
  {
    id: 'free-vs-paid',
    question: 'What is the difference between free and paid assessments?',
    answer: 'Free assessments are useful as introductory tools for casually learning your type. The paid official MBTI assessment (Step I, Step II) includes interpretation and feedback from professionals and provides more detailed analysis (such as subfacets). For your first time, we recommend starting with a free assessment to get a rough idea of your type, and taking the official assessment if you want to learn more deeply.',
    category: 'About the Test'
  },

  // Type-Specific Concerns
  {
    id: 'introvert-social',
    question: 'I am an introvert (I), so why can\'t I be more social?',
    answer: 'Introverts are not incapable of being social. The difference between introverts and extraverts lies in how they recharge energy. Introverts recharge by spending time alone, while extraverts recharge through interaction with others. Introverts can still have social skills and enjoy interacting with people. It is important to rest at your own pace and enjoy social activities within a comfortable range.',
    category: 'Type-Specific Concerns'
  },
  {
    id: 'judging-vs-perceiving',
    question: 'I am a J type but want to be more flexible. I am a P type but want to be more organized.',
    answer: 'It is a general tendency that J types are planned and P types are flexible, but it is possible to use both sets of traits depending on the situation. For J types to become more flexible: 1) Set aside "flexible time" in your schedule, 2) Practice loosening perfectionism, 3) See unexpected changes as "learning opportunities." For P types to become more organized: 1) Start with small goals, 2) Set deadlines for yourself, 3) Use task management tools. The ideal is to be able to exercise both traits as the situation requires.',
    category: 'Type-Specific Concerns'
  },
  {
    id: 'thinking-vs-feeling',
    question: 'People say T types are cold and F types are emotional. Is that true?',
    answer: 'This is a misunderstanding. T types also have feelings, and F types also think logically. The difference lies in the "priorities" of decision-making. T types tend to prioritize objective criteria and logic, while F types tend to prioritize impact on people and values. T types often internalize emotions, while F types tend to integrate logical thinking with emotion. Both can use both sides depending on the situation, and balance is important.',
    category: 'Type-Specific Concerns'
  },
  {
    id: 'rare-type',
    question: 'I am a rare type (INFJ, INTJ, etc.) and the people around me don\'t understand me.',
    answer: 'People with rare types (about 2-5% of the population) may be hard to understand because they have perspectives and values different from the majority. Coping strategies: 1) Understand your type and have confidence, 2) Join communities of the same type, 3) Explain your way of thinking carefully to others, 4) Seek environments where diversity is accepted, 5) Use your uniqueness as a strength. Remember that there is value you can offer precisely because you are rare.',
    category: 'Type-Specific Concerns'
  },

  // Compatibility and Relationships
  {
    id: 'compatibility-absolute',
    question: 'Can a relationship with an incompatible type never work?',
    answer: 'No—even with types considered "incompatible," it is possible to build a good relationship. MBTI compatibility indicates tendencies, not absolutes. Even in combinations considered incompatible, understanding and respecting each other\'s differences and being creative with communication can turn them into opportunities for growth. What matters is individual maturity, communication skills, and the effort to understand each other.',
    category: 'Compatibility and Relationships'
  },
  {
    id: 'same-type-relationship',
    question: 'How compatible are two people of the same type?',
    answer: 'Relationships between people of the same type are easy to understand and comfortable, but because they share blind spots, there may be fewer opportunities for growth. Merits: deep mutual understanding, shared values, easy communication. Demerits: sharing the same weaknesses, a tendency toward narrow perspectives, difficulty dividing roles. Even people of the same type differ as individuals, so no blanket statement applies. It is important to consciously build a relationship that encourages mutual growth and complements each other.',
    category: 'Compatibility and Relationships'
  },
  {
    id: 'improve-compatibility',
    question: 'How can I improve compatibility?',
    answer: 'Tips for improving compatibility: 1) Understand the other person\'s MBTI type and learn their perspective, 2) Recognize and adjust for differences in communication styles, 3) Acknowledge each other\'s strengths and complement each other\'s weaknesses, 4) During conflict, discuss calmly and find common ground, 5) Regularly reflect on the relationship and discuss improvements, 6) Mature as individuals and increase flexibility. It is important to view type differences not as "wrong" but as "diversity."',
    category: 'Compatibility and Relationships'
  },
  {
    id: 'work-compatibility',
    question: 'How should I deal with someone at work I don\'t get along with?',
    answer: 'Workplace strategies: 1) Understand the strengths and motivations of the other person\'s type, 2) Clarify role divisions and minimize interference, 3) Adapt your communication method to the other person (email vs. in person, etc.), 4) Stay unemotional and base dialogue on facts and goals, 5) Involve a third party (such as a supervisor) for adjustment when necessary, 6) Treat it as a professional relationship. Perfect compatibility is not necessary; focus on achieving work goals.',
    category: 'Compatibility and Relationships'
  },

  // Careers and Work
  {
    id: 'career-change',
    question: 'I work in a job that doesn\'t suit my type. Should I change jobs?',
    answer: 'Even in a career that doesn\'t "fit" your type, it is possible to increase satisfaction with some creativity. Before considering a job change: 1) Look for areas in your current job where you can use your strengths, 2) Talk to your supervisor about adjusting your role or duties, 3) Pursue activities that suit you through side jobs or hobbies, 4) Broaden your work scope by improving skills. If you are still unsatisfied, consider a job change in light of your values and lifestyle. MBTI is just one reference; make final decisions comprehensively.',
    category: 'Careers and Work'
  },
  {
    id: 'multiple-careers',
    question: 'There are too many careers recommended for my type, and I can\'t choose.',
    answer: 'Steps for choosing a career: 1) Clarify your values (income, stability, creativity, social contribution, etc.), 2) Take stock of your skills and experience, 3) Narrow down fields of interest to about three, 4) Talk to people actually working in those careers (interviews), 5) Try internships or short-term projects, 6) Think about your long-term career path. MBTI\'s recommended careers are only a reference; ultimately judge comprehensively based on your interests, values, and environment.',
    category: 'Careers and Work'
  },
  {
    id: 'entrepreneur-type',
    question: 'Are some types better suited to entrepreneurship?',
    answer: 'All types have entrepreneurial potential, but their approaches differ. Generally, ENTJ, ENTP, ESTJ, and ESTP are said to be common among entrepreneurs, but INFP, INFJ, INTJ, and others also succeed with their own visions. What matters: 1) Choose a business model that leverages your strengths, 2) Find a team or partner who complements your weaknesses, 3) Continuous learning and adaptation, 4) Self-management and stress coping. Regardless of type, passion, perseverance, and flexibility are the keys to success.',
    category: 'Careers and Work'
  },

  // Common Misconceptions
  {
    id: 'mbti-limiting',
    question: 'Does MBTI risk pigeonholing people?',
    answer: 'Using MBTI as a "fixed label" does carry the risk of pigeonholing people. However, if understood correctly, it becomes a tool for self-understanding and growth. Caveats: 1) Type is a "tendency," not an "absolute," 2) People can act flexibly depending on the situation, 3) There are large individual differences within a type, 4) Growth and change are always possible, 5) Don\'t use type as an excuse. Use MBTI as a tool to expand possibilities.',
    category: 'Common Misconceptions'
  },
  {
    id: 'ambivert',
    question: 'Do "ambiverts"—neither extravert nor introvert—exist?',
    answer: 'Yes, many people are not complete extraverts or introverts but show both traits depending on the situation (ambiverts). MBTI shows the dominant tendency, but people with intermediate E/I scores have both traits in balance. What matters: 1) Know how you recover energy, 2) Use each appropriately depending on the situation, 3) Don\'t force yourself to fit one side. Being able to flexibly use both traits is a strength.',
    category: 'Common Misconceptions'
  },
  {
    id: 'mbti-excuse',
    question: 'Is it bad to use MBTI as an excuse?',
    answer: 'You should avoid using MBTI as an excuse to avoid opportunities for growth. Examples: "I\'m a P type, so I can\'t plan," "I\'m a T type, so it\'s natural that I\'m bad at expressing emotions." However, understanding your natural tendencies and growing in ways that suit them is beneficial. Examples: "For me as a P type, setting small deadlines works well," "As a T type, I organize my emotions logically before conveying them." Use MBTI as a tool for self-understanding and formulating appropriate strategies.',
    category: 'Common Misconceptions'
  }
];
