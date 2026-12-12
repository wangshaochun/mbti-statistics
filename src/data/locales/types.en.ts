import type { TypeInfo } from '../types';

export const typeDataEn: Record<string, TypeInfo> = {
  ENFJ: {
    name: 'Protagonist',
    category: 'Diplomat',
    description: 'A charismatic and magnetic leader. This type excels at presenting a vision through interpersonal relationships and guiding people. It is an extremely rare type, making up only about 2% of the population, and possesses natural leadership qualities. Known for empathy, diplomatic skill, and passionate idealism, they have strong charisma (leadership charm).',
    traits: ['Highly empathetic', 'Leadership', 'Idealism', 'Inspires others', 'Sociable', 'Insightful', 'Charisma', 'Diplomatic skill', 'Passionate', 'Service-oriented', 'Optimistic', 'Organizational skill'],
    strengths: ['Excellent communication skills', 'Deep understanding of others', 'Boosts motivation', 'Organizational skill', 'Persuasive presentations', 'Extremely strong social skills', 'Excellent listening skills', 'Intuitive judgment', 'Team building', 'Ability to unite people'],
    weaknesses: ['Perfectionism', 'Sensitive to criticism', 'Self-sacrificing', 'Burnout', 'Over-prioritizes others', 'Puts own needs last', 'Blurred boundaries', 'Takes on excessive responsibility'],
    cognitiveFunctions: {
      dominant: 'Extraverted Feeling (Fe) — Values harmony in relationships and is sensitive to others’ emotions',
      auxiliary: 'Introverted Intuition (Ni) — Provides insight into future visions and possibilities',
      tertiary: 'Extraverted Sensing (Se) — Takes in information from immediate sensory experience and the environment',
      inferior: 'Introverted Thinking (Ti) — Analytical and logical grounding tends to be a weak point'
    },
    workEnvironment: ['Workplaces with frequent opportunities to interact with people', 'Organizations whose values and mission they can relate to', 'Positions entrusted with decision-making and coordination', 'Environments that emphasize teamwork', 'Workplaces with opportunities for growth', 'A creative atmosphere'],
    leadershipStyle: 'Visionary and guiding while bringing people on board. A charismatic leader who draws out the team’s strength through feedback and recognition.',
    growthTips: ['Set boundaries and manage yourself', 'Practice accepting criticism constructively', 'Consciously using data and logical evidence will increase persuasiveness', 'Include your own needs in your priorities', 'Take rest deliberately'],
    compatibility: { excellent: ['ENFP', 'INTJ', 'ENTP'], good: ['ISFP', 'INFJ', 'ISFJ', 'ISTJ', 'INFP', 'ENFP'], challenging: ['ESTJ', 'ESTP', 'ISTP', 'ESFP'] },
    careers: ['Teacher', 'Sales manager', 'Coach', 'Manager', 'Politician', 'Journalist', 'HR consultant', 'Public relations / PR', 'Counselor', 'Social worker', 'Event planner', 'Trainer', 'HR manager', 'Sales manager', 'Social worker', 'University lecturer', 'NPO staff', 'Broadcast announcer', 'Public service'],
    unsuitableCareers: ['Solitary work environments', 'Jobs with extremely little contact with people', 'Highly analytical or technical solo work', 'Long-term solitary research positions', 'Data-analysis-centered work', 'Precision equipment assembly', 'Factory line work', 'Accounting / bookkeeping (monotonous tasks)', 'Fully independent work from home', 'Solo night-shift work'],
    careerReasons: {
      why: 'ENFJ truly shines in roles that guide people and support their growth, leveraging outstanding interpersonal skills and charisma.',
      strengths: ['Can identify and nurture people’s potential', 'Raises team morale and drives goal achievement', 'Coordinates complex relationships and creates harmony']
    },
    pairHighlights: [
      {
        partner: 'INFP',
        title: 'ENFJ × INFP — A Heartfelt Alliance of Shared Ideals',
        description: 'ENFJ’s drive for action and INFP’s deep values resonate, forming a partnership that realizes each other’s ideals. In romance, emotional depth and devotion come together; in friendship and the workplace, creativity and execution complement each other. The key is pacing adjustments and realistic goal setting.'
      },
      {
        partner: 'INTJ',
        title: 'ENFJ × INTJ — Where Vision Meets Strategy',
        description: 'ENFJ’s ability to move people combines with INTJ’s strategic thinking, creating a pairing capable of achieving major goals. In love, they grow while respecting each other’s independence; at work, they integrate long-term planning and execution at a high level. Balance between emotion and logic is important.'
      }
    ],
    loveTendencies: {
      approach: 'A passionate supporter who designs the whole relationship while attuning to the partner’s feelings.',
      strengths: ['Supports a partner’s dreams and helps make them come true', 'Conveys love through expressive face and physical affection', 'Cherishes anniversaries and surprises'],
      challenges: ['Puts own needs last and becomes drained', 'May place excessive expectations on the partner and pressure them', 'Tends to take criticism as a personal attack'],
      advice: ['Share your limits, not just emotional care', 'Accept a real relationship rather than a perfect image', 'Incorporate a logical perspective to balance dialogue'],
      idealPartnerTraits: ['Someone who communicates feelings candidly', 'Someone who returns gratitude and empathy in words', 'Someone who can discuss shared values and mission']
    },
    stressResponse: {
      signs: ['Keeps caring for everyone and becomes exhausted', 'Emotional swings grow larger and tears come easily', 'Has no time of their own and sleep is cut short'],
      triggers: ['Service is taken for granted without gratitude', 'Asked to coordinate a group whose values do not align', 'Exposed to ongoing conflict or criticism'],
      copingStrategies: ['Open up honestly to a trusted person', 'Schedule self-care time and adjust distance from people', 'Check data and facts to curb excessive self-criticism'],
      avoid: ['Bottling it up with “I just have to endure it”', 'Cutting off relationships after an emotional explosion', 'Running on without rest because of busyness']
    },
    communicationStyle: {
      strengths: ['Can speak with a blend of emotion and vision', 'Adapts how they communicate while watching the other’s reactions', 'Skilled at reading the room and facilitating'],
      challenges: ['Avoids negative feedback too much', 'Puts their true feelings on the back burner', 'Loses the point when emotions run high'],
      tipsForOthers: ['Pair gratitude with clear requests', 'State the goal and expectations of a discussion', 'Offer constructive suggestions rather than excessive criticism'],
      tipsForSelf: ['First separate and organize facts from feelings', 'Practice leading with the conclusion when needed', 'Clarify areas to delegate and avoid overstepping']
    },
    teamRole: {
      preferredRoles: ['Team building and cultivating motivation', 'Presenting vision and storytelling', 'Stakeholder coordination'],
      collaborationTips: ['Make members’ workload visible and avoid overburdening them', 'Manage progress objectively based on data', 'Model taking rest yourself'],
      leadershipNotes: ['An inspirational leader who engages others through empathy and vision', 'Protecting boundaries while sharing responsibility leads to long-term success']
    },
    famousPeople: {
      real: ['Barack Obama', 'Oprah Winfrey', 'Ariana Grande'],
      fictional: ['Hermione Granger from "Harry Potter"', 'Hange Zoë from "Attack on Titan"', 'Naruto Uzumaki from "Naruto"']
    },
    subtypes: {
      assertive: 'ENFJ-A (Assertive): Relatively stable and highly resistant to pressure. They are confident in their abilities and tend to stay calm even in stressful situations. They provide a sense of stability when leading and can give those around them peace of mind.',
      turbulent: 'ENFJ-T (Turbulent): A "turbulent" type with high neuroticism who is easily affected by criticism. They are prone to stress and negative thinking. They may worry excessively about others’ evaluations, and their self-esteem can fluctuate sharply. Emotional care is important.'
    },
  jpPercentage: 5.59,
  globalPercentage: 2,
  percentage: '5.59%'
  },
  INTJ: {
    name: 'Architect',
    category: 'Analyst',
    description: 'A strategic, insightful, and independent planner. Pursues optimization through long-term vision and systematic thinking.',
    traits: ['Strategy-oriented', 'Strongly independent', 'Desire for improvement', 'Logical', 'Introspective', 'Highly focused'],
    strengths: ['Long-term strategic design', 'Logical consistency', 'Self-directed learning ability', 'Ability to focus and dig deep', 'Objective decision-making'],
    weaknesses: ['Insufficient emotional consideration', 'Delays caused by perfectionism', 'High demands on others', 'Interpersonal energy drain', 'Lack of flexibility'],
    cognitiveFunctions: {
      dominant: 'Introverted Intuition (Ni) — Grasps patterns and future visions holistically',
      auxiliary: 'Extraverted Thinking (Te) — Maximizes results through efficiency and structure',
      tertiary: 'Introverted Feeling (Fi) — Examines personal values internally',
      inferior: 'Extraverted Sensing (Se) — Immediate adaptation to present details and sensory stimuli is a challenge'
    },
    workEnvironment: ['High autonomy', 'Can focus on long-term challenges', 'Logic and results are valued', 'Not too many meetings'],
    leadershipStyle: 'A quiet strategic leader who values systematization and optimization. Works backward from goals and organizes structure.',
    growthTips: ['Practice shipping at 80%', 'Incorporate feedback early', 'Consciously verbalize emotional consideration'],
    compatibility: { excellent: ['ENFP', 'ENTP', 'INFJ'], good: ['INTP', 'ENTJ', 'ISTJ', 'INFP'], challenging: ['ESFP', 'ESFJ', 'ESTP', 'ISFP'] },
    careers: ['Strategy consultant', 'Systems architect', 'Research and development', 'Product manager', 'Data scientist', 'Technical advisor'],
    careerReasons: {
      why: 'INTJ excels in fields that create long-term value by solving complex problems with strategic thinking and a systematic approach.',
      strengths: ['Can grasp the big picture and design optimal solutions', 'Maximizes efficiency with logical thinking', 'Can tackle highly complex challenges independently']
    },
    pairHighlights: [
      {
        partner: 'ENTP',
        title: 'INTJ × ENTP — An Intellectual Challenge That Sparks',
        description: 'A pairing drawn together by intellectual stimulation and strategic thinking. They show overwhelming mutual complementarity in friendship and at work, but in romance differing orientations toward conclusions can create friction, so consensus-building that goes beyond enjoying debate is essential.'
      },
      {
        partner: 'ENFP',
        title: 'INTJ × ENFP — A Perfect Fusion of Logic and Passion',
        description: 'INTJ’s strategic nature and ENFP’s creativity combine to generate innovative projects. In love, they enjoy each other’s differences as stimulation; at work, they achieve a balance between planning and flexibility. Respecting each other’s pace is key.'
      }
    ],
    loveTendencies: {
      approach: 'A strategic romantic who values intellectual stimulation and a shared long-term vision, building relationships cautiously.',
      strengths: ['Can clearly present a vision of the future and life plans', 'Systematically supports a partner’s goal achievement', 'Sincere and steadfast in commitment'],
      challenges: ['Emotional expression tends to be abstract', 'Leans toward finding the “right answer” rather than adapting flexibly', 'Tends to view parts that do not match the ideal critically'],
      advice: ['Schedule emotional needs and make them conscious', 'Try engaging with the partner’s sensory ways of enjoying things', 'Share the process rather than a perfect scenario'],
      idealPartnerTraits: ['Someone who is independent yet wants mutual growth', 'Someone who can have candid, constructive dialogue', 'Someone who can balance plans and freedom']
    },
    stressResponse: {
      signs: ['Expression hardens further and they avoid conversation', 'Fixates excessively on details and progress stalls', 'Neglects physical care such as sleep and meals'],
      triggers: ['Illogical instructions or unplanned changes', 'Being forced to follow an incompetent leader', 'Being asked for effort while success metrics remain vague'],
      copingStrategies: ['Organize the big picture alone and redesign priorities', 'Validate hypotheses with a trusted expert', 'Incorporate light exercise such as walking that stimulates the senses'],
      avoid: ['Stopping action until they understand perfectly', 'Creating distance through sarcasm or criticism', 'Cutting sleep to keep thinking']
    },
    communicationStyle: {
      strengths: ['Structures the issues and communicates efficiently', 'Shows long-term implications to support decision-making', 'Can organize specialized information systematically'],
      challenges: ['Emotional consideration comes late', 'Tends to deliver conclusions before the other is ready', 'Vague small talk or empathic back-and-forth is burdensome'],
      tipsForOthers: ['Confirm the underlying purpose and metrics together', 'Present both logic and emotion in balance', 'Communicate timing in advance and share the discussion framework'],
      tipsForSelf: ['Check the other’s feelings and situation first', 'Put the process into words, not just the conclusion', 'Join light small talk briefly to warm the relationship']
    },
    teamRole: {
      preferredRoles: ['Overall strategy design and roadmap creation', 'Information analysis and research design', 'Breaking down and optimizing complex problems'],
      collaborationTips: ['Hold regular progress reviews and update hypotheses', 'Pair with an executor to balance speed and accuracy', 'Document decisions to maintain transparency'],
      leadershipNotes: ['A leader who directs the team with quiet influence', 'Clarify success criteria and allocate tasks using individual strengths']
    },
    famousPeople: {
      real: ['Angela Merkel', 'Marie Curie', 'Elon Musk'],
      fictional: ['Light Yagami from "Death Note"', 'Lelouch Lamperouge from "Code Geass"', 'Severus Snape from "Harry Potter"']
    },
  jpPercentage: 3.69,
  globalPercentage: 2,
  percentage: '3.69%'
  },
  INTP: {
    name: 'Logician',
    category: 'Analyst',
    description: 'A theory-builder who enjoys conceptual exploration and understanding underlying principles. They find joy in abstracting and redesigning how things work.',
    traits: ['Analytical', 'Original', 'Intensely intellectually curious', 'Flexible thinking', 'Abstract-oriented', 'Introspective'],
    strengths: ['Grasping the essence of problems', 'Modeling new concepts', 'Rapid hypothesis generation', 'Acquiring specialized knowledge', 'Logical verification'],
    weaknesses: ['Delays in execution and finishing', 'Wavering priorities', 'Skipping explanations to others', 'Oversights in daily chores', 'Postponing decisions'],
    cognitiveFunctions: {
      dominant: 'Introverted Thinking (Ti) — Pursues the internal consistency of structures',
      auxiliary: 'Extraverted Intuition (Ne) — Explores possibilities and connections divergently',
      tertiary: 'Introverted Feeling (Fi) — Quietly deliberates personal values',
      inferior: 'Extraverted Sensing (Se) — Adapting to physical reality and immediate action is a challenge'
    },
    workEnvironment: ['Quiet and conducive to focus', 'High intellectual freedom', 'Trial and error is allowed', 'Little micromanagement'],
    leadershipStyle: 'A behind-the-scenes type who contributes intellectually through expert advice and model design. Dislikes directing more than necessary.',
    growthTips: ['Clarify completion criteria', 'Increase output frequency', 'Break tasks into smaller chunks', 'Share the premises of explanations'],
    compatibility: { excellent: ['ENTJ', 'ENFJ', 'INFJ'], good: ['INTJ', 'ENFP', 'ENTP', 'INFP'], challenging: ['ESFJ', 'ESTJ', 'ISFJ', 'ESFP'] },
    careers: ['Software engineer', 'AI research', 'Algorithm development', 'Technical writer', 'Data analyst', 'Inventor'],
    loveTendencies: {
      approach: 'An exploratory romantic style that quietly closes the distance through curiosity and sharing ideas.',
      strengths: ['Tries to deeply explore and understand a partner’s thoughts', 'Analyzes problems logically and thinks of ways to improve the relationship', 'Respects a free relationship with little restriction'],
      challenges: ['Often misses the timing to verbalize feelings', 'Suddenly immerses in the world of ideas and forgets to stay in touch', 'Practical support and everyday consideration are postponed'],
      advice: ['Share the process, not just the emotional “conclusion”', 'Routinize daily check-ins', 'Make actual action plans together, not just ideas'],
      idealPartnerTraits: ['Someone intellectually curious who enjoys dialogue', 'Someone who respects mutual independence', 'Someone who communicates feelings candidly']
    },
    stressResponse: {
      signs: ['Thinking loops and they cannot decide', 'Sleep rhythm breaks down, often reversing day and night', 'Withdraws from socializing and daily life for long periods'],
      triggers: ['Continuous detailed clerical work', 'Being bombarded one-sidedly with strong emotional expressions or demands', 'Free exploration of ideas being blocked'],
      copingStrategies: ['Write thoughts down to externalize them', 'Create a sense of accomplishment with small, chunked tasks', 'Ask a trusted person to help organize their thoughts'],
      avoid: ['Ignoring emotional and physical signs and retreating into thought', 'Not starting until just before the deadline', 'Staying isolated for long periods']
    },
    communicationStyle: {
      strengths: ['Logical and able to offer new perspectives', 'Explains complex concepts with simple models', 'Skilled at brainstorming that builds on others’ ideas'],
      challenges: ['Proceeds without sharing premises', 'Leans toward analysis over emotional support', 'Shies away from conversations with unclear conclusions'],
      tipsForOthers: ['Clearly present preconditions and objectives', 'Ask questions before rejecting an idea', 'Discuss constructively in a calm tone'],
      tipsForSelf: ['Practice summarizing key points while speaking', 'Acknowledge the other’s feelings before analyzing', 'Share interim progress even without a conclusion']
    },
    teamRole: {
      preferredRoles: ['Conceptual design and theoretical validation', 'Building data models and algorithms', 'Formulating hypotheses for problem-solving'],
      collaborationTips: ['Develop the habit of documenting and sharing ideas', 'Pair with an executor to confirm deadlines', 'Agree on the goal of a discussion at the outset'],
      leadershipNotes: ['Intellectual leadership that supports the team with expertise', 'Produces creative solutions when given a flexible environment']
    },
    famousPeople: {
      real: ['Albert Einstein', 'Larry Page', 'Shinya Yamanaka'],
      fictional: ['L from "Death Note"', 'Sherlock Holmes from "Sherlock Holmes"', 'Rintaro Okabe from "Steins;Gate"']
    },
  jpPercentage: 7.19,
  globalPercentage: 3,
  percentage: '7.19%'
  },
  ENTJ: {
    name: 'Commander',
    category: 'Analyst',
    description: 'A born leader who guides others toward goals with an emphasis on logic and efficiency. They combine strong will, charisma, and strategic thinking that anticipates the future. An extremely rare MBTI type comprising only about 2–3% of the population; the more difficult the goal, the more passionate they become, and they lead discussions at the center of the group.',
    traits: ['Decisiveness', 'Results-oriented', 'Logical organization', 'High energy', 'Leadership temperament', 'Long-term perspective', 'Charisma', 'Strategic thinking', 'Highly competitive', 'Confident', 'Efficiency-focused', 'Goal-oriented'],
    strengths: ['Rapid decision-making', 'Breaking down issues', 'Setting the team’s direction', 'Pressure tolerance', 'Drive for improvement', 'Leadership', 'Ability to discern the essence of matters and future possibilities', 'Long-term planning for complex problems', 'Uniting the team and powerfully leading toward goals', 'Stepping to the front without hesitation even in difficult situations'],
    weaknesses: ['Insufficient emotional consideration', 'Forcefulness', 'Neglect of rest', 'Frustration with failure', 'Poor at gentle feedback', 'Dismissing others’ opinions as “illogical”', 'Unintentionally hurting others’ feelings', 'Overconfidence and inability to listen openly', 'Misunderstood as “cold” or “scary”'],
    cognitiveFunctions: {
      dominant: 'Extraverted Thinking (Te) — Builds frameworks that maximize efficiency and results',
      auxiliary: 'Introverted Intuition (Ni) — Long-term direction and insight into abstract patterns',
      tertiary: 'Extraverted Sensing (Se) — Immediate use of available resources',
      inferior: 'Introverted Feeling (Fi) — Reflection on personal feelings and values is postponed'
    },
    workEnvironment: ['Clear KPIs', 'Fast decision-making', 'Discretionary authority', 'Challenging targets', 'Results-oriented culture', 'An environment where they can exercise leadership'],
    leadershipStyle: 'A charismatic, goal-driven leader who optimizes structure and staffing and drives progress. Values numbers and results and powerfully leads the team toward goals.',
    growthTips: ['Consciously give positive feedback too', 'Build rest into plans', 'Summarize opposing views first to show receptiveness', 'Never forget a humble attitude toward learning', 'Build confidence by accumulating small successes'],
    compatibility: { excellent: ['INTP', 'INFP', 'ENTP'], good: ['INTJ', 'ENFP', 'ENFJ', 'ISTJ', 'INFJ'], challenging: ['ISFP', 'ESFP', 'ISFJ', 'ESFJ'] },
    careers: ['Management consultant', 'Project manager', 'Executive / entrepreneur', 'Business development', 'Head of product', 'Investment fund', 'Investment banking / M&A advisor', 'Head of sales', 'Operations manager', 'Lawyer', 'Marketing (strategy)', 'HR (strategy / recruiting)', 'Corporate sales', 'Web director', 'Physician'],
    unsuitableCareers: ['Clerical work', 'Counselor', 'Social worker', 'Career advisor', 'Quality control', 'Proofreader', 'Jobs with little discretion', 'Repetitive simple tasks', 'Jobs requiring deep emotional empathy'],
    loveTendencies: {
      approach: 'A dynamic romantic style that actively leads while sharing a clear, goal-oriented vision of the future. They show leadership and strategy in love as well, preferring to pursue someone they like actively — “the chase.” They dislike roundabout games and often express interest directly.',
      strengths: ['Clearly states the direction of the relationship, providing reassurance', 'Strategically supports a partner’s career and dreams', 'Quickly finds solutions when facing difficulties', 'Builds a relationship where they can grow with an intelligent, independent partner'],
      challenges: ['Busyness leads to neglect of emotional care', 'Candid remarks come across as criticism', 'Underestimates rest and leisurely time', 'Finds rational-emotional communication stressful', 'Gets frustrated with indecisive partners'],
      advice: ['Consciously express gratitude and appreciation', 'Schedule emotional connection time', 'Show openness to opposing opinions', 'Pay attention to the partner’s feelings too', 'Leave room to enjoy small talk and casual conversation'],
      idealPartnerTraits: ['Someone independent yet able to state opinions candidly', 'Someone who can adapt to a fast-paced environment', 'Someone who enjoys envisioning a shared vision', 'Intelligent and independent', 'Someone who can understand ENTJ’s grand vision']
    },
    stressResponse: {
      signs: ['Tone of voice grows stronger and more commanding', 'Keeps going on little sleep and ignores fatigue', 'Feels irritated by others’ pace'],
      triggers: ['Situations where decisions are vague and postponed', 'Environments where inefficient systems cannot be improved', 'Prolonged emotional conflict'],
      copingStrategies: ['Delegate authority to trusted colleagues to reduce load', 'Insert short-term tasks that provide a sense of achievement', 'Schedule regular exercise and rest'],
      avoid: ['Continuing to carry everything alone', 'Voicing irritation as-is', 'Postponing rest and chasing results']
    },
    communicationStyle: {
      strengths: ['Clearly communicates objectives and expectations', 'Skilled at presentations that lead from the big picture to conclusions', 'Drives fast-paced decision-making'],
      challenges: ['Misses emotional nuance', 'Dialogue tends to become one-sided when busy', 'Poor at softening rephrasing'],
      tipsForOthers: ['Speak with key points and data prepared', 'Give constructive feedback candidly', 'Share the agenda and goal in advance'],
      tipsForSelf: ['Summarize and confirm the other’s feelings', 'Encourage mutual dialogue with questions', 'Add a word of gratitude or appreciation before opinions']
    },
    teamRole: {
      preferredRoles: ['Formulating business strategy', 'Driving and managing large-scale projects', 'Optimizing organizational structure'],
      collaborationTips: ['Define success metrics and set shared goals', 'Assign roles based on members’ strengths', 'Hold regular review and retrospective sessions'],
      leadershipNotes: ['A charismatic leader who drives the team with high standards', 'Delivers results through rapid decisions and execution, but rest planning is key']
    },
    famousPeople: {
      real: ['Margaret Thatcher', 'Steve Jobs', 'Masayoshi Son'],
      fictional: ['Erwin Smith from "Attack on Titan"', 'Darth Vader from "Star Wars"', 'Char Aznable from "Mobile Suit Gundam"']
    },
    subtypes: {
      assertive: 'ENTJ-A (Assertive): A confident type. Because there is a risk of overconfidence and an inability to listen openly to others, it is important never to forget a humble attitude toward learning. They have high stress tolerance and stable self-evaluation.',
      turbulent: 'ENTJ-T (Turbulent): A perfectionistic type. Out of fear of failure, they may become overly cautious in action or feel excessive stress. It helps to accumulate small successes and build confidence in themselves.'
    },
  jpPercentage: 2.57,
  globalPercentage: 3,
  percentage: '2.57%'
  },
  ENTP: {
    name: 'Debater',
    category: 'Analyst',
    description: 'A conceptual innovator who generates ideas from multiple perspectives and refines them through debate. Thrives on change and possibility.',
    traits: ['Witty', 'Improvisational', 'Intensely curious', 'Flexible', 'Argumentative', 'Idea generation'],
    strengths: ['Breadth of ideation', 'Connecting concepts', 'Pivoting', 'Speed of hypothesis testing', 'Persuasive improvisation'],
    weaknesses: ['Lack of persistence', 'Unfinished details', 'Contrarian reflex', 'Too many things at once', 'Deadlines pushed back'],
    cognitiveFunctions: {
      dominant: 'Extraverted Intuition (Ne) — Rapidly explores possibilities and connections',
      auxiliary: 'Introverted Thinking (Ti) — Conceptual consistency and logical verification',
      tertiary: 'Extraverted Feeling (Fe) — Adapting to social atmospheres',
      inferior: 'Introverted Sensing (Si) — Maintaining and continuing past processes is a challenge'
    },
    workEnvironment: ['Lots of change', 'New ideas welcomed', 'Flat hierarchy', 'Active debate'],
    leadershipStyle: 'A facilitative type who stimulates the team with brainstorming and options. Tends to delegate final organization to other types.',
    growthTips: ['Make a “not-to-do” list', 'Prioritize output and get things into shape', 'Clarify the boundaries of debate → decision → execution'],
    compatibility: { excellent: ['INFJ', 'INTJ', 'ENFJ'], good: ['ENTJ', 'ENFP', 'INTP', 'INFP'], challenging: ['ISFJ', 'ESFJ', 'ISTJ', 'ESTJ'] },
    careers: ['Startup founder', 'Product planning', 'UX research', 'Advertising creative', 'Business development', 'Innovation consultant'],
    loveTendencies: {
      approach: 'An adventurous romantic style that closes the distance through conversation and stimulating activities.',
      strengths: ['Good at spotting and nurturing a partner’s strengths', 'Keeps daily life interesting with plenty of surprises and proposals', 'Views problems from multiple angles and offers flexible solutions'],
      challenges: ['Chases novelty so much that focus does not last', 'Love of debate can come across as conflict', 'Tends to prioritize intellectual stimulation over emotional reassurance'],
      advice: ['Consciously switch between debate and empathic time', 'Confirm the stability your partner needs and demonstrate it through actions', 'Communicate your own feelings carefully and share them'],
      idealPartnerTraits: ['Someone curious who enjoys change', 'Someone who expresses feelings candidly', 'Someone who can enjoy flexible debate while setting boundaries']
    },
    stressResponse: {
      signs: ['Becomes restless and jumps from project to project', 'Craves unplanned stimulation excessively', 'Concentration scatters and deadlines are forgotten'],
      triggers: ['Routinized, monotonous work', 'Strict rules or authority limiting ideation', 'Receiving only criticism with no recognition of results'],
      copingStrategies: ['Blow off energy with a short idea brainstorm', 'Redefine tasks as small challenges', 'Talk through the situation with a trusted person to sort realistic priorities'],
      avoid: ['Using new projects to mask stress', 'Arguing emotionally and escalating conflict', 'Ignoring basic daily rhythms']
    },
    communicationStyle: {
      strengths: ['Persuades on the spot using analogies', 'Picks up others’ ideas and builds on them', 'Lifts the mood and encourages people to speak up'],
      challenges: ['Points scatter and discussions may not converge', 'Tends to slip into counterargument mode', 'Focuses on concepts rather than nailing down details'],
      tipsForOthers: ['Receive ideas flexibly while sharing a deadline for conclusions', 'Use questions rather than criticism to help organize thinking', 'Make the goal of the debate explicit'],
      tipsForSelf: ['Observe others’ emotional reactions and adjust your tone', 'Summarize points of agreement at the end of a debate', 'Decide deadlines and owners for detailed tasks on the spot']
    },
    teamRole: {
      preferredRoles: ['Creating new businesses and ideas', 'Proposing alternatives to problems', 'Networking and negotiating with external parties'],
      collaborationTips: ['Clarify the decision-making process and settle on an outcome', 'Partner with a member who excels at ongoing management', 'Have someone follow up on minutes and next actions'],
      leadershipNotes: ['A catalyst-type leader who draws out the team’s creativity', 'Collaborating with a supporting role stabilizes finalizing direction']
    },
    famousPeople: {
      real: ['Thomas Edison', 'Richard Branson', 'Takafumi Horie'],
      fictional: ['Tony Stark from "Iron Man"', 'Usopp from "One Piece"', 'Bulma from "Dragon Ball"']
    },
  jpPercentage: 5.18,
  globalPercentage: 3,
  percentage: '5.18%'
  },
  ENFP: {
    name: 'Campaigner',
    category: 'Diplomat',
    description: 'A passionate, creative idea catalyst. An energetic mood-maker who connects people and possibilities. A natural communicator — positive, optimistic, and curious — they can become friends with anyone. With a passionate, creative personality, they excel at inspiring people and discovering new possibilities.',
    traits: ['Passionate', 'Intensely curious', 'Empathetic', 'Flexible', 'Imaginative', 'Spontaneous', 'Strong communication skills', 'Positive', 'Optimistic', 'Natural communicator', 'Playful', 'Free-spirited'],
    strengths: ['Ability to inspire others', 'Creative ideation', 'Adaptability', 'Building diverse relationships', 'Insight into values', 'Connecting ideas', 'Boosting team morale', 'Flexible thinking', 'Ability to engage people'],
    weaknesses: ['Easily bored', 'Poor at routines', 'Impulsive decisions', 'Last-minute type', 'Overextending themselves', 'Lack of execution', 'Scattered attention', 'Weak on details', 'Escapism'],
    cognitiveFunctions: {
      dominant: 'Extraverted Intuition (Ne) — Expands possibilities and connections',
      auxiliary: 'Introverted Feeling (Fi) — Values consistency with inner values',
      tertiary: 'Extraverted Thinking (Te) — Provides external structure when needed',
      inferior: 'Introverted Sensing (Si) — Maintaining routines and details drains energy'
    },
    workEnvironment: ['High freedom', 'New initiatives welcomed', 'Few rigid rules', 'Moderate social interaction', 'Creativity can be expressed', 'Teamwork is valued', 'A flexible environment'],
    leadershipStyle: 'An inspirational type who sets direction through encouragement and empathy. Draws out the team’s creativity and leads energetically.',
    growthTips: ['Narrow tasks to three or fewer', 'Solidify the framework while initial enthusiasm is high', 'Visualize your remaining energy', 'Act with execution in mind', 'Also secure time to work alone'],
    compatibility: { excellent: ['INFJ', 'INTJ', 'ENFJ'], good: ['INFP', 'ENTP', 'ISFP', 'ENTJ', 'ISTP'], challenging: ['ISTJ', 'ESTJ', 'ISFJ', 'ESFJ'] },
    careers: ['Creative director', 'Startup planner', 'Content planner', 'Brand marketing', 'HR development', 'Event producer', 'Sales', 'Public relations / PR', 'Consultant', 'Teacher', 'Counselor', 'Copywriter', 'Journalist', 'Activist', 'Media-related', 'Broadcast writer', 'YouTuber', 'Blogger'],
    unsuitableCareers: ['Accounting / bookkeeping', 'Data entry operator', 'General clerical / general affairs', 'Accountant', 'Financial analyst', 'Audit', 'Judge', 'Airline pilot', 'Quality control inspector', 'Research positions', 'Laboratory technician', 'Factory line worker', 'Routine, by-the-manual work', 'Solitary work environments', 'Work requiring meticulous precision'],
    careerReasons: {
      why: 'ENFP shines in fields that connect people and create new value, leveraging creativity and interpersonal skills.',
      strengths: ['Generates diverse ideas and brings them to life', 'Engages people and communicates enthusiasm', 'Adapts flexibly to environmental change']
    },
    pairHighlights: [
      {
        partner: 'INFJ',
        title: 'ENFP × INFJ — A Deep Bond Like Soulmates',
        description: 'ENFP’s creative energy and INFJ’s deep insight merge, building a powerful partnership that realizes ideals. In romance, emotional resonance and rich conversation arise; at work, a perfect balance of strategy and execution is achieved. Pacing adjustments are important for both.'
      },
      {
        partner: 'INTJ',
        title: 'ENFP × INTJ — A Perfect Fusion of Logic and Passion',
        description: 'ENFP’s passion and INTJ’s strategic nature combine to realize innovative projects. In love, they enjoy each other’s differences as stimulation; at work, they balance creativity and planning. Recognizing each other’s strengths is key.'
      }
    ],
    loveTendencies: {
      approach: 'A free-spirited romantic style that expands the partner’s world with passion and curiosity while staying empathetically attuned.',
      strengths: ['Expresses love with emotionally rich gestures', 'Spots a partner’s potential and cheers them on', 'Celebrates anniversaries and surprises to energize the relationship'],
      challenges: ['Seeks novelty so much that they tire midway', 'Impulsive decisions can lead to regret', 'Blurred boundaries can lead to self-sacrifice'],
      advice: ['Build the habit of pausing when emotions run high', 'Visualize and manage your own time and energy', 'Grow stability through small routines'],
      idealPartnerTraits: ['Someone flexible and curious', 'Someone who supports them while respecting freedom', 'Someone who can discuss values and dreams']
    },
    stressResponse: {
      signs: ['Suddenly cuts off contact when energy runs out', 'Overpacks the schedule and becomes sleep-deprived', 'Self-esteem plunges and they become pessimistic'],
      triggers: ['Closed environments or a succession of petty rules', 'Having their values ignored', 'Conflict or rejection in relationships'],
      copingStrategies: ['Organize feelings through deep conversation with a trusted person', 'Reset their senses by engaging with nature or art', 'Break tasks down and reset priorities'],
      avoid: ['Adding plans and commitments in the heat of the moment', 'Wallowing in pessimistic thinking', 'Ignoring signs of physical fatigue']
    },
    communicationStyle: {
      strengths: ['Engages people with passionate storytelling', 'Speaks with empathy for the other’s feelings', 'Flexibly expands topics and encourages collaboration'],
      challenges: ['Conversations digress and conclusions are postponed', 'When emotions take over, logic flies out the window', 'Sometimes crosses others’ boundaries'],
      tipsForOthers: ['Pair positive feedback with specific requests', 'Share the goal and time frame of the conversation', 'Welcome free thinking while working out the landing point together'],
      tipsForSelf: ['Get in the habit of noting key points before speaking', 'Watch the other’s reactions and adjust your pace', 'Summarize conclusions and next actions at the end']
    },
    teamRole: {
      preferredRoles: ['Proposing and driving new initiatives', 'Community building and event management', 'Brand storytelling'],
      collaborationTips: ['Team up with a member good at task management', 'Set midpoint reviews to confirm direction', 'Prototype high-energy ideas early'],
      leadershipNotes: ['A leader who lifts team morale with emotion and vision', 'Leaving margin in your own schedule increases staying power']
    },
    famousPeople: {
      real: ['Robin Williams', 'Will Smith', 'Kyary Pamyu Pamyu'],
      fictional: ['The Little Prince from "The Little Prince"', 'Spider-Man (Peter Parker) from "Marvel"', 'Sanji from "One Piece"']
    },
    subtypes: {
      assertive: 'ENFP-A (Assertive): A confident type. They are highly resistant to stress and tend to maintain an optimistic outlook. They are confident in their values and less swayed by others’ opinions. They can sustain stable energy in creative activities.',
      turbulent: 'ENFP-T (Turbulent): A highly sensitive type whose emotions shift easily. They are prone to stress and may experience anxiety and worry. Because they tend to care too much about others’ evaluations, efforts to build self-esteem are important. They need to use their sensitivity while being mindful of mental self-care.'
    },
  jpPercentage: 13.79,
  globalPercentage: 7,
  percentage: '13.79%'
  },
  INFJ: {
    name: 'Advocate',
    category: 'Diplomat',
    description: 'An idealistic counselor type who draws out the potential of people and organizations through quiet passion and insight. One of the rarest MBTI types; idealistic and principled, they are not content with a peaceful life and want to accomplish something. Quiet and mysterious yet highly inspiring, they are known for empathy, diplomatic skill, and passionate idealism.',
    traits: ['Insightful', 'Empathetic', 'Purpose-driven', 'Quiet passion', 'Intuitive', 'Structure-oriented', 'Idealistic', 'Principled', 'Mysterious', 'Thoughtful', 'Introspective', 'Perfectionist'],
    strengths: ['Deep interpersonal understanding', 'Long-term vision design', 'Ability to create meaning', 'Sincerity and consistency', 'Introspective analysis', 'Relentless effort', 'Excellent insight', 'Distinctive and original thinking'],
    weaknesses: ['Thin boundaries leading to exhaustion', 'Easily hurt by criticism', 'Perfectionism', 'Excessive introspection', 'Tends to hold feelings in', 'Overemphasizes harmony with others', 'Struggles with the gap between reality and ideals'],
    cognitiveFunctions: {
      dominant: 'Introverted Intuition (Ni) — Integrates meaning and patterns',
      auxiliary: 'Extraverted Feeling (Fe) — Attends to harmony and others’ emotions',
      tertiary: 'Introverted Thinking (Ti) — Organizes and systematizes concepts',
      inferior: 'Extraverted Sensing (Se) — Responding immediately to sensory reality is taxing'
    },
    workEnvironment: ['Shared values and mission', 'Quiet and conducive to focus', 'Deep one-on-one dialogue', 'Few sudden policy changes', 'A harmonious team', 'Meaningful work', 'A creative environment', 'Independence is respected'],
    leadershipStyle: 'A servant leader who quietly shows direction and meaning and encourages people’s growth. Exercises mysterious and inspiring leadership.',
    growthTips: ['Verbalize and share signs of overload', 'Seek external feedback at 60% completion', 'Take physical rest on a planned basis', 'Hold realistic expectations', 'Practice drawing boundaries'],
    compatibility: { excellent: ['ENFP', 'ENTP', 'INTJ'], good: ['INFP', 'ENFJ', 'INFJ', 'ISFP', 'ENFJ'], challenging: ['ESTP', 'ESTJ', 'ESFP', 'ISTP'] },
    careers: ['Counselor', 'Educational planning', 'UX research', 'Nonprofit work', 'Talent development', 'Editing / writing', 'Psychologist', 'Social worker', 'Writer', 'Religious leader', 'HR consultant', 'Coach', 'Mediator / arbitrator', 'Philosopher', 'Artist', 'Researcher', 'Programmer (independent)', 'Occult-related'],
    unsuitableCareers: ['Sales roles', 'Telemarketing', 'Cold calling', 'General clerical work', 'Data entry', 'Accounting', 'Factory line staff', 'Restaurant manager', 'Customer service (overcrowded environment)', 'Emergency medical technician', 'Upper management', 'Highly competitive professions', 'Monotonous routine work', 'Environments evaluated by numbers', 'Jobs requiring snap judgments', 'Environments with frequent conflict or strong assertions'],
    careerReasons: {
      why: 'INFJ excels in fields that understand people’s inner lives and support their growth, leveraging deep insight and empathy.',
      strengths: ['Can identify essential issues and propose solutions', 'Builds trust through deep one-on-one dialogue', 'Guides change in people and organizations from a long-term perspective']
    },
    pairHighlights: [
      {
        partner: 'ENFP',
        title: 'INFJ × ENFP — A Deep Bond Like Soulmates',
        description: 'INFJ provides deep insight and stability, while ENFP brings creative energy and passion. In romance, emotional resonance and rich conversation arise easily; in friendship and at work, they demonstrate complementary strengths. Only attention to execution details and deadline management is needed.'
      },
      {
        partner: 'ENTP',
        title: 'INFJ × ENTP — The Chemistry of Intuition and Innovation',
        description: 'Deep insight and multi-angle thinking merge to create innovative ideas. In love, intellectual stimulation and emotional depth coexist; at work, they achieve a perfect balance of strategy formulation and execution. Respecting differences in processing speed is important.'
      }
    ],
    loveTendencies: {
      approach: 'An introverted romantic who seeks quiet devotion and a deep spiritual connection.',
      strengths: ['Carefully reads and supports a partner’s emotions', 'Takes long-term relationship building seriously', 'Cultivates intimacy through meaningful conversation'],
      challenges: ['Holds feelings in too much and becomes exhausted', 'Easily disappointed by the gap between ideals and reality', 'Blurred boundaries can lead to self-sacrifice'],
      advice: ['Put your fatigue and anxiety into words candidly', 'Accept the partner as they are now, not just an ideal image', 'Set aside time to regularly confirm shared values'],
      idealPartnerTraits: ['Someone who values shared values', 'Someone who can verbalize feelings and talk things through', 'Someone who respects quiet time']
    },
    stressResponse: {
      signs: ['Energy runs out and contact suddenly decreases', 'Ignores bodily sensations and finds it hard to feel tired', 'Perfectionism intensifies and self-criticism becomes severe'],
      triggers: ['Sudden policy changes or clashes of values', 'Situations where they must keep absorbing others’ emotions', 'Pressure without clear measures of success'],
      copingStrategies: ['Reflect in a quiet place to organize feelings', 'Talk to a trusted person who listens with reassurance', 'Restore sensation through light stretching or a warm bath'],
      avoid: ['Taking on even deeper consultations while exhausted', 'Continuing to put their own needs last', 'Suppressing feelings and acting only on appearances']
    },
    communicationStyle: {
      strengths: ['Chooses words while sensing the emotional background of others', 'Turns purpose and vision into an easy-to-understand story', 'Listens attentively and provides reassurance'],
      challenges: ['Poor at stating their true feelings directly', 'Avoids conflict so much that requests become vague', 'Long stretches of small talk drain energy'],
      tipsForOthers: ['Give them time to gather their thoughts before asking questions', 'Advance the discussion while confirming values and meaning', 'Keep a quiet tone and share a sense of reassurance'],
      tipsForSelf: ['Do not fear candid feedback; receive it and organize it', 'Try leading with the conclusion briefly when needed', 'Watch your energy level and adjust conversation time']
    },
    teamRole: {
      preferredRoles: ['Vision design and setting direction', 'Member growth support and mentoring', 'Research and storytelling that leverage insight'],
      collaborationTips: ['Visualize tasks in a shared note and check progress', 'Combine a follow-up role with an execution role to complement results', 'Set aside time to regularly reconfirm the meaning of the mission'],
      leadershipNotes: ['A servant leader who organizes situations with quiet passion', 'Give deep feedback after building trust']
    },
    famousPeople: {
      real: ['Audrey Hepburn', 'Martin Luther King Jr.', 'Hayao Miyazaki'],
      fictional: ['Gandalf from "The Lord of the Rings"', 'Albus Dumbledore from "Harry Potter"', 'Armin Arlert from "Attack on Titan"']
    },
    subtypes: {
      assertive: 'INFJ-A (Assertive): Confident, highly resistant to stress, and able to behave in a relaxed manner. They actively cope with stress and excel in leadership and communication. They remain confident under pressure and can give those around them peace of mind.',
      turbulent: 'INFJ-T (Turbulent): Sensitive to stressors, expressing deep introspection and a longing for meaning. Under stress they tend to process things internally, are easily concerned about others’ evaluations, and feel stress readily. They may doubt their own abilities and need more self-affirmation.'
    },
  jpPercentage: 6.79,
  globalPercentage: 1,
  percentage: '6.79%'
  },
  ISTJ: {
    name: 'Logistician',
    category: 'Sentinel',
    description: 'A practical, sincere, reliable, and stability-oriented administrative coordinator type. Values order and fulfilling responsibilities.',
    traits: ['Meticulous', 'Realistic', 'Responsible', 'Values order', 'Persistent', 'Cautious'],
    strengths: ['Reliability', 'Following procedures', 'Risk management', 'Maintaining quality', 'Long-term stable operation'],
    weaknesses: ['Lack of flexibility', 'Resistance to change', 'Undervaluing innovation', 'Reserved emotional expression', 'Excessive self-criticism'],
    cognitiveFunctions: {
      dominant: 'Introverted Sensing (Si) — Refers to past experience and accumulated standards',
      auxiliary: 'Extraverted Thinking (Te) — Structures procedures and efficiency',
      tertiary: 'Introverted Feeling (Fi) — Quietly maintains inner value standards',
      inferior: 'Extraverted Intuition (Ne) — Tends to feel anxious exploring unknown possibilities'
    },
    workEnvironment: ['Clear roles', 'Stable processes', 'Concrete expectations', 'Few immediate changes'],
    leadershipStyle: 'A managerial type who upholds order and procedures and builds trust through stable operation.',
    growthTips: ['Try adopting change in stages', 'Value progress over perfection', 'Verbalize and share your values'],
    compatibility: { excellent: ['ESFP', 'ISFP', 'ESTP'], good: ['ISTP', 'ISFJ', 'ESTJ', 'INFP'], challenging: ['ENFP', 'ENTP', 'INTJ', 'INFJ'] },
    careers: ['Quality control', 'Accounting', 'Operations manager', 'Administrative affairs', 'Supply chain', 'Audit'],
    careerReasons: {
      why: 'ISTJ builds trust in fields that require stable operations and quality management, leveraging meticulousness and a sense of responsibility.',
      strengths: ['Can follow procedures and maintain quality', 'Predicts and prevents risks', 'Delivers stable results over the long term']
    },
    pairHighlights: [
      {
        partner: 'ESFP',
        title: 'ISTJ × ESFP — A Perfect Balance of Stability and Vitality',
        description: 'ISTJ’s stability and ESFP’s vitality combine to achieve a balance between practical work and human relationships. In love, they enjoy each other’s differences; at work, they balance planning and flexibility. Respecting each other’s pace is important.'
      },
      {
        partner: 'ESFJ',
        title: 'ISTJ × ESFJ — Steadfast Allies in Reality',
        description: 'Both share practical values and a sense of responsibility, building a pragmatic and stable relationship in romance, friendship, and work alike. ESFJ handles external coordination while ISTJ manages planning and quality behind the scenes, producing high reliability.'
      }
    ],
    loveTendencies: {
      approach: 'A steady style that builds trust through sincere, consistent actions and protects the relationship with a sense of responsibility.',
      strengths: ['Keeps promises and time commitments, providing reassurance', 'Organizes the foundations of daily life with practical support', 'Can plan for a family from a long-term perspective'],
      challenges: ['Expresses emotions little and is easily misunderstood', 'Tends to show resistance to change', 'Takes criticism personally and becomes self-critical'],
      advice: ['Express gratitude and affection in words and actions', 'Practice gradually getting used to small changes', 'Respect the partner’s freedom and stay flexible'],
      idealPartnerTraits: ['Someone sincere and trustworthy', 'Someone who wants a stable life', 'Someone who talks things through persistently']
    },
    stressResponse: {
      signs: ['Clings excessively to rules and details', 'Loses flexibility and becomes critical', 'Physical symptoms such as stomach upset or stiff shoulders appear'],
      triggers: ['Sudden policy changes or vague instructions', 'Situations where past accumulated work is denied', 'Being forced into inefficient processes'],
      copingStrategies: ['Rebuild a step-by-step plan with a trusted person', 'Organize achievements and facts to regain reassurance', 'Build habits of moving the body and relaxing'],
      avoid: ['Carrying everything alone', 'Continuing to direct critical words at themselves', 'Cutting rest and continuing to work']
    },
    communicationStyle: {
      strengths: ['Gives clear, concrete instructions and shares information well', 'Persuasive based on facts and data', 'Builds trust through careful word choice'],
      challenges: ['Little emotional follow-up makes them seem cold', 'Becomes immediately skeptical of new ideas', 'Keeps opinions inside instead of asserting them'],
      tipsForOthers: ['Prepare fact-based explanations', 'Show the benefits of change step by step', 'Add words of gratitude and trust'],
      tipsForSelf: ['Add feeling before stating an opinion', 'Ask more questions to confirm the other’s intent', 'Practice rephrasing into softer expressions']
    },
    teamRole: {
      preferredRoles: ['Quality control and risk management', 'Organizing business processes', 'Records and document management'],
      collaborationTips: ['Explain changes in advance and introduce them gradually', 'Share success stories to increase reassurance', 'Visualize results to maintain motivation'],
      leadershipNotes: ['A stable leader who supports team trust through steady operation', 'Protects quality with clear rules and procedures']
    },
    famousPeople: {
      real: ['George Washington', 'Jeff Bezos', 'Konosuke Matsushita'],
      fictional: ['Mikasa Ackerman from "Attack on Titan"', 'Giyu Tomioka from "Demon Slayer"', 'Juzo Megure from "Detective Conan"']
    },
  jpPercentage: 3.57,
  globalPercentage: 13,
  percentage: '3.57%'
  },
  ISFJ: {
    name: 'Defender',
    category: 'Sentinel',
    description: 'A gentle, devoted, supportive protector. Diligent and strongly responsible, they support those around them with attention to detail and steady support. Highly analytical, they are a delicate, compassionate pacifist.',
    traits: ['Devoted', 'Pacifist', 'Planful', 'Good-natured', 'Diligent', 'Strong sense of responsibility', 'Capable and analytical', 'Delicate', 'Compassionate', 'Modest', 'Good with people'],
    strengths: ['Attention to detail', 'Continuous support', 'Stable operation', 'Building trust', 'Practical judgment', 'High analytical ability', 'Planfulness', 'Sincerity and perseverance', 'Organizational skill', 'Good memory'],
    weaknesses: ['Lack of self-assertion', 'Excessive self-sacrifice', 'Stress from change', 'Internalizing criticism', 'Putting own priorities last', 'Sacrificing themselves and being taken advantage of'],
    cognitiveFunctions: {
      dominant: 'Introverted Sensing (Si) — Stable frames of reference and preservation of past experience',
      auxiliary: 'Extraverted Feeling (Fe) — Values others’ needs and harmony',
      tertiary: 'Introverted Thinking (Ti) — Understands the structure behind things',
      inferior: 'Extraverted Intuition (Ne) — Uncertain change is taxing'
    },
    workEnvironment: ['Harmonious', 'Clear expectations', 'Support is appreciated', 'Few sudden changes', 'A cooperative team', 'Sincerity is valued'],
    leadershipStyle: 'A servant leader who quietly provides support and stability and draws out results through coordination.',
    growthTips: ['State your boundaries explicitly', 'Practice saying “not right now”', 'Make your achievements visible', 'Actively communicate your opinions', 'Aim for 80 points instead of perfection'],
    compatibility: { excellent: ['ENTJ', 'INTJ', 'ESFP'], good: ['ENFJ', 'INFJ', 'INTP', 'ISFP', 'ESFJ', 'ISTJ', 'INFP'], challenging: ['ENTP', 'ESFJ', 'ISTP'] },
    careers: ['Medical administration', 'Nurse', 'Nursing assistant', 'Educational support', 'Teacher', 'Customer success', 'HR support', 'Social worker', 'Dietitian', 'Therapist', 'Curator', 'Accounting', 'Clerical work', 'Librarian', 'Civil servant', 'Caregiver', 'Document management'],
    unsuitableCareers: ['Restaurant staff', 'Entrepreneur', 'Executive', 'Salesperson', 'Retail staff', 'Entertainment industry', 'Announcer', 'Jobs in highly competitive environments', 'Jobs where one is constantly in the spotlight'],
    careerReasons: {
      why: 'ISFJ shines in fields that support people and provide stable services, leveraging devotion and meticulous care.',
      strengths: ['Can anticipate and sense others’ needs', 'Provides high-quality support continuously', 'Creates a harmonious environment and builds trust']
    },
    pairHighlights: [
      {
        partner: 'ENTJ',
        title: 'ISFJ × ENTJ — A Powerful Tag Team of Support and Execution',
        description: 'ISFJ’s devoted support and ENTJ’s execution ability merge into a pairing capable of achieving major goals. In love, they respect each other’s roles; at work, they achieve a perfect balance of leadership and support. Expressing gratitude is important.'
      },
      {
        partner: 'ESFP',
        title: 'ISFJ × ESFP — Harmony of Stability and Vitality',
        description: 'ISFJ’s stability and ESFP’s vitality combine to build a warm, enjoyable relationship. In love, they complement each other; at work, they balance practical ability and interpersonal skills. Respecting each other’s pace is key.'
      }
    ],
    loveTendencies: {
      approach: 'A home-oriented romantic style that supports others with compassion and devotion and values a stable daily life. They tend to be passive and rarely approach others first, but they think seriously about relationships and act cautiously. They prefer giving over being served, and relationships tend to last relatively long.',
      strengths: ['Provides reassurance through small acts of care', 'Remembers a partner’s preferences and schedule and supports them', 'Keeps promises and accumulates trust', 'Supports as a devoted partner', 'Builds a homey, stable relationship'],
      challenges: ['Cannot say “no” and accumulates fatigue', 'Feels criticism as personal rejection', 'Endures without asserting their own wishes', 'Sacrifices themselves and is easily taken advantage of'],
      advice: ['Put your limits into words and share them', 'Recognize your own worth even without gratitude', 'Choose requests within what you can handle', 'Communicate your feelings honestly too', 'Draw boundaries so you do not sacrifice too much'],
      idealPartnerTraits: ['Someone who expresses gratitude in words', 'Someone who wants to share a stable life', 'Someone kind who respects boundaries', 'Someone who takes the lead', 'Someone who understands their delicate side']
    },
    stressResponse: {
      signs: ['Health easily deteriorates', 'Holds emotions inside and becomes tearful', 'Perfectionism intensifies and they criticize themselves'],
      triggers: ['Sudden changes or uncertainty continues', 'Efforts go unrecognized and are taken for granted', 'Conflict or confrontation drags on'],
      copingStrategies: ['Confide feelings to a trusted person', 'Build rest and hobby time into the schedule', 'Review priorities and let go of what can be released'],
      avoid: ['Trying to get through with a smile even when exhausted', 'Believing that they alone are at fault', 'Postponing sleep and meals']
    },
    communicationStyle: {
      strengths: ['Uses gentle words attuned to others’ feelings', 'Builds trust through polite explanations', 'Strong listening skills that draw out the other’s true feelings'],
      challenges: ['Does not speak up even when they have an opinion', 'Stays silent to avoid conflict', 'Holds in negative emotions'],
      tipsForOthers: ['Express gratitude, then share specific requests', 'Take time to create a reassuring atmosphere', 'Put recognition of their care into words'],
      tipsForSelf: ['Practice expressing feelings with “I” messages', 'Ask for time to consider before accepting requests', 'Write down dissatisfactions and worries to organize them']
    },
    teamRole: {
      preferredRoles: ['Support work and customer service', 'Document organization and administrative management', 'New employee training and onboarding', 'Organizational coordination', 'Quality control and maintenance'],
      collaborationTips: ['Clearly share task priorities', 'Create a culture where help can be requested without overexertion', 'Visualize results and express gratitude', 'Find fulfillment in supporting the leader', 'Strive for harmony-oriented team management'],
      leadershipNotes: ['A leader who maintains the team’s reassurance through quiet support', 'Supports stable operation with attention to detail', 'Pairs well with ENTJ, ENFJ, and INFJ types', 'Finds value in supporting leaders behind the scenes']
    },
    famousPeople: {
      real: ['Taylor Swift', 'Kate Middleton', 'Yui Aragaki'],
      fictional: ['Tony Tony Chopper from "One Piece"', 'Molly Weasley from "Harry Potter"', 'Satsuki Kusakabe from "My Neighbor Totoro"']
    },
    subtypes: {
      assertive: 'ISFJ-A (Assertive): Confident in their abilities and judgment, with emotional stability. They do not place much importance on others’ approval, often act according to their own standards, and can adapt flexibly to change and new environments. They can also tell others what they believe is good for them.',
      turbulent: 'ISFJ-T (Turbulent): Sensitive to emotional fluctuations and often prone to anxiety and worry. Because they fundamentally prioritize others, they are always attentive to those around them. They are sensitive to change and easily feel anxious about new environments and unknown situations. They are also modest and cautious in asserting themselves.'
    },
  jpPercentage: 6.81,
  globalPercentage: 13,
  percentage: '6.81%'
  },
  ESTJ: {
    name: 'Executive',
    category: 'Sentinel',
    description: 'A hands-on leadership type skilled at organizing and driving execution. Emphasizes procedure-building and fulfilling responsibilities to deliver results. With the principle “Good order is the foundation of all things,” they excel at completing tasks and leading organizations and teams. They value the sense of accomplishment that comes from getting things done and are diligent, serious, and strongly responsible.',
    traits: ['Execution ability', 'Organizational skill', 'Clear assertions', 'Responsibility', 'Structuring', 'Reality-oriented', 'Meticulous', 'Diligent', 'Serious', 'Values achievement', 'Loves order', 'Decisive'],
    strengths: ['On-the-ground leadership', 'Speed of judgment', 'Process building', 'Continuous improvement', 'Pressure tolerance', 'Keeping promises', 'Strong organizational ability', 'Managerial talent', 'Risk management', 'Efficient decision-making'],
    weaknesses: ['Lack of flexibility', 'Insufficient emotional consideration', 'Slow to delegate authority', 'Hasty judgments', 'Neglecting others’ inner lives', 'Resistance to change', 'Perfectionism', 'Becoming critical', 'Strong self-assertion'],
    cognitiveFunctions: {
      dominant: 'Extraverted Thinking (Te) — Structures with an emphasis on efficiency and results',
      auxiliary: 'Introverted Sensing (Si) — Refers to track records and standard procedures',
      tertiary: 'Extraverted Intuition (Ne) — Explores alternatives when needed',
      inferior: 'Introverted Feeling (Fi) — Poor at handling personal emotions'
    },
    workEnvironment: ['Clear KPIs', 'Organized chain of command', 'Rapid decisions', 'Clear roles and responsibilities', 'A structured environment', 'Clear goals', 'An orderly organization', 'A practical atmosphere'],
    leadershipStyle: 'A practical, commanding type who focuses on results, clarifies roles, and manages achievement. A general-manager-style leader who drives the organization.',
    growthTips: ['Practice empathic feedback', 'Make a delegation list', 'Build the habit of pausing before rushing', 'Consider others’ feelings too', 'Practice being flexible'],
    compatibility: { excellent: ['ISFP', 'INFP', 'ESFP'], good: ['ISTJ', 'ESTP', 'ENTJ', 'ENFJ', 'ESFJ'], challenging: ['INTP', 'ENFP', 'INFJ', 'INTJ'] },
    careers: ['Operations management', 'Project manager', 'Public administration', 'Head of sales', 'Logistics management', 'Store management', 'General manager', 'Department manager', 'Police officer', 'Military officer', 'Judge', 'Management consultant', 'HR manager', 'Banker', 'Accountant', 'Administrative officer', 'Construction management', 'Hotel manager'],
    unsuitableCareers: ['Writer / copywriter', 'Artist / painter', 'Designer', 'Musician', 'Photographer', 'Data entry clerk', 'Assembly line work', 'Simple assembly tasks', 'Psychological counselor', 'Social worker', 'Therapist', 'Freelancer (no structure)', 'Research roles with high uncertainty', 'Speculative trader', 'Early-stage startup'],
    loveTendencies: {
      approach: 'A dependable partner who prioritizes stability and trust and builds the relationship while sharing realistic plans.',
      strengths: ['Keeps promises and supports with responsibility', 'Organizes the foundations of daily life and provides reassurance', 'Addresses problems quickly'],
      challenges: ['Insufficient emotional expression makes them seem cold', 'Cannot wait for the partner’s pace and rushes them', 'Tends to impose their own correctness'],
      advice: ['Be mindful of words of gratitude and physical affection', 'Check the partner’s feelings before judging', 'Show a willingness to explore together even without perfection'],
      idealPartnerTraits: ['Someone who expresses feelings candidly', 'Someone who wants both planning and flexibility', 'Someone who can share long-term goals']
    },
    stressResponse: {
      signs: ['Voice grows stronger and they keep giving instructions', 'Becomes short-tempered and critical', 'Prioritizes work over rest and accumulates fatigue'],
      triggers: ['Irresponsible behavior or vague instructions', 'Chaos arising outside their control', 'Direction being decided purely on emotion'],
      copingStrategies: ['Delegate tasks to trusted members', 'Organize the situation with objective data', 'Consciously plan rest and hobby time'],
      avoid: ['Continuing to apply pressure with harsh words', 'Not trusting others and carrying everything alone', 'Continuing to see self-sacrifice as a virtue']
    },
    communicationStyle: {
      strengths: ['Gives clear, concrete instructions', 'Reaches conclusions quickly in results-oriented discussions', 'Fast situational judgment and decision-making'],
      challenges: ['Insufficient emotional consideration', 'Interrupts others', 'Poor at soft phrasing'],
      tipsForOthers: ['Speak with key points and data organized', 'Offer opinions with constructive improvement ideas', 'Share intentions directly'],
      tipsForSelf: ['Listen to others’ opinions to the end', 'Add a word of empathy or gratitude', 'Do not rush to judgment; deepen understanding with questions']
    },
    teamRole: {
      preferredRoles: ['Directing business operations', 'Process design and improvement', 'Numerical management and KPI operation'],
      collaborationTips: ['Visualize tasks and clarify areas of responsibility', 'Understand members’ strengths and assign the right people to the right roles', 'Regularly provide a space for flexible exchange of views'],
      leadershipNotes: ['An authority-type leader who drives the team with high execution ability', 'Balancing results and people builds long-term trust']
    },
    famousPeople: {
      real: ['Michelle Obama', 'Marie Kondo', 'Yoko Shibata'],
      fictional: ['Roy Mustang from "Fullmetal Alchemist"', 'Kento Nanami from "Jujutsu Kaisen"', 'Piccolo from "Dragon Ball"']
    },
    subtypes: {
      assertive: 'ESTJ-A (Assertive): Full of confidence, with conviction in their abilities and judgment. They are highly resistant to pressure and provide stability when leading. With fewer emotional ups and downs, they can deliver consistent performance.',
      turbulent: 'ESTJ-T (Turbulent): Strongly perfectionistic and self-conscious. They are prone to stress and tend to fear failure. They may care too much about others’ evaluations, and their self-esteem can fluctuate. Balanced leadership is important.'
    },
  jpPercentage: 3.38,
  globalPercentage: 11,
  percentage: '3.38%'
  },
  ESFJ: {
    name: 'Consul',
    category: 'Sentinel',
    description: 'A community organizer skilled at social coordination and support. Bridges the maintenance of relationships and the execution of practical work.',
    traits: ['Sociable', 'Cooperative', 'Considerate', 'Practical', 'Order-oriented', 'Supportive'],
    strengths: ['Adjusting the mood of a room', 'Building trust', 'Concrete support', 'Continuous execution', 'Caring for people'],
    weaknesses: ['Dependence on external approval', 'Excessive conflict avoidance', 'Excessive self-sacrifice', 'Sensitivity to criticism', 'Difficulty managing boundaries'],
    cognitiveFunctions: {
      dominant: 'Extraverted Feeling (Fe) — Values harmony and group norms',
      auxiliary: 'Introverted Sensing (Si) — Refers to past success patterns',
      tertiary: 'Extraverted Intuition (Ne) — Generates alternatives',
      inferior: 'Introverted Thinking (Ti) — Logical decomposition is a source of fatigue'
    },
    workEnvironment: ['Many opportunities to interact with people', 'Clear roles', 'Gratitude is visible', 'A stable rhythm'],
    leadershipStyle: 'A relationship-driven type who cycles coordination, support, and recognition to maintain team morale.',
    growthTips: ['Practice saying no', 'Secure time for reflection', 'Separate criticism into facts and feelings and organize them'],
    compatibility: { excellent: ['ISFP', 'ISTP', 'INFP'], good: ['ESFP', 'ISTJ', 'ENFJ', 'ISFJ'], challenging: ['INTP', 'ENTP', 'INTJ', 'ENTJ'] },
    careers: ['HR', 'Customer success', 'Event management', 'Educational support', 'Medical coordination', 'Community manager'],
    loveTendencies: {
      approach: 'A hospitality-focused romantic style that anticipates and meets a partner’s needs and creates a warm, home-like space.',
      strengths: ['Expresses love with emotionally rich gestures', 'Involves family and friends and expands the relationship', 'Values anniversaries and surprises'],
      challenges: ['Self-esteem wavers depending on the partner’s feelings', 'Avoids conflict and accumulates dissatisfaction', 'Cannot secure personal time and becomes drained'],
      advice: ['Set clear boundaries when necessary', 'Secure reflection time to organize emotions', 'Practice recognizing your own worth even without gratitude'],
      idealPartnerTraits: ['Someone who expresses gratitude in words', 'Someone who enjoys social activities', 'Someone who can talk things through at a reassuring pace']
    },
    stressResponse: {
      signs: ['Tries to keep smiling and fatigue accumulates', 'Emotions suddenly erupt', 'Health easily deteriorates'],
      triggers: ['No gratitude or recognition', 'Conflict cannot be avoided and continues', 'Roles are unclear and responsibility is pushed onto them'],
      copingStrategies: ['Talk honestly to a trusted friend', 'Organize the to-do list and review priorities', 'Put rest and hobby time on the schedule'],
      avoid: ['Forcing themselves to keep smiling', 'Continuing to feel that they alone are at fault', 'Carrying everything alone and going silent']
    },
    communicationStyle: {
      strengths: ['Gentle communication tailored to the other’s situation', 'Keeps the team atmosphere bright', 'Good at concrete instructions and coordination'],
      challenges: ['Becomes emotional when criticized', 'Swallows their true feelings', 'Gets exhausted by logical debate'],
      tipsForOthers: ['Express gratitude first, then discuss the issue', 'Separate facts from feelings and explain carefully', 'Give proposal-style feedback rather than negation'],
      tipsForSelf: ['Calm emotions before organizing the facts', 'State your opinion, even briefly', 'Treat criticism as feedback on behavior, not on character']
    },
    teamRole: {
      preferredRoles: ['Customer support and hospitality', 'Event management and coordination', 'Mentoring and care within the team'],
      collaborationTips: ['Clarify expected roles to provide reassurance', 'Visualize results and contributions and express gratitude', 'Regularly set aside time for casual conversation and care'],
      leadershipNotes: ['A support-oriented leader who values relationships and lifts team morale', 'Earns trust through fair consideration and practical ability']
    },
    famousPeople: {
      real: ['Jennifer Lopez', 'Ed Sheeran', 'Yumiko Udo'],
      fictional: ['Sonoko Suzuki from "Detective Conan"', 'Shizuka from "Doraemon"', 'Historia Reiss from "Attack on Titan"']
    },
  jpPercentage: 6.75,
  globalPercentage: 12,
  percentage: '6.75%'
  },
  ISTP: {
    name: 'Virtuoso',
    category: 'Explorer',
    description: 'An adaptable troubleshooter who combines analysis and practice to quietly dismantle and optimize problems.',
    traits: ['Calm', 'Experimental', 'Practice-oriented', 'Observant', 'Flexible', 'Technical curiosity'],
    strengths: ['Decomposing problems', 'Real-time adaptation', 'Composure in crisis', 'Tool use', 'Cost-efficiency judgment'],
    weaknesses: ['Neglecting long-term plans', 'Little emotional sharing', 'Poor at ongoing management', 'Lack of consistency', 'Focusing only on interests'],
    cognitiveFunctions: {
      dominant: 'Introverted Thinking (Ti) — Logical consistency of structures and mechanisms',
      auxiliary: 'Extraverted Sensing (Se) — Immediate processing of sensory information',
      tertiary: 'Introverted Intuition (Ni) — Reinforces fragmentary insights',
      inferior: 'Extraverted Feeling (Fe) — Emotional consideration and expressing empathy are challenges'
    },
    workEnvironment: ['A workplace with discretion', 'Implementation and verification cycles', 'Few excessive meetings', 'Visible results'],
    leadershipStyle: 'A practical support type who contributes through technical judgment when needed. Dislikes commanding constantly.',
    growthTips: ['Build the habit of explicitly notifying completion', 'Automate small routines', 'Add a brief emotional note to feedback'],
    compatibility: { excellent: ['ESFJ', 'ENFJ', 'ISFJ'], good: ['ISTJ', 'ESTP', 'ISFP', 'ESTJ'], challenging: ['INFJ', 'ENFP', 'INTJ', 'ENTJ'] },
    careers: ['Field engineer', 'Infrastructure operations', 'Mechanical design', 'Security analysis', 'Repair specialist', 'QA engineer'],
    loveTendencies: {
      approach: 'A style that shows trust through actions and builds a free, practical relationship while avoiding excessive interference.',
      strengths: ['Can respond calmly when problems arise', 'Respects the partner’s freedom and privacy', 'Shows love through practical support rather than surprises'],
      challenges: ['Poor at conveying feelings through words or expressions', 'Tends to proceed without sharing long-term plans', 'When interests shift, they can appear less attentive'],
      advice: ['Build the habit of expressing feelings in words, even briefly', 'Regularly discuss future plans', 'Show that you are there when the partner is anxious'],
      idealPartnerTraits: ['Someone independent who respects freedom', 'Someone who expresses feelings calmly', 'Someone who enjoys activities together']
    },
    stressResponse: {
      signs: ['Act impulsively seeking stimulation', 'Avoids contact with people and goes silent', 'Ignores physical fatigue or malaise'],
      triggers: ['Excessive monitoring or detailed instructions', 'Emotional conflict or being blamed', 'An environment where free trial and error is impossible'],
      copingStrategies: ['Refresh by moving the body even briefly', 'Finish small tasks to gain a sense of accomplishment', 'Briefly share the situation with a trusted person'],
      avoid: ['Releasing stress through dangerous stimulation', 'Withdrawing without putting dissatisfaction into words', 'Neglecting meals and sleep']
    },
    communicationStyle: {
      strengths: ['Gives concise, fact-based explanations', 'Offers a calm, objective perspective', 'Gives accurate instructions in crisis situations'],
      challenges: ['Tends to lack emotional support', 'Speaks less when they see no need', 'Words are so brief they cause misunderstanding'],
      tipsForOthers: ['Communicate key points concisely', 'Show respect for freedom and discretion', 'Do not press too hard; draw out information with questions'],
      tipsForSelf: ['Confirm the other’s feelings in words', 'When asked to do something, reply with a deadline', 'Build systems to keep going even when interest fades']
    },
    teamRole: {
      preferredRoles: ['Rapid troubleshooting', 'On-site technical support', 'Prototype validation'],
      collaborationTips: ['Set up a way to share results and show progress', 'Keep rules to a minimum and preserve flexibility', 'Assign tasks with visible outcomes'],
      leadershipNotes: ['A hands-on leader who is relied on for practical matters', 'Excels in environments where they can act freely in normal times']
    },
    famousPeople: {
      real: ['Bear Grylls', 'Clint Eastwood', 'Issey Takahashi'],
      fictional: ['Shuichi Akai from "Detective Conan"', 'Batou from "Ghost in the Shell"', 'Dominic Toretto from "The Fast and the Furious"']
    },
  jpPercentage: 2.87,
  globalPercentage: 5,
  percentage: '2.87%'
  },
  ISFP: {
    name: 'Adventurer',
    category: 'Explorer',
    description: 'A flexible expresser with quiet sensitivity and sensory creativity. Values aesthetics and harmony. A type that dives into unknown worlds without hesitation, possessing rich sensitivity and a unique creative perspective. With a flexible, free heart, they excel at adapting to their surroundings. They enjoy new experiences and change, and are pacifists who dislike conflict.',
    traits: ['Delicate', 'Flexible', 'Aesthetic eye', 'Quiet passion', 'Freedom-oriented', 'Observant', 'Rich sensitivity', 'Creative', 'Highly adaptable', 'Pacifist', 'Fearless', 'Enjoys new experiences'],
    strengths: ['Easing situations', 'Sensory expression', 'Adaptability', 'Accepting others', 'Calmness that does not overreact', 'Unique aesthetic sense', 'Empathy', 'Flexibility', 'Ability to match others', 'Creative problem-solving'],
    weaknesses: ['Weak future planning', 'Lack of self-assertion', 'Slow decision-making', 'Procrastination to avoid discomfort', 'Poor at ongoing management', 'Sensitive to criticism', 'Dislikes rules and strict schedules', 'Dislikes competition'],
    cognitiveFunctions: {
      dominant: 'Introverted Feeling (Fi) — Inner consistency of personal values',
      auxiliary: 'Extraverted Sensing (Se) — Immersion in sensory experience',
      tertiary: 'Introverted Intuition (Ni) — Intermittent insight into underlying meaning',
      inferior: 'Extraverted Thinking (Te) — External structuring and efficiency management are taxing'
    },
    workEnvironment: ['Not overly competitive', 'Creativity is respected', 'Quiet work time', 'Values are respected', 'Free thinking can be used', 'Not a strict schedule', 'Can work at one’s own pace'],
    leadershipStyle: 'A quiet coordinating type who soothes the atmosphere and supports others rather than directing. Highly flexible, they support the team while maintaining harmony.',
    growthTips: ['Set small deadlines', 'Practice stating yes/no clearly', 'Write values and priorities on paper', 'Actively communicate your opinions', 'Be a little more mindful of future plans'],
    compatibility: { excellent: ['ENFJ', 'ESFJ', 'ESTJ'], good: ['ISFJ', 'ISTJ', 'INFP', 'ENFP', 'ESFP'], challenging: ['ENTP', 'ENTJ', 'INTP', 'INTJ'] },
    careers: ['Designer', 'Craft production', 'Photography / video', 'Physical therapy', 'Care support', 'Food creator', 'Illustrator', 'Photographer', 'Artist', 'Freelancer', 'Art-related', 'Handicrafts / artisan', 'Barber', 'Hairdresser', 'Makeup artist', 'Interior coordinator', 'Fashion designer'],
    unsuitableCareers: ['Highly competitive sales roles (corporate sales, phone sales)', 'Project manager', 'Management positions', 'Lawyer', 'Prosecutor', 'Judge', 'Police officer', 'Firefighter', 'Accounting / bookkeeping', 'Financial analysis', 'Business analysis', 'Factory assembly line work', 'Data-analysis-centered work', 'Strict rule-bound environments', 'Work where long-term planning is emphasized'],
    loveTendencies: {
      approach: 'A gentle romantic style that cultivates intimacy through quiet kindness and shared sensory experiences. A pacifist who dislikes conflict and values free thinking and sensibility. Highly flexible and able to adapt to the partner.',
      strengths: ['Sensitive to the partner’s feelings and empathetically supportive', 'Shares sensory pleasures such as good food and art', 'Respects and accepts the partner’s individuality', 'Highly flexible and keeps the relationship smooth', 'Offers enjoyment through creative surprises'],
      challenges: ['Endures without expressing their own wishes', 'Avoids conflict and creates distance', 'Postpones future planning', 'Nods along without stating their opinion'],
      advice: ['Practice expressing your will starting with small requests', 'Share anxiety in a timely way instead of holding it in', 'Set aside time to paint a concrete shared vision of the future', 'Express your feelings honestly too'],
      idealPartnerTraits: ['Someone kind who respects emotional expression', 'Someone who understands a free pace', 'Someone who enjoys sensory experiences such as art and nature', 'Someone who loves peace']
    },
    stressResponse: {
      signs: ['Quietly withdraws and immerses in creative work or escapism', 'Emotions explode over small things', 'Routines collapse and daily life becomes irregular'],
      triggers: ['Excessive criticism or rejection', 'An environment where freedom is restricted', 'Tension in relationships where feelings cannot be expressed'],
      copingStrategies: ['Restore the senses through nature or music', 'Share feelings with a trusted person', 'Finish small tasks to boost self-efficacy'],
      avoid: ['Continuing to postpone unpleasant things', 'Enduring repeatedly and then suddenly leaving', 'Letting daily habits fall apart']
    },
    communicationStyle: {
      strengths: ['Provides reassurance with a calm tone', 'Can convey feelings through nonverbal cues', 'Listens acceptingly without criticizing'],
      challenges: ['Nods along without stating their opinion', 'Gets overwhelmed by sudden debate or decisions', 'Goes silent suddenly when feelings accumulate'],
      tipsForOthers: ['Talk slowly in a place where they feel safe', 'Ask gently rather than using forceful words', 'Give empathic feedback rather than negation'],
      tipsForSelf: ['Practice expressing feelings in words or writing', 'Say that you need time to think when necessary', 'Build the habit of answering yes/no clearly']
    },
    teamRole: {
      preferredRoles: ['Creative expression and design', 'Care and support work', 'Fine-tuned on-site coordination'],
      collaborationTips: ['Secure quiet work time', 'Pair affirmation with improvement suggestions in feedback', 'Share goals and deadlines and check in at short intervals'],
      leadershipNotes: ['A support-oriented leader who supports from behind', 'Strong at flexible coordination while preserving harmony']
    },
    famousPeople: {
      real: ['Audrey Hepburn', 'Hikaru Utada', 'Michael Jackson'],
      fictional: ['Mei from "My Neighbor Totoro"', 'Belle from "Beauty and the Beast"', 'Mitsuri Kanroji from "Demon Slayer"']
    },
    subtypes: {
      assertive: 'ISFP-A (Assertive): Low in neuroticism and not easily stressed. They maintain a relatively stable emotional state and are fairly resilient to denial and criticism. They can express their sensitivity confidently and engage in stable creative activity.',
      turbulent: 'ISFP-T (Turbulent): A "turbulent" type high in neuroticism and prone to stress. They readily take in denial and criticism sensitively and tend toward negative thinking. It is important to value their own sensitivity while building stress tolerance.'
    },
  jpPercentage: 6.74,
  globalPercentage: 8,
  percentage: '6.74%'
  },
  ESTP: {
    name: 'Entrepreneur',
    category: 'Explorer',
    description: 'A real-time problem solver who navigates dynamic situations with quick reflexes and observation. Learns through action and experience. Energetic, active, and curious. A practical type that values the present moment, with leadership ability and skill at uniting an organization and making decisions. Highly flexible, able to respond according to the situation, and resilient to change.',
    traits: ['Energetic', 'Bold', 'Realistic', 'Sociable', 'Quick reflexes', 'Opportunity-seeking', 'Intensely curious', 'Leadership ability', 'Flexibility', 'Practical', 'Strong sense of adventure', 'Improvisational', 'Optimistic'],
    strengths: ['Instant judgment', 'Crisis response', 'Skilled negotiator', 'Network building', 'Resource utilization', 'Drive for action', 'Improvisational responsiveness', 'Social skills', 'On-the-spot adaptability', 'Instant problem-solving', 'Presence that energizes'],
    weaknesses: ['Neglecting long-term plans', 'Impulsive', 'Lack of consistency', 'Missed follow-ups on details', 'Underestimating risk', 'Tendency to procrastinate', 'Easily bored', 'Prioritizing action over deep reflection', 'Emotional consideration postponed'],
    cognitiveFunctions: {
      dominant: 'Extraverted Sensing (Se) — Captures present stimuli and opportunities',
      auxiliary: 'Introverted Thinking (Ti) — Rapid logical verification',
      tertiary: 'Extraverted Feeling (Fe) — Adjusts social dynamics',
      inferior: 'Introverted Intuition (Ni) — Reading long-term implications comes late'
    },
    workEnvironment: ['Fast-changing', 'Quick decisions', 'Clear incentives', 'Lots of interpersonal interaction', 'New challenges', 'Teamwork is valued', 'Flexibility is required'],
    leadershipStyle: 'An execution catalyst who stands at the front on the ground and leads with speed. Can exercise leadership and energize the team.',
    growthTips: ['Use a risk-assessment template', 'Do not say yes reflexively; pause for 10 seconds', 'Block follow-up tasks for the next morning', 'Be a little more mindful of long-term plans', 'Build habits for managing commitments and deadlines'],
    compatibility: { excellent: ['ISFJ', 'ISTJ', 'ESFJ'], good: ['ESTJ', 'ENTP', 'ENFP', 'ISTP', 'ESFP'], challenging: ['INFJ', 'INFP', 'INTJ', 'INTP'] },
    careers: ['Sales', 'Event management', 'Trader', 'Crisis response roles', 'Business development', 'Sports-related', 'Police officer', 'Firefighter', 'Paramedic', 'Real estate development', 'Product manager', 'Marketing', 'Sales', 'Diplomat'],
    unsuitableCareers: ['Monotonous routine work', 'Long-term strategic planning roles', 'Data entry / clerical work', 'Research positions', 'Accounting / bookkeeping', 'Librarian', 'Programmer (long hours of sitting)', 'Solitary work environments', 'Strict rule-bound environments', 'Jobs requiring fine-detailed work'],
    loveTendencies: {
      approach: 'A dynamic romantic style that approaches passionately while sharing active experiences and the joy of the moment.',
      strengths: ['Energizes the relationship through action', 'Strong in a crisis and dependable', 'Stimulates with positive energy'],
      challenges: ['Vague long-term plans create anxiety', 'Impulsive words and actions cause trouble', 'Avoids calm emotional sharing'],
      advice: ['Share feelings and a vision for the future in words', 'Build habits to curb high-risk impulses', 'Consciously set aside quiet time'],
      idealPartnerTraits: ['Someone adventurous and flexible', 'Someone who can express feelings candidly', 'Someone who can balance speed and stability']
    },
    stressResponse: {
      signs: ['Seeks excessive stimulation and stays up late or overspends', 'Becomes argumentative or confrontational', 'Concentration scatters and they abandon tasks'],
      triggers: ['Boring, highly constrained environments', 'Being bound by detailed instructions or rules', 'Feelings being suppressed continuously'],
      copingStrategies: ['Release energy through short bursts of exercise', 'List priorities and accumulate small accomplishments', 'Talk through the situation with a trusted person for perspective'],
      avoid: ['Trying to forget stress through high-risk behavior', 'Destroying relationships with emotional impulses', 'Continuing to postpone important tasks']
    },
    communicationStyle: {
      strengths: ['Moves conversations forward with quick decisions', 'Persuades with practical examples', 'Sociable and energizes the room'],
      challenges: ['Tends to interrupt others', 'Attention to detail is hard to maintain', 'Emotional expression is rough and easily misunderstood'],
      tipsForOthers: ['Clearly communicate results and action plans', 'Exchange candid opinions in a friendly way', 'Respect their speed while setting boundaries'],
      tipsForSelf: ['Listen to others to the end', 'Write down necessary information', 'Do not skip sharing feelings']
    },
    teamRole: {
      preferredRoles: ['On-the-spot decision-making', 'Sales, negotiation, and networking', 'Executing action plans'],
      collaborationTips: ['Divide roles with a member who can manage progress', 'Set aside time for risk assessment', 'Regularly review results and issues'],
      leadershipNotes: ['An execution-oriented leader who leads from the front by example', 'Combining momentum with reflection is effective']
    },
    famousPeople: {
      real: ['Bruce Lee', 'Takaaki Ishibashi', 'Cristiano Ronaldo'],
      fictional: ['Kagura from "Gintama"', 'Might Guy from "Naruto"', 'Portgas D. Ace from "One Piece"']
    },
    subtypes: {
      assertive: 'ESTP-A (Assertive): Confident in their abilities and capable of decisive decision-making. They respond calmly to stress and can behave in a relaxed manner. They readily exercise leadership and can act confidently even in difficult situations.',
      turbulent: 'ESTP-T (Turbulent): Prone to feelings of inferiority and needs more time to make decisions. They easily feel anxiety and agitation and tend to care about others’ opinions. They are avoidance-oriented and need training to build stress tolerance.'
    },
  jpPercentage: 2.62,
  globalPercentage: 4,
  percentage: '2.62%'
  },
  ESFP: {
    name: 'Entertainer',
    category: 'Explorer',
    description: 'An expressive experience-sharer who energizes a room with social energy and sensory charm.',
    traits: ['Cheerful', 'Extraverted', 'Flexible', 'Keen senses', 'People-centered', 'Optimistic'],
    strengths: ['Energizing the room', 'Reading the atmosphere', 'Immediate adaptation', 'Encouraging cooperation', 'Enhancing customer experience'],
    weaknesses: ['Difficulty sustaining plans', 'Impulse buying', 'Low tolerance for boredom', 'Lack of long-term perspective', 'Poor at detailed management'],
    cognitiveFunctions: {
      dominant: 'Extraverted Sensing (Se) — Savors sensory stimuli and opportunities',
      auxiliary: 'Introverted Feeling (Fi) — Personal values and sensitivity',
      tertiary: 'Extraverted Thinking (Te) — Structures results when needed',
      inferior: 'Introverted Intuition (Ni) — Long-term direction is postponed'
    },
    workEnvironment: ['Interacting with people', 'Lots of movement', 'Immediate feedback on results', 'Freedom'],
    leadershipStyle: 'An emotion-driven type who leads through motivation and creating atmosphere.',
    growthTips: ['Fix routines in the calendar', 'Review spending logs weekly', 'Write tomorrow’s top three priorities before bed'],
    compatibility: { excellent: ['ISTJ', 'ISFJ', 'ESTJ'], good: ['ESFJ', 'ENFJ', 'ISFP', 'ESTP'], challenging: ['INTP', 'INTJ', 'INFJ', 'ENTJ'] },
    careers: ['Hospitality', 'Sales promotion', 'Performer', 'Tourism / travel', 'Beauty / stylist', 'Event MC'],
    loveTendencies: {
      approach: 'A passionate style that charms with brightness and action and closes the distance by sharing enjoyable experiences.',
      strengths: ['Expresses love with emotional richness', 'Sociable and values relationships with those around them', 'Delights the partner with surprises and entertainment sense'],
      challenges: ['Tends to forget long-term plans and commitments', 'Acts impulsively to avoid boredom', 'Postpones deep emotional conversations'],
      advice: ['Put relationship milestones in the calendar to stay mindful', 'Set aside quiet time to verbalize feelings', 'Be thorough about financial and health self-care'],
      idealPartnerTraits: ['Someone who can share fun together', 'Someone who affirms feelings while providing calm', 'Someone who offers practical support']
    },
    stressResponse: {
      signs: ['Stays up late and overspends more', 'Overexerts to keep the mood up', 'Emotions become unstable with intense crying or anger'],
      triggers: ['Long-term restrictions or boring routines', 'Critical, cold attitudes', 'Situations where freedom is taken away'],
      copingStrategies: ['Open up honestly to a trusted person', 'Release emotions through music or dance', 'Restore the mind by spending even a short time in nature'],
      avoid: ['Continuing to relieve stress through shopping or eating', 'Overpacking the schedule', 'Hiding feelings and pretending to be fine']
    },
    communicationStyle: {
      strengths: ['Brightens the room', 'Rich nonverbal communication', 'Naturally offers words that encourage and uplift others'],
      challenges: ['Topics change frequently and are hard to organize', 'Becomes emotional and causes misunderstandings', 'Avoids negative topics'],
      tipsForOthers: ['Share improvement points alongside positive feedback', 'Use candid but gentle words', 'Empathize with feelings while discussing specifics'],
      tipsForSelf: ['Organize key points before speaking', 'Watch the other’s reactions and adjust the tempo', 'Practice honestly sharing negative feelings too']
    },
    teamRole: {
      preferredRoles: ['Center of events and customer service', 'Team mood-maker', 'Presentations and public relations'],
      collaborationTips: ['Make task deadlines easy to see', 'Share success stories to maintain motivation', 'Be mindful of health management and break times together'],
      leadershipNotes: ['An entertainment-style leader who lifts the mood and connects it to results', 'Complement planning by drawing on support from those around them']
    },
    famousPeople: {
      real: ['Britney Spears', 'Dwayne Johnson', 'Rino Sashihara'],
      fictional: ['Monkey D. Luffy from "One Piece"', 'Rapunzel from "Tangled"', 'Shoyo Hinata from "Haikyu!!"']
    },
  jpPercentage: 6.01,
  globalPercentage: 7,
  percentage: '6.01%'
  },
  INFP: {
    name: 'Mediator',
    category: 'Diplomat',
    description: 'A poetic, kind altruist. Also called the “Healer,” the “Dreamer,” and the “Philosopher.” They value inner harmony and personal values above all, and are delicate, idealistic, and sincere. Because of perfectionism, they can be prone to low self-esteem, but they devote themselves wholeheartedly to causes they believe in.',
    traits: ['Highly creative', 'Idealistic', 'Values-driven', 'Independent', 'Delicate', 'Perfectionist', 'Empathetic', 'Introspective', 'Dreamer'],
    strengths: ['Deep empathy', 'Creative thinking', 'Flexibility', 'Sincerity', 'Insight', 'Listening skills', 'Ability to grasp the big picture', 'Devotion'],
    weaknesses: ['Sensitive to criticism', 'Tendency toward escapism', 'Perfectionism', 'Lack of decisiveness', 'Low self-esteem', 'Avoids conflict', 'Poor at competition', 'Overly fixated on details'],
    cognitiveFunctions: {
      dominant: 'Introverted Feeling (Fi) — Prioritizes personal values and inner harmony, with deep feelings',
      auxiliary: 'Extraverted Intuition (Ne) — Enjoys possibilities and abstract concepts and expands rich imagination',
      tertiary: 'Introverted Sensing (Si) — Values past experience and detailed memories, but sometimes fixates too much on details',
      inferior: 'Extraverted Thinking (Te) — Poor at pursuing objective logic and efficiency, and feels stress in competitive environments'
    },
    workEnvironment: ['Work that aligns with personal values', 'An environment where autonomy is respected', 'A quiet, harmonious workplace', 'A place where creativity can be expressed', 'A non-intensely-competitive environment', 'An environment with many small-group or one-on-one conversations'],
    leadershipStyle: 'A supportive leader who inspires and values the growth and well-being of subordinates. Rather than wielding authority, they lead through shared values and trust.',
    growthTips: ['Evaluate yourself objectively and let go of excessive perfectionism', 'Strengthen your mental defenses so you do not take criticism as a personal attack', 'Do not fear conflict; assert your opinion when necessary', 'Learn to accept help from others'],
    compatibility: { excellent: ['ENFJ', 'ENTJ', 'ENFP', 'INTJ'], good: ['INFJ', 'ISFJ', 'ESFJ', 'ENTP'], challenging: ['ESTJ', 'ESFP', 'ESTP', 'ISTJ'] },
    careers: ['Writer', 'Artist', 'Counselor', 'Psychologist', 'Social worker', 'Human resources (HR)', 'Career counselor', 'Editor', 'Art director', 'Architect', 'Fashion designer', 'Journalist', 'Physical therapist', 'Educator', 'Clergy'],
    unsuitableCareers: ['Highly competitive sales roles', 'Military or police governed by strict rules and discipline', 'Repetitive simple tasks', 'Businesses that conflict with their values'],
    careerReasons: {
      why: 'INFP shines in fields that attend to people’s inner lives and offer meaningful works or support, leveraging deep values and creativity.',
      strengths: ['Can understand a person’s essence and support them empathetically', 'Creates original works from a unique perspective', 'Can work sincerely in line with their values']
    },
    pairHighlights: [
      {
        partner: 'ENFJ',
        title: 'INFP × ENFJ — A Heartfelt Alliance of Shared Ideals',
        description: 'INFP’s deep values and ENFJ’s drive for action merge, building a powerful partnership that realizes ideals. In romance, emotional depth and devotion come together; at work, creativity and execution complement each other. Pacing adjustments and realistic goal setting are important.'
      },
      {
        partner: 'ENTJ',
        title: 'INFP × ENTJ — An Unexpected Harmony of Ideals and Strategy',
        description: 'INFP’s idealism and ENTJ’s execution ability combine into a pairing capable of realizing a grand vision. In love, they complement each other’s differences; at work, they balance value creation and efficiency. Mutual understanding and respect are key.'
      }
    ],
    loveTendencies: {
      approach: 'Seeks resonance of the heart and a deep spiritual connection, avoiding superficial relationships. A romantic who builds trust cautiously.',
      strengths: ['Deeply devoted and sincere', 'Sensitively perceives and accepts the partner’s feelings', 'Does not hesitate to give their all for the partner'],
      challenges: ['So delicate that they are easily hurt', 'Tends to hold excessive ideals about the partner', 'Finds it hard to forgive when their values are denied'],
      advice: ['Do not take opposing views as personal attacks', 'Express feelings directly rather than indirectly', 'Do not over-idealize the partner; accept them as they are'],
      idealPartnerTraits: ['Someone who understands and respects their values', 'Someone who can talk deeply about life goals and meaning', 'Someone sincere who does not lie']
    },
    stressResponse: {
      signs: ['Becomes restless and enters a state of distraction', 'Responses slow down, or conversely become overly sensitive', 'Emotions become unstable, turning depressive or aggressive'],
      triggers: ['A negative workplace environment', 'Having their values trampled', 'Feeling that work cannot be done perfectly'],
      copingStrategies: ['Re-evaluate themselves objectively', 'Accept help from others', 'Find meaning aligned with their values'],
      avoid: ['Falling into excessive self-criticism', 'Rejecting support and isolating themselves', 'Wallowing in negative emotions']
    },
    communicationStyle: {
      strengths: ['Excellent listening skills', 'Better at written than spoken expression', 'Engages with deep empathy and understanding'],
      challenges: ['Tries to avoid conflict', 'Does not show strong emotions', 'Poor at direct instructions or persuasion'],
      tipsForOthers: ['Do not pressure or dominate them', 'Listen sincerely', 'Recognize their contributions and efforts'],
      tipsForSelf: ['Practice communicating thoughts directly', 'Do not fear opposing opinions excessively', 'Express emotions in moderation']
    },
    teamRole: {
      preferredRoles: ['Roles where they can work independently', 'Guardian of values', 'Advisor to team members'],
      collaborationTips: ['Give them freedom and discretion', 'Avoid conflict or criticism in public settings', 'Respect personal values and contributions'],
      leadershipNotes: ['Lead by example and inspire others', 'Consider both task achievement and members’ feelings', 'Build a highly loyal team']
    },
    famousPeople: {
      real: ['John Lennon', 'Hayao Miyazaki', 'J. K. Rowling'],
      fictional: ['Frodo Baggins from "The Lord of the Rings"', 'Chihiro from "Spirited Away"', 'Armin Arlert from "Attack on Titan"', 'Amélie from "Amélie"']
    },
    jpPercentage: 16.44,
    globalPercentage: 4,
    percentage: '16.44%'
  }
};
