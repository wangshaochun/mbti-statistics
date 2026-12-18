import type { CharacterItem, CharacterSeries } from '../characters';

export const characterSeriesKo: CharacterSeries[] = [
  { key: 'all', label: '전체' },
  { key: 'dramas', label: '한국 드라마' },
  { key: 'films', label: '한국 영화' },
  { key: 'webtoons', label: '한국 웹툰' },
  { key: 'animation', label: '한국 애니메이션' },
  { key: 'public-figures', label: '한국의 유명 인물', kind: 'real' },
];

export const charactersKo: CharacterItem[] = [
  { name: '우영우', seriesKey: 'dramas', type: 'INTP', description: '《이상한 변호사 우영우》의 신입 변호사. 법 조항과 사건의 단서에서 남들이 놓친 연결고리를 찾는다.', image: '🐋' },
  { name: '박새로이', seriesKey: 'dramas', type: 'INFJ', description: '《이태원 클라쓰》에서 자신의 신념을 지키며 단밤 동료들과 오랫동안 품어 온 목표를 향해 나아간다.', image: '🍲' },
  { name: '조이서', seriesKey: 'dramas', type: 'ENTJ', description: '《이태원 클라쓰》에서 단밤을 살리기 위해 홍보와 운영 방식을 과감하게 바꾼다.', image: '📈' },
  { name: '리정혁', seriesKey: 'dramas', type: 'ISTJ', description: '《사랑의 불시착》에서 원칙을 중시하면서도 자신이 맡은 사람들을 끝까지 지키려 한다.', image: '🎹' },
  { name: '나희도', seriesKey: 'dramas', type: 'ENFP', description: '《스물다섯 스물하나》에서 펜싱을 향한 열정으로 기회를 만들고 감정을 솔직하게 표현한다.', image: '🤺' },
  { name: '이익준', seriesKey: 'dramas', type: 'ENFJ', description: '《슬기로운 의사생활》에서 환자와 동료에게 먼저 다가가고 오랜 친구들이 함께할 자리를 만든다.', image: '🩺' },
  { name: '장그래', seriesKey: 'dramas', type: 'INFP', description: '《미생》에서 바둑을 두던 경험으로 사내의 관계를 읽으며 자신만의 일하는 방식을 찾아간다.', image: '⚫' },
  { name: '동백', seriesKey: 'dramas', type: 'ISFJ', description: '《동백꽃 필 무렵》에서 아들 필구를 돌보며 옹산에서 자신의 가게를 꾸려 나간다.', image: '🌺' },
  { name: '문동은', seriesKey: 'dramas', type: 'INTJ', description: '《더 글로리》에서 목표를 위해 오랜 시간 준비하고 여러 사람의 이해관계를 읽는다.', image: '♟️' },
  { name: '마석도', seriesKey: 'films', type: 'ESTP', description: '《범죄도시》 시리즈에서 현장 단서를 따라 움직이며 돌발 상황에 빠르게 대응하는 형사다.', image: '🚔' },
  { name: '공길', seriesKey: 'films', type: 'ISFP', description: '《왕의 남자》에서 무대 위 몸짓으로 감정을 전하고 사람들의 고통에 마음을 쓰는 광대다.', image: '🎭' },
  { name: '기정', seriesKey: 'films', type: 'ENTP', description: '《기생충》에서 눈치와 즉흥적인 말솜씨로 상황에 맞는 이야기를 만들어 낸다.', image: '🎨' },
  { name: '고 반장', seriesKey: 'films', type: 'ESTJ', description: '《극한직업》에서 마약반의 잠복 수사와 치킨집 운영을 동시에 이끈다.', image: '🍗' },
  { name: '이채록', seriesKey: 'webtoons', type: 'ISTP', description: '《나빌레라》에서 말보다 동작으로 표현하고, 늦깎이 발레 수강생 덕출에게 춤을 가르친다.', image: '🩰' },
  { name: '홍설', seriesKey: 'webtoons', type: 'ISFJ', description: '《치즈인더트랩》에서 학업과 생계를 챙기며 주변 사람들과의 관계를 놓치지 않으려 한다.', image: '📚' },
  { name: '뽀로로', seriesKey: 'animation', type: 'ESFP', description: '《뽀롱뽀롱 뽀로로》에서 새로운 놀이가 보이면 친구들과 바로 뛰어들곤 한다.', image: '🐧' },
  { name: '루피', seriesKey: 'animation', type: 'ESFJ', description: '《뽀롱뽀롱 뽀로로》에서 음식을 만들어 나누고 친구들을 살뜰히 챙긴다.', image: '🍪' },

  // 유명 인물의 유형은 공개된 모습을 바탕으로 한 편집상의 해석이다.
  { name: '봉준호', seriesKey: 'public-figures', type: 'INTJ', description: '《기생충》과 《살인의 추억》을 연출한 영화감독.', image: '🎬' },
  { name: '허준이', seriesKey: 'public-figures', type: 'INTP', description: '조합론과 대수기하학을 연결한 연구로 2022년 필즈상을 받은 수학자.', image: '🔢' },
  { name: '정주영', seriesKey: 'public-figures', type: 'ENTJ', description: '현대그룹을 창업하고 건설업과 조선업 등으로 사업을 넓힌 기업인.', image: '🏗️' },
  { name: '장영실', seriesKey: 'public-figures', type: 'ENTP', description: '조선 세종 때 자격루 등 과학 기구의 제작에 참여한 기술자.', image: '⏳' },
  { name: '윤동주', seriesKey: 'public-figures', type: 'INFJ', description: '《서시》와 《별 헤는 밤》을 쓴 시인.', image: '🌌' },
  { name: '한강', seriesKey: 'public-figures', type: 'INFP', description: '《채식주의자》와 《소년이 온다》를 쓴 소설가이자 2024년 노벨문학상 수상자.', image: '📖' },
  { name: '박지성', seriesKey: 'public-figures', type: 'ENFJ', description: '맨체스터 유나이티드와 대한민국 대표팀에서 뛴 전 축구 선수.', image: '⚽' },
  { name: '노홍철', seriesKey: 'public-figures', type: 'ENFP', description: '《무한도전》과 《나 혼자 산다》 등에 출연한 방송인.', image: '🎉' },
  { name: '이순신', seriesKey: 'public-figures', type: 'ISTJ', description: '임진왜란 때 조선 수군을 지휘하고 《난중일기》를 남긴 장군.', image: '⚓' },
  { name: '유관순', seriesKey: 'public-figures', type: 'ISFJ', description: '3·1운동에 참여하고 아우내 장터 만세운동에 앞장선 독립운동가.', image: '🕊️' },
  { name: '김연아', seriesKey: 'public-figures', type: 'ESTJ', description: '2010년 밴쿠버 동계 올림픽 여자 싱글 금메달을 딴 피겨스케이팅 선수.', image: '⛸️' },
  { name: '유재석', seriesKey: 'public-figures', type: 'ESFJ', description: '《런닝맨》, 《유 퀴즈 온 더 블럭》 등을 진행해 온 방송인.', image: '🎙️' },
  { name: '김자인', seriesKey: 'public-figures', type: 'ISTP', description: '국제스포츠클라이밍연맹 월드컵과 세계선수권에서 우승한 클라이밍 선수.', image: '🧗' },
  { name: '아이유', seriesKey: 'public-figures', type: 'ISFP', description: '〈밤편지〉를 발표한 싱어송라이터이자 드라마 《나의 아저씨》에 출연한 배우.', image: '🎵' },
  { name: '김동현', seriesKey: 'public-figures', type: 'ESTP', description: 'UFC에서 활동한 종합격투기 선수이자 방송인.', image: '🥋' },
  { name: '싸이', seriesKey: 'public-figures', type: 'ESFP', description: '〈강남스타일〉로 세계적으로 이름을 알린 가수.', image: '🎤' },
];
