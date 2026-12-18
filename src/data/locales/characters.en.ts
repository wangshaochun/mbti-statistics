import type { CharacterItem, CharacterSeries } from '../characters';

export const characterSeriesEn: CharacterSeries[] = [
  { key: 'all', label: 'All' },
  { key: 'movies', label: 'Movies' },
  { key: 'comics', label: 'Comics' },
  { key: 'animation', label: 'Animation' },
  { key: 'tv', label: 'TV' },
  { key: 'public-figures', label: 'U.S. Public Figures', kind: 'real' },
];

export const charactersEn: CharacterItem[] = [
  { name: 'Indiana Jones', seriesKey: 'movies', type: 'ESTP', description: 'An archaeologist who improvises under pressure in Raiders of the Lost Ark', image: '🤠' },
  { name: 'Elle Woods', seriesKey: 'movies', type: 'ENFP', description: 'A resourceful law student who defies expectations in Legally Blonde', image: '⚖️' },
  { name: 'Rocky Balboa', seriesKey: 'movies', type: 'ISFP', description: 'A soft-spoken Philadelphia boxer who gets a shot at the title in Rocky', image: '🥊' },
  { name: 'Yoda', seriesKey: 'movies', type: 'INFJ', description: 'A Jedi mentor who teaches Luke to look beyond appearances in Star Wars', image: '✨' },

  { name: 'Batman (Bruce Wayne)', seriesKey: 'comics', type: 'INTJ', description: 'DC’s Gotham detective, known for planning several moves ahead', image: '🦇' },
  { name: 'Bruce Banner (Hulk)', seriesKey: 'comics', type: 'INTP', description: 'A Marvel physicist who transforms into the Hulk after a gamma radiation accident', image: '🧪' },
  { name: 'Deadpool (Wade Wilson)', seriesKey: 'comics', type: 'ENTP', description: 'A Marvel mercenary who talks his way through fights and breaks the fourth wall', image: '💬' },
  { name: 'Captain America (Steve Rogers)', seriesKey: 'comics', type: 'ISFJ', description: 'A Marvel super-soldier who puts protecting others ahead of following orders', image: '🛡️' },

  { name: 'Mulan', seriesKey: 'animation', type: 'ISTP', description: 'A quick-thinking recruit who takes her father’s place in Disney’s Mulan', image: '🐉' },
  { name: 'Joy', seriesKey: 'animation', type: 'ESFJ', description: 'The emotion who rallies Riley’s other feelings in Inside Out', image: '☀️' },
  { name: 'Donkey', seriesKey: 'animation', type: 'ESFP', description: 'Shrek’s talkative companion, always ready with a song or a joke', image: '🎵' },
  { name: 'WALL-E', seriesKey: 'animation', type: 'INFP', description: 'A lonely robot who collects keepsakes and falls for EVE in WALL-E', image: '🤖' },

  { name: 'Olivia Pope', seriesKey: 'tv', type: 'ENTJ', description: 'A Washington crisis manager who takes charge when clients are in trouble in Scandal', image: '📞' },
  { name: 'Monica Geller', seriesKey: 'tv', type: 'ESTJ', description: 'A competitive chef with a love of schedules and spotless counters in Friends', image: '👩‍🍳' },
  { name: 'Raymond Holt', seriesKey: 'tv', type: 'ISTJ', description: 'A by-the-book police captain with deadpan humor in Brooklyn Nine-Nine', image: '📋' },
  { name: 'Leslie Knope', seriesKey: 'tv', type: 'ENFJ', description: 'A public servant who rallies Pawnee around local projects in Parks and Recreation', image: '🧇' },

  // Public-figure types are editorial guesses, not verified MBTI results.
  { name: 'Stanley Kubrick', seriesKey: 'public-figures', type: 'INTJ', description: 'Film director whose work includes 2001: A Space Odyssey and The Shining', image: '🎬' },
  { name: 'Claude Shannon', seriesKey: 'public-figures', type: 'INTP', description: 'Mathematician and engineer whose 1948 paper laid the foundation for information theory', image: '📡' },
  { name: 'Steve Jobs', seriesKey: 'public-figures', type: 'ENTJ', description: 'Apple co-founder who introduced the first iPhone in 2007', image: '📱' },
  { name: 'Benjamin Franklin', seriesKey: 'public-figures', type: 'ENTP', description: 'Printer, inventor, and diplomat who helped negotiate the Treaty of Paris', image: '🪁' },
  { name: 'Martin Luther King Jr.', seriesKey: 'public-figures', type: 'INFJ', description: 'Civil rights leader who delivered the “I Have a Dream” speech and won the 1964 Nobel Peace Prize', image: '🕊️' },
  { name: 'Emily Dickinson', seriesKey: 'public-figures', type: 'INFP', description: 'American poet whose work was largely published after her death', image: '✒️' },
  { name: 'Oprah Winfrey', seriesKey: 'public-figures', type: 'ENFJ', description: 'Television host who launched The Oprah Winfrey Show and founded Harpo Productions', image: '🎙️' },
  { name: 'Robin Williams', seriesKey: 'public-figures', type: 'ENFP', description: 'Comedian and actor who won an Oscar for Good Will Hunting', image: '🎭' },
  { name: 'Warren Buffett', seriesKey: 'public-figures', type: 'ISTJ', description: 'Investor who built Berkshire Hathaway into a diversified holding company', image: '📈' },
  { name: 'Rosa Parks', seriesKey: 'public-figures', type: 'ISFJ', description: 'Civil rights activist whose 1955 arrest helped spark the Montgomery bus boycott', image: '🚌' },
  { name: 'Martha Stewart', seriesKey: 'public-figures', type: 'ESTJ', description: 'Author and television host who founded Martha Stewart Living Omnimedia', image: '🏡' },
  { name: 'Dolly Parton', seriesKey: 'public-figures', type: 'ESFJ', description: 'Country singer-songwriter who founded the Imagination Library children’s book program', image: '📚' },
  { name: 'Chuck Yeager', seriesKey: 'public-figures', type: 'ISTP', description: 'Test pilot who broke the sound barrier in the Bell X-1 in 1947', image: '✈️' },
  { name: 'Prince', seriesKey: 'public-figures', type: 'ISFP', description: 'Singer, songwriter, and multi-instrumentalist behind Purple Rain', image: '🎸' },
  { name: 'Michael Jordan', seriesKey: 'public-figures', type: 'ESTP', description: 'Basketball player who won six NBA championships with the Chicago Bulls', image: '🏀' },
  { name: 'Lucille Ball', seriesKey: 'public-figures', type: 'ESFP', description: 'Comedian who starred in I Love Lucy and co-founded Desilu Productions', image: '📺' },
];
