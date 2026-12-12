import type { JaMessages } from './ja';

// English translations. Values are widened to strings because JaMessages
// carries the Japanese literal types from `ja` (declared with `as const`),
// while the key set is enforced exactly.
export const en: Record<keyof JaMessages, string> = {
  // Common
  'common.siteName': 'MBTI Compatibility Guide',
  'common.siteTagline': '16-Type Personality Analysis & Compatibility',
  'common.footerSiteName': 'MBTI Compatibility Guide',
  'common.home': 'Home',
  'common.backHome': 'Back to Home',
  'common.backToTypes': 'Back to All Types',
  'common.backToBlog': 'Back to Blog',
  'common.backToCareers': 'Back to Careers',
  'common.backToCompatibility': 'Back to Compatibility',
  'common.viewDetails': 'View Details',
  'common.readMore': 'Read More',
  'common.viewAll': 'View All',
  'common.allTypes': 'All 16 Types',
  'common.allTypesDesc': 'Browse all MBTI types',
  'common.populationRatio': 'Population Share',
  'common.readTime': '{count} min',
  'common.minutesRead': '{count} min read',
  'common.typeNotFound': 'Type Not Found',
  'common.typeNotFoundDesc': 'The requested MBTI type could not be found.',
  'common.dataUnavailable': 'Information is not available.',
  'common.notRegistered': 'Not registered.',
  'common.search': 'Search',
  'common.comingSoon': 'Coming Soon',
  'common.language': 'Language',
  'common.switchLanguage': 'Switch Language',
  'common.japaneseOnly': 'Japanese only',
  'common.yes': 'Yes',
  'common.no': 'No',

  // Navigation
  'nav.types': 'MBTI Types',
  'nav.compatibility': 'Compatibility',
  'nav.statistics': 'Statistics',
  'nav.characters': 'Character Analysis',
  'nav.diagnostics': 'Personality Tests',
  'nav.careers': 'Careers',
  'nav.faq': 'FAQ',
  'nav.blog': 'Blog',

  // Footer
  'footer.basics': 'MBTI Basics',
  'footer.basics.types': 'All MBTI Types',
  'footer.basics.features': 'Traits of the 16 Types',
  'footer.basics.categories': 'MBTI Categories',
  'footer.love': 'Compatibility & Love',
  'footer.love.matrix': 'Compatibility Chart',
  'footer.love.romance': 'MBTI Love Compatibility',
  'footer.love.friendship': 'Friendship Compatibility',
  'footer.stats': 'Statistics & Data',
  'footer.stats.distribution': 'MBTI Population Share',
  'footer.stats.ranking': 'Type Popularity Ranking',
  'footer.stats.career': 'Careers by Type',
  'footer.entertainment': 'Entertainment & Characters',
  'footer.entertainment.anime': 'Anime Character MBTI',
  'footer.entertainment.onepiece': 'One Piece MBTI',
  'footer.entertainment.haikyuu': 'Haikyuu!! MBTI',
  'footer.feature.types': '16-Type Analysis',
  'footer.feature.compatibility': 'Compatibility Analysis',
  'footer.feature.stats': 'Statistics',
  'footer.copyright': '© 2025 MBTI Compatibility Guide. All rights reserved.',
  'footer.disclaimer':
    'This site offers personality analysis based on MBTI theory and is not an official MBTI assessment.',

  // Home
  'home.seoTitle': 'MBTI 16 Types & Compatibility Guide - In-Depth Analysis and Statistics',
  'home.seoDescription':
    'Explore detailed traits, compatibility, and statistics for all 16 MBTI types for free. From popular types like INFP, ENFP, and INTJ to love, work, and friendship compatibility, find everything you need.',
  'home.heroTitle': 'MBTI Types & Compatibility',
  'home.heroTitleAccent': 'The Complete Guide to All 16 Types',
  'home.heroSubtitle1': 'Clear explanations of the 16 MBTI personality types and how they connect.',
  'home.heroSubtitle2': 'Includes statistics and anime character analyses.',
  'home.heroCtaDiagnostics': 'Take the Free Test',
  'home.heroCtaCompatibility': 'Check Compatibility',
  'home.featuresTitle': 'Key Features',
  'home.featuresSubtitle': 'Comprehensive personality tools grounded in MBTI theory',
  'home.feature.typesTitle': 'All 16 MBTI Types',
  'home.feature.typesDesc':
    'Detailed profiles of every type’s traits, strengths, and weaknesses, so you can understand your personality on a deeper level.',
  'home.feature.compatibilityTitle': 'Compatibility Analysis',
  'home.feature.compatibilityDesc':
    'Explore how each type pairs in love, friendship, and work, and find your ideal partner.',
  'home.feature.statisticsTitle': 'Population Statistics',
  'home.feature.statisticsDesc':
    'Up-to-date rankings and statistics on the most common MBTI types in Japan.',
  'home.feature.charactersTitle': 'Character Analysis',
  'home.feature.charactersDesc':
    'MBTI profiles of popular anime and manga characters. Discover what makes your favorites tick.',
  'home.feature.learnMore': 'Learn More',
  'home.popularTitle': 'Most Common MBTI Types in Japan',
  'home.popularSubtitle': 'Personality type distribution based on statistical data',
  'home.viewAllStats': 'View All Statistics',
  'home.gridTitle': 'Explore All 16 MBTI Types',
  'home.gridSubtitle':
    'See each type’s traits and compatibility at a glance. Click any type to learn more.',
  'home.featuredTitle': 'Featured Type Profiles',
  'home.featured.infpDesc':
    'A poetic, kind-hearted altruist. A popular type known for creativity and idealism.',
  'home.featured.enfpDesc':
    'A passionate, creative catalyst of ideas who energizes others and connects them with possibility.',
  'home.featured.intjDesc':
    'A strategic, insightful, and independent planner known for long-term vision.',
  'home.viewAllTypes': 'Explore All 16 Types',
  'home.compatibilityTitle': 'Compatibility Preview',
  'home.compatibilitySubtitle':
    'Find your ideal partner with the 16-type compatibility chart',
  'home.ctaTitle': 'Discover Your Personality Type',
  'home.ctaSubtitle':
    'Take the free test to understand yourself better and build stronger relationships',

  // Types overview
  'types.seoTitle': 'All 16 MBTI Types - Traits and In-Depth Profiles',
  'types.seoDescription':
    'Clear, detailed profiles of the 16 MBTI types, including strengths, weaknesses, and career fit. Covers popular types such as INFP, ENFP, INTJ, and ISFJ, plus the four categories: Analysts, Diplomats, Sentinels, and Explorers.',
  'types.title': 'All 16 MBTI Types',
  'types.subtitle1':
    'In-depth profiles of the 16 personality types defined by the Myers-Briggs Type Indicator.',
  'types.subtitle2': 'Understand your type and make the most of your strengths.',
  'types.categoriesTitle': 'The Four Categories',
  'types.category.analyst': 'Analysts (NT)',
  'types.category.analystDesc': 'Theoretical and independent, valuing competence and knowledge',
  'types.category.diplomat': 'Diplomats (NF)',
  'types.category.diplomatDesc': 'Empathetic and cooperative, valuing possibility and humanity',
  'types.category.sentinel': 'Sentinels (SJ)',
  'types.category.sentinelDesc': 'Cooperative and practical, valuing order and stability',
  'types.category.explorer': 'Explorers (SP)',
  'types.category.explorerDesc': 'Practical and adaptable, valuing flexibility and action',
  'types.whatIsTitle': 'What Is MBTI?',
  'types.dimensionsTitle': 'The Four Personality Dimensions',
  'types.dim.ei': 'Extraversion (E) vs. Introversion (I)',
  'types.dim.eiDesc': 'Where your energy is directed',
  'types.dim.sn': 'Sensing (S) vs. Intuition (N)',
  'types.dim.snDesc': 'How you take in information',
  'types.dim.tf': 'Thinking (T) vs. Feeling (F)',
  'types.dim.tfDesc': 'How you make decisions',
  'types.dim.jp': 'Judging (J) vs. Perceiving (P)',
  'types.dim.jpDesc': 'How you approach the outer world',
  'types.usageTitle': 'How to Use MBTI',
  'types.usage.self': 'Self-awareness and personal growth',
  'types.usage.relationships': 'Better relationships',
  'types.usage.teamwork': 'Stronger teamwork',
  'types.usage.career': 'Career guidance',
  'types.usage.communication': 'Clearer communication',
  'types.allTitle': 'Detailed Profiles of All 16 Types',
  'types.allSubtitle': 'Click any type to explore its traits and compatibility in detail',
  'types.comparisonsTitle': 'Type Comparisons',
  'types.comparisonsSubtitle':
    'In-depth comparisons of two similar yet distinct types, covering differences in cognitive functions, personality traits, careers, and love styles.',
  'types.compare.infpInfj': 'Two idealists who seem alike but differ in important ways',
  'types.compare.intjEntj': 'The introvert and the extravert: two contrasting strategists',
  'types.compare.enfpEnfj': 'The subtle differences between two extraverted idealists',
  'types.compare.istjIsfj': 'How two conscientious, practical types make decisions differently',
  'types.compare.intpIntj': 'Two approaches to logical thinking: the seeker and the architect',
  'types.compare.isfpInfp':
    'How two types express the same search for authenticity differently',
  'types.ctaTitle': 'Find Your MBTI Type',
  'types.ctaSubtitle': 'Take the free test for an in-depth analysis of your personality type',
  'types.ctaButton': 'Start the Test',
  'types.popularTitle': 'Featured Type Profiles',
  'types.popular.infpDesc':
    'A poetic, kind-hearted altruist and the most common type in Japan, known for creativity and idealism.',
  'types.popular.enfpDesc':
    'A passionate, creative idea catalyst—energetic and naturally magnetic.',
  'types.popular.intjDesc':
    'A strategic, insightful, and independent planner; a rare and idealistic leader type.',
  'types.popular.isfjDesc':
    'A caring, practical protector who excels at building stable relationships.',
  'types.popular.enfjDesc':
    'A charismatic, inspiring leader and a natural coach who brings out the best in others.',
  'types.popular.intpDesc':
    'A conceptual thinker who loves exploring ideas and first principles—a source of innovation.',

  // Type detail
  'typeDetail.seoTitle': '{name} ({type}) - MBTI Type Profile',
  'typeDetail.notFoundSeoTitle': 'Type Not Found | MBTI Overview',
  'typeDetail.traitsTitle': 'Key Traits',
  'typeDetail.noInfo': 'Information is not available.',
  'typeDetail.strengthsTitle': 'Strengths',
  'typeDetail.cautionsTitle': 'Points to Watch',
  'typeDetail.noData': 'No data',
  'typeDetail.compatibilityTitle': 'Compatibility',
  'typeDetail.excellent': '★★★ Excellent match',
  'typeDetail.excellentDesc': 'A relationship that fosters deep understanding and mutual growth',
  'typeDetail.good': '★★☆ Good match',
  'typeDetail.goodDesc': 'A stable, positive relationship',
  'typeDetail.challenging': '★☆☆ Challenging match',
  'typeDetail.challengingDesc': 'A relationship that requires effort to understand each other',
  'typeDetail.pairHighlightsTitle': 'Notable Pairings',
  'typeDetail.typeDetailLink': '{type} details',
  'typeDetail.careersTitle': 'Suitable Careers',
  'typeDetail.careerReasonsTitle': 'Why These Careers Suit This Type',
  'typeDetail.careerStrengths': 'Professional strengths:',
  'typeDetail.viewAllCareers': 'Explore all careers and MBTI compatibility',
  'typeDetail.cognitiveTitle': 'Cognitive Functions',
  'typeDetail.cognitive.dominant': 'Dominant',
  'typeDetail.cognitive.auxiliary': 'Auxiliary',
  'typeDetail.cognitive.tertiary': 'Tertiary',
  'typeDetail.cognitive.inferior': 'Inferior',
  'typeDetail.noCognitive': 'No cognitive function information is available.',
  'typeDetail.workEnvTitle': 'Ideal Work Environment',
  'typeDetail.noWorkEnv': 'No work environment information is available.',
  'typeDetail.leadershipTitle': 'Leadership & Growth Tips',
  'typeDetail.leadershipLabel': 'Leadership',
  'typeDetail.growthTipsLabel': 'Growth Tips',
  'typeDetail.noGrowthTips': 'No growth tips are available.',
  'typeDetail.loveTitle': 'Love Style and Advice',
  'typeDetail.loveStrengths': 'What comes naturally',
  'typeDetail.loveChallenges': 'Common challenges',
  'typeDetail.loveAdvice': 'Tips for a lasting relationship',
  'typeDetail.idealPartnerTraits': 'Traits that tend to indicate a good match',
  'typeDetail.stressTitle': 'Stress Signs and Self-Care',
  'typeDetail.stressSigns': 'Common signs',
  'typeDetail.stressTriggers': 'Main triggers',
  'typeDetail.stressCoping': 'Recommended ways to cope',
  'typeDetail.stressAvoid': 'Behaviors to avoid',
  'typeDetail.communicationTitle': 'Communication Style',
  'typeDetail.commStrengths': 'Strengths',
  'typeDetail.commChallenges': 'Challenges',
  'typeDetail.commTipsOthers': 'What others can do',
  'typeDetail.commTipsSelf': 'Tips for this type',
  'typeDetail.teamTitle': 'Role on a Team',
  'typeDetail.teamRoles': 'Natural positions',
  'typeDetail.teamCollab': 'Tips for collaboration',
  'typeDetail.teamLeadershipNotes': 'Leadership notes',
  'typeDetail.famousTitle': 'Notable Examples',
  'typeDetail.famousReal': 'Real people',
  'typeDetail.famousFictional': 'Fictional characters',
  'typeDetail.ctaTitle': 'Want an In-Depth Look at Your Own Type?',
  'typeDetail.ctaSubtitle':
    'Take the free test for a detailed personality profile and compatibility analysis',
  'typeDetail.ctaButton': 'Start the Test',
  'typeDetail.relatedTitle': 'Explore Other Popular Types',
  'typeDetail.relatedAllDesc': 'View all MBTI types',
  'typeDetail.relatedBlogsTitle': 'Related Articles',
  'typeDetail.descriptionFallback': 'Detailed information on this MBTI type',

  // Compatibility
  'compat.seoTitle': 'MBTI Compatibility - Love, Friendship, and Work',
  'compat.seoDescription':
    'Explore MBTI compatibility across love, friendship, and the workplace. Discover the best matches and tips for improving any relationship.',
  'compat.title': 'MBTI Compatibility',
  'compat.subtitle1':
    'Detailed compatibility insights for all 16 types in love, friendship, and work.',
  'compat.subtitle2':
    'Find tips for choosing an ideal partner and building healthier relationships.',
  'compat.love': 'Romantic Relationships',
  'compat.friendship': 'Friendships',
  'compat.work': 'Workplace Relationships',
  'compat.matrixTitle': 'Compatibility Chart',
  'compat.selectType': 'Select your type',
  'compat.excellent': 'Excellent match',
  'compat.good': 'Good match',
  'compat.challenging': 'Challenging match',
  'compat.excellentDesc': 'Deep understanding and growth',
  'compat.goodDesc': 'A stable relationship',
  'compat.challengingDesc': 'Understanding takes effort',
  'compat.analysisTitle': 'Compatibility by Match Type',
  'compat.tipsTitle': 'Tips for Better Relationships',
  'compat.popularTitle': 'Popular Pairings',
  'compat.popularSubtitle': 'In-depth looks at some of the most sought-after combinations',
  'compat.viewPair': 'View Pair Details',
  'compat.ctaTitle': 'Want to Learn More About Compatibility?',
  'compat.ctaSubtitle': 'Explore every pairing among the 16 types',
  'compat.ctaButton': 'Browse All Types',
  'compat.analysis.love':
    'Love Compatibility:\n\nExcellent match (natural attraction): These pairings usually share core cognitive functions or complement each other harmoniously (for example, INFJ and ENFP share and complement Intuition (N) and Feeling (F)). Conversation tends to flow naturally, and both partners find it easy to understand each other deeply.\n\nGood match (needs care): There are shared traits, but also differences that require conscious effort to harmonize (for example, INFP and INTP share ideals and introverted tendencies, but their F/T difference means they must align on how they make value judgments). With mutual effort, the relationship can thrive.\n\nChallenging match (challenge and growth): These pairings differ significantly in cognitive patterns and values (for example, ESFJ and INTP). There may be short-term attraction, but long-term stability requires maturity, strong communication skills, and a genuine willingness to understand the other person’s world.',
  'compat.analysis.friendship':
    'Friendship Compatibility:\n\nFriendships are more forgiving than romance, with shared interests and values as the foundation.\n\nExcellent match (ideal companions): Sharing the same Sensing/Judging preferences makes it easy to find common topics and activities (for example, two SP types readily bond over adventures and experiences).\n\nGood match (fun together): Even with different types, partners can complement each other and enjoy time together (for example, an SJ–SP pair can balance practicality and play).\n\nChallenging match (possible mismatch): In S–N pairings, the S type may want concrete details while the N type prefers abstract discussion, which can lead to crossed wires. However, finding shared concrete interests (hobbies, movies, sports, and so on) usually resolves the issue.',
  'compat.analysis.work':
    'Workplace Compatibility:\n\nAt work, compatibility centers on effective collaboration. The strongest pairings often combine a visionary with a hands-on executor, or a planner with a flexible improviser, so that roles divide clearly and efficiency rises.\n\nGood match (reliable teammates): Shared temperament increases consistency in collaboration, making for dependable colleagues (for example, two NT types working strategically together).\n\nChallenging match (potential friction): When thinking styles or priorities differ, clashes over rules and process are more likely. With good management and clear role division, however, that friction can become a source of innovation.',
  'compat.tip.love.1': 'Understand each other’s values',
  'compat.tip.love.2': 'Express your feelings openly',
  'compat.tip.love.3': 'Talk regularly about your future goals',
  'compat.tip.love.4': 'Respect each other’s personal time',
  'compat.tip.friendship.1': 'Find shared interests and hobbies',
  'compat.tip.friendship.2': 'Accept each other’s differences',
  'compat.tip.friendship.3': 'Enjoy everything from deep conversations to small talk',
  'compat.tip.friendship.4': 'Build a relationship where you support each other in hard times',
  'compat.tip.work.1': 'Define roles and responsibilities clearly',
  'compat.tip.work.2': 'Align on communication styles',
  'compat.tip.work.3': 'Leverage each other’s strengths',
  'compat.tip.work.4': 'Give constructive feedback',

  // Pair detail
  'pair.seoTitle': '{type1} × {type2} Compatibility - Love, Friendship, and Work',
  'pair.seoDescription':
    'Explore {type1} and {type2} compatibility across love, friendship, and work, including strengths, challenges, and practical tips.',
  'pair.title': '{type1} × {type2} Compatibility',
  'pair.overallRating': 'Overall Compatibility Score',
  'pair.love': 'Love Compatibility',
  'pair.friendship': 'Friendship Compatibility',
  'pair.work': 'Work Compatibility',
  'pair.strengths': 'Strengths',
  'pair.challenges': 'Challenges',
  'pair.advice': 'Advice',
  'pair.cognitiveDynamics': 'Cognitive Function Dynamics',
  'pair.realLifeExample': 'Real-Life Example',
  'pair.viewTypes': 'View Type Profiles',
  'pair.relatedPairs': 'Other Compatible Pairings',
  'pair.ctaTitle': 'Curious About Your Own Type?',
  'pair.ctaSubtitle': 'Take the free MBTI test to discover your type and your partner’s.',
  'pair.ctaButton': 'Take the Free Test',

  // Statistics
  'stats.seoTitle': 'MBTI Statistics - Type Distribution',
  'stats.seoDescription':
    'Statistics on MBTI type distribution in Japan and worldwide, plus trends by profession. See type percentages and insights in easy-to-read visuals.',
  'stats.title': 'MBTI Statistics and Percentages',
  'stats.subtitle1':
    'Compare MBTI distributions in Japan and worldwide, explore career trends, and',
  'stats.subtitle2': 'see what the data reveals about each personality type.',
  'stats.japan': 'Japan',
  'stats.japanDesc': 'Personality type distribution',
  'stats.global': 'Global',
  'stats.globalDesc': 'Worldwide personality type distribution',
  'stats.career': 'Career Analysis',
  'stats.careerDesc': 'The relationship between careers and MBTI',
  'stats.distributionTitle': '{label} Type Distribution',
  'stats.type': 'Type',
  'stats.percentage': 'Share',
  'stats.rankingTitle': 'Type Rankings',
  'stats.careerTitle': 'MBTI Analysis by Career',
  'stats.tendencyTypes': 'Types with a strong tendency:',
  'stats.featuredTitle': 'Featured Types',
  'stats.featuredSubtitle': 'Popular type profiles, backed by data',
  'stats.viewStats': 'View Statistics',
  'stats.ctaTitle': 'See Where Your Type Fits',
  'stats.ctaSubtitle': 'Take the free test to discover your MBTI type',
  'stats.ctaButton': 'Start the Test',

  // Characters
  'chars.seoTitle': 'Character MBTI Analysis - Anime and Celebrity Personality Types',
  'chars.seoDescription':
    'Explore the MBTI types of popular anime characters and celebrities, with clear explanations of their traits and trends by series.',
  'chars.title': 'Character MBTI Analysis',
  'chars.subtitle1':
    'MBTI profiles of characters from popular anime and manga, plus celebrities.',
  'chars.subtitle2':
    'Understand your favorite characters on a deeper level and see how you match up.',
  'chars.allSeries': 'All',
  'chars.filterSeries': 'Filter by Series',
  'chars.searchPlaceholder': 'Search by character name or MBTI type...',
  'chars.resultCount': '{count} characters',
  'chars.noResults': 'No characters match your filters.',
  'chars.typeLabel': 'MBTI Type',
  'chars.ctaTitle': 'Want to Know Your Own MBTI Type?',
  'chars.ctaSubtitle':
    'Take the free test to discover your personality type and compatibility.',
  'chars.ctaButton': 'Take the Free Test',

  // Careers overview
  'careers.seoTitle': 'Careers and MBTI Compatibility | Find Your Ideal Career',
  'careers.seoDescription':
    'Explore how each career fits the 16 MBTI types and find the work that suits your personality.',
  'careers.title': 'Careers and MBTI Compatibility',
  'careers.subtitle':
    'Find a career that suits your personality type. We break down how each profession fits all 16 MBTI types.',
  'careers.info.bestTitle': 'Best-Fit Careers',
  'careers.info.bestDesc': 'Discover careers that make the most of your natural strengths',
  'careers.info.analysisTitle': 'Analysis by Type',
  'careers.info.analysisDesc': 'Detailed career-fit guidance for each of the 16 types',
  'careers.info.tipsTitle': 'Practical Advice',
  'careers.info.tipsDesc': 'Actionable tips to support your career decisions',
  'careers.bestTypes': 'Top Matches',
  'careers.goodTypes': 'Good Matches',
  'careers.viewDetail': 'View Details',
  'careers.ctaTitle': 'Find a Career That Fits Your Type',
  'careers.ctaSubtitle':
    'Take the free test to discover your MBTI type and use it to guide your career.',
  'careers.ctaButton': 'Start the Test',

  // Career detail
  'careerDetail.seoTitle':
    'Best MBTI Types for {name} | Aptitude and Career Paths',
  'careerDetail.seoDescription':
    'A detailed look at how each MBTI type fits {name}, including key skills, strengths and weaknesses by type, career paths, and examples of successful professionals.',
  'careerDetail.requiredSkills': 'Key Skills and Abilities',
  'careerDetail.suitableTypes': 'Best-Fit MBTI Types',
  'careerDetail.typeStrengths': 'Strengths',
  'careerDetail.typeWeaknesses': 'Watch Points',
  'careerDetail.typeAdvice': 'Advice',
  'careerDetail.careerPath': 'Career Path',
  'careerDetail.famousPeople': 'Notable People in This Field',
  'careerDetail.relatedCareers': 'Related Careers',
  'careerDetail.ctaTitle': 'Which Career Suits Your Type?',
  'careerDetail.ctaSubtitle':
    'Take the free test to discover your MBTI type and check your career fit.',
  'careerDetail.ctaButton': 'Start the Test',

  // FAQ
  'faq.seoTitle': 'MBTI FAQ | Answers on Tests, Compatibility, and Careers',
  'faq.seoDescription':
    'Answers to common questions about MBTI, including test accuracy, type changes, compatibility, and career choices.',
  'faq.title': 'Frequently Asked Questions',
  'faq.subtitle': 'Find answers to common questions about MBTI.',
  'faq.searchPlaceholder': 'Search questions...',
  'faq.allCategory': 'All',
  'faq.category.basics': 'MBTI Basics',
  'faq.category.diagnosis': 'About the Test',
  'faq.category.typeConcerns': 'Type-Specific Concerns',
  'faq.category.relationships': 'Compatibility and Relationships',
  'faq.category.career': 'Careers and Work',
  'faq.category.misconceptions': 'Common Misconceptions',
  'faq.noResults': 'No questions match your search.',
  'faq.relatedTitle': 'Related Pages',
  'faq.relatedTypes': 'All 16 MBTI Types',
  'faq.relatedCompatibility': 'Compatibility',
  'faq.relatedDiagnostics': 'Free MBTI Test',
  'faq.relatedBlog': 'MBTI Blog',
  'faq.ctaTitle': 'Go Deeper With MBTI',
  'faq.ctaSubtitle': 'Explore type profiles, compatibility, statistics, and more.',

  // Diagnostics
  'diag.seoSelection': 'Free MBTI Test - Choose Your Version',
  'diag.seoSelectionDesc':
    'A completely free MBTI personality test with three levels: Basic, Advanced, and Complete.',
  'diag.title': 'Free MBTI Personality Test',
  'diag.subtitle':
    'Start a completely free journey toward a deeper understanding of yourself. Choose the test that best fits your lifestyle and goals.',
  'diag.basicTitle': 'Basic (93 questions)',
  'diag.basicDesc':
    'A standard test covering the fundamentals of MBTI. A great first step toward self-understanding.',
  'diag.advancedTitle': 'Advanced (145 questions)',
  'diag.advancedDesc':
    'More detailed questions that capture the finer nuances of your personality.',
  'diag.fullTitle': 'Complete (200 questions)',
  'diag.fullDesc':
    'Our most comprehensive test, exploring your personality from multiple angles and in greater depth.',
  'diag.questionCount': '{count} questions',
  'diag.estimatedTime': 'Estimated time: {time}',
  'diag.timeBasic': 'About 10–15 min',
  'diag.timeAdvanced': 'About 20–25 min',
  'diag.timeFull': 'About 30–40 min',
  'diag.whichTitle': 'Which Test Should I Choose?',
  'diag.whichDesc':
    'First-time users should start with the Basic version. If you want more precise results or have taken an MBTI test before, try the Advanced or Complete version.',
  'diag.loadError': 'Failed to load questions.',
  'diag.basicLabel': 'Basic',
  'diag.advancedLabel': 'Advanced',
  'diag.fullLabel': 'Complete',
  'diag.resultSeo': 'MBTI Test Results - {type}',
  'diag.resultSeoDesc': 'Your MBTI type is {type} ({name}).',
  'diag.resultTitle': 'Your Results Are In!',
  'diag.resultSubtitle': 'We’ve identified your personality type',
  'diag.nextSteps': 'Next Steps',
  'diag.viewDetail': 'View Detailed Personality Profile',
  'diag.checkCompatibility': 'See Your Best Matches',
  'diag.shareTitle': 'Share and Save',
  'diag.shareTwitter': 'Share on Twitter',
  'diag.saveImage': 'Save Results as an Image',
  'diag.retake': 'Take Another Test',
  'diag.progress': 'Progress',
  'diag.previous': 'Previous Question',
  'diag.abort': 'Exit Test',
  'diag.tipsTitle': 'Test Tips',
  'diag.tip1': 'Follow your instincts and avoid overthinking your answers.',
  'diag.tip2':
    'Answer as your authentic self, not as your ideal self—that is the key to an accurate result.',
  'diag.tip3':
    'Avoid neutral answers and choose the option that fits you better.',

  // Blog list
  'blog.seoTitle': 'Blog - MBTI Compatibility Guide',
  'blog.seoDescription':
    'Expert articles and analysis on MBTI personality types, with practical guidance for using MBTI in love, work, learning, and more.',
  'blog.title': 'MBTI Blog',
  'blog.subtitle':
    'Expert insights and practical advice for a deeper understanding of MBTI personality types.',
  'blog.allTags': 'All',
  'blog.tagFilter': 'Filter by Tag',
  'blog.noPosts': 'No articles found.',
  'blog.prev': 'Previous',
  'blog.next': 'Next',
  'blog.pageInfo': 'Page {current} of {total}',
  'blog.latestTitle': 'Latest Articles',
  'blog.latestSubtitle':
    'Fresh insights and practical advice on MBTI personality types',
  'blog.viewAllPosts': 'View All Articles',
  'blog.readMore': 'Read More',
  'blog.author': 'Author',
  'blog.published': 'Published',
  'blog.relatedPosts': 'Related Articles',
  'blog.notFound': 'Article not found',
  'blog.backToBlog': 'Back to Blog',
  'blog.tags': 'Tags',
  'blog.filteredByTag': 'Posts tagged "{tag}"',
  'blog.clearFilter': 'Clear Filter',

  // Preview components
  'preview.relationship': 'Preview relationship:',
  'preview.selectType': 'Select your MBTI type:',
  'preview.excellent': 'Excellent match (★★★)',
  'preview.excellentDesc': 'Deep understanding and growth',
  'preview.good': 'Good match (★★☆)',
  'preview.goodDesc': 'A stable relationship',
  'preview.challenging': 'Challenging match (★☆☆)',
  'preview.challengingDesc': 'Understanding takes effort',

  // Metadata / misc
  'meta.keywords':
    'MBTI, personality test, compatibility, 16 types, 16-type test, love, career, psychology, personality assessment, career aptitude, relationships, INTP, INTJ, INFP, INFJ',
  'meta.author': 'MBTI Specialist',
  'meta.organizationName': 'MBTI Compatibility Guide',
  'meta.organizationDesc':
    'A comprehensive guide to in-depth MBTI 16-type analysis, compatibility insights, and statistics.',
  'meta.webpageName': 'MBTI 16 Types and Compatibility',
  'meta.webpageDesc':
    'Detailed MBTI 16-type traits, compatibility, and statistics, free to explore',
  'meta.notFoundTitle': 'Page Not Found',
  'meta.notFoundDesc': 'The page you are looking for does not exist or may have moved.',

  // Type comparison
  'compare.seoTitle': '{type1} vs. {type2} - MBTI In-Depth Comparison',
  'compare.seoDescription':
    'A detailed breakdown of the key differences between {type1} and {type2}, including cognitive functions, personality traits, career choices, and love styles.',
  'compare.title': '{type1} vs. {type2}: Key Differences',
  'compare.mainDifferences': 'Key Differences at a Glance',
  'compare.aspect': 'Aspect',
  'compare.cognitiveStack': 'Cognitive Function Stack',
  'compare.cognitiveAnalysis': 'Cognitive Function Analysis',
  'compare.careerDifferences': 'Career Differences',
  'compare.overlap': 'Shared Careers',
  'compare.relationshipStyle': 'Love and Relationship Style',
  'compare.misconceptions': 'Common Misconceptions',
  'compare.howToDistinguish': 'How to Tell Them Apart',
  'compare.ctaTitle': 'Which Type Are You Closer To?',
  'compare.ctaSubtitle':
    'Take the free test to confirm your MBTI type and deepen your understanding of your traits.',
  'compare.ctaButton': 'Start the Test',
  'compare.related': 'Related Comparisons',

  // Compatibility (additional)
  'compat.contextSelection': 'Select a Relationship Type',
  'compat.matrixFor': 'Compatibility Chart: {context}',
  'compat.selectTypePrompt': 'Select your MBTI type',
  'compat.typePartnerTitle': '{type} {context} Compatibility',
  'compat.partnerLove': 'Romantic Partner',
  'compat.partnerFriendship': 'Friendship',
  'compat.partnerWork': 'Workplace',
  'compat.tipsFor': 'Tips for Better {context}',
  'compat.analysisFor': '{context} Compatibility Analysis',
  'compat.popularPatterns': 'Popular Compatibility Patterns',
  'compat.viewDetailAnalysis': 'View Detailed Compatibility Analysis',
  'compat.viewAllPatterns': 'View All Compatibility Patterns',
  'compat.loveShort': 'Love',
  'compat.friendshipShort': 'Friends',
  'compat.workShort': 'Work',
  'compat.ctaTitle2': 'Find Your Ideal Match',
  'compat.ctaSubtitle2':
    'Take the detailed assessment to discover your ideal partner in love, friendship, and work, and to build healthier relationships.',
  'compat.ctaButton2': 'Check Compatibility Now',

  // Statistics (additional)
  'stats.distributionJapan': 'MBTI Distribution',
  'stats.distributionGlobal': 'Global MBTI Distribution',
  'stats.insightsTitle': 'What the Data Reveals',
  'stats.mostCommonLabel': 'Most Common Type',
  'stats.mostCommonText':
    '{type} ({name}) is the most common type, accounting for {percentage}% of the total.',
  'stats.diffLabel': 'Japan vs. Global Gap',
  'stats.diffText':
    'ENFP makes up {jp}% in Japan, a large gap compared with the global figure of {global}%.',
  'stats.diffFallback':
    'There are notable differences between Japan and the rest of the world in the most common types.',
  'stats.rareLabel': 'Rare Types',
  'stats.rareText': 'Types such as {types} are relatively rare in Japan.',
  'stats.rareNone': 'No types stand out as especially rare.',
  'stats.careerInsightLabel': 'Career Connection',
  'stats.careerInsightText': 'The {career} field tends to have a high share of {types}.',
  'stats.detailedTitle': 'Detailed Analysis',
  'stats.personalityTitle': 'Personality Tendencies',
  'stats.categoryTitle': 'Distribution by Category',
  'stats.featured.infpDesc':
    'The most common type in Japan—a popular type that combines creativity and idealism.',
  'stats.featured.enfpDesc':
    'The second most popular type; energetic and values connections with others.',
  'stats.featured.intjDesc':
    'A rare type known for strategic thinking and independence—an ideal leader.',
  'stats.featured.isfjDesc':
    'Dedicated and caring, and skilled at building stable relationships.',

  // Characters (additional)
  'chars.popularSeries': 'Popular Series',
  'chars.charactersCount': '{count} characters',
  'chars.distributionTitle': 'Character MBTI Distribution',
  'chars.insightsTitle': 'Key Takeaways from the Character Analysis',
  'chars.insight1Title': 'Protagonist Types',
  'chars.insight1Desc':
    'ENFJ and ENFP are especially common, bringing charisma and idealism that draw people in.',
  'chars.insight2Title': 'The Appeal of Variety',
  'chars.insight2Desc':
    'A wide range of MBTI types adds depth to the story and creates moments that readers and viewers can relate to.',
  'chars.insight3Title': 'Stories of Growth',
  'chars.insight3Desc':
    'Each character’s MBTI traits are closely tied to their growth, creating a rich, layered narrative.',
  'chars.ctaTitle2': 'How Compatible Are You With Your Favorite Character?',
  'chars.ctaSubtitle2':
    'Discover your MBTI type and check your compatibility with the characters you love. You might learn something new!',
  'chars.ctaButton2': 'Check Compatibility',

  // Careers (additional)
  'careers.typeOverviewTitle': 'Explore Career Trends by MBTI Type',
  'careers.detailedTitle': 'Career Detail Pages',
  'careers.detailedSubtitle':
    'In-depth information on each career, including required skills, aptitude analysis by MBTI type, career paths, and examples of successful professionals.',
  'careers.detailedCardDesc':
    'Detailed guidance on aptitude by type, career paths, and required skills',
  'careers.moreTitle': 'More Career Detail Pages Coming Soon',
  'careers.moreSubtitle': 'Let us know which careers you would like to see',

  // Blog (additional)
  'blog.tagFilterTitle': 'Filter Articles by Tag',
  'blog.tagFilterDesc': 'Click a tag you are interested in to see related articles',
  'blog.noResultsDesc': 'Try another tag or show all articles.',
  'blog.showAll': 'Show All Articles',
  'blog.resultCount': '{count} articles found',
  'blog.shareTitle': 'Share This Article',
};
