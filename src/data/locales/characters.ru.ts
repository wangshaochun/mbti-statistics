import type { CharacterItem, CharacterSeries } from '../characters';

export const characterSeriesRu: CharacterSeries[] = [
  { key: 'all', label: 'Все' },
  { key: 'russian-literature', label: 'Русская литература' },
  { key: 'russian-cinema', label: 'Отечественное кино' },
  { key: 'russian-tv', label: 'Отечественные сериалы' },
  { key: 'russian-animation', label: 'Отечественные мультфильмы' },
  { key: 'public-figures', label: 'Публичные личности', kind: 'real' },
];

export const charactersRu: CharacterItem[] = [
  { name: 'Татьяна Ларина', seriesKey: 'russian-literature', type: 'INFP', description: '«Евгений Онегин»: мечтательная и искренняя, она остаётся верна своим принципам даже вопреки чувствам.', image: '✉️' },
  { name: 'Родион Раскольников', seriesKey: 'russian-literature', type: 'INTP', description: '«Преступление и наказание»: замкнутый герой пытается проверить отвлечённую теорию на практике и сталкивается с её несостоятельностью.', image: '📖' },
  { name: 'Воланд', seriesKey: 'russian-literature', type: 'INTJ', description: '«Мастер и Маргарита»: невозмутимо ведёт свою игру, заранее рассчитывая, как поведут себя окружающие.', image: '🌙' },
  { name: 'Князь Мышкин', seriesKey: 'russian-literature', type: 'INFJ', description: '«Идиот»: чутко замечает чужую боль и старается понять даже тех, кто не понимает его самого.', image: '🕯️' },

  { name: 'Шурик', seriesKey: 'russian-cinema', type: 'ISTP', description: '«Операция „Ы“ и другие приключения Шурика»: находчивый студент, который разбирается с неприятностями на ходу.', image: '🛠️' },
  { name: 'Надя Шевелёва', seriesKey: 'russian-cinema', type: 'ISFJ', description: '«Ирония судьбы»: поначалу оберегает привычный уклад, но за её сдержанностью заметно внимание к другому человеку.', image: '❄️' },
  { name: 'Людмила Калугина', seriesKey: 'russian-cinema', type: 'ESTJ', description: '«Служебный роман»: требовательная руководительница, которая ценит порядок и судит о работе по результату.', image: '📊' },
  { name: 'Остап Бендер', seriesKey: 'russian-cinema', type: 'ENTP', description: '«12 стульев»: обаятельный выдумщик, который превращает неожиданные препятствия в повод для новой комбинации.', image: '🪑' },

  { name: 'Штирлиц', seriesKey: 'russian-tv', type: 'ISTJ', description: '«Семнадцать мгновений весны»: разведчик опирается на выдержку, внимание к деталям и чувство долга.', image: '🕰️' },
  { name: 'Глеб Жеглов', seriesKey: 'russian-tv', type: 'ENTJ', description: '«Место встречи изменить нельзя»: руководит оперативниками уверенно и подчиняет решения главной цели расследования.', image: '🔎' },
  { name: 'Макс Лавров', seriesKey: 'russian-tv', type: 'ESTP', description: '«Кухня»: азартный повар берётся за дело без долгих раздумий и импровизирует, когда план рушится.', image: '🍳' },
  { name: 'Сергей Васнецов', seriesKey: 'russian-tv', type: 'ENFJ', description: '«Папины дочки»: семейный психолог и отец пятерых дочерей, который старается уладить конфликты разговором.', image: '🏠' },

  { name: 'Незнайка', seriesKey: 'russian-animation', type: 'ENFP', description: '«Приключения Незнайки и его друзей»: увлекается каждой новой затеей и охотно втягивает в неё друзей.', image: '🎩' },
  { name: 'Трубадур', seriesKey: 'russian-animation', type: 'ESFP', description: '«Бременские музыканты»: артист, которому легко увлечь публику песней и который смело действует по обстоятельствам.', image: '🎸' },
  { name: 'Крокодил Гена', seriesKey: 'russian-animation', type: 'ESFJ', description: '«Крокодил Гена»: ищет друзей и объединяет соседей общим делом — строительством Дома дружбы.', image: '🪗' },
  { name: 'Ёжик', seriesKey: 'russian-animation', type: 'ISFP', description: '«Ёжик в тумане»: тихий наблюдатель, который открывает незнакомый мир через звуки, силуэты и мимолётные впечатления.', image: '🦔' },

  // Редакционные интерпретации публичного образа, а не заявления людей о своём типе.
  { name: 'Сергей Королёв', seriesKey: 'public-figures', type: 'INTJ', description: 'Главный конструктор, под руководством которого готовились запуски первого искусственного спутника Земли и корабля «Восток».', image: '🛰️' },
  { name: 'Дмитрий Менделеев', seriesKey: 'public-figures', type: 'INTP', description: 'Химик, который сформулировал периодический закон и предсказал свойства ещё не открытых элементов.', image: '⚗️' },
  { name: 'Пётр I', seriesKey: 'public-figures', type: 'ENTJ', description: 'Первый российский император, проводивший масштабные реформы государственного управления и основавший Санкт-Петербург.', image: '🏛️' },
  { name: 'Артемий Лебедев', seriesKey: 'public-figures', type: 'ENTP', description: 'Дизайнер и основатель дизайн-студии; в публичных выступлениях обсуждает дизайн и городскую среду.', image: '💻' },
  { name: 'Андрей Тарковский', seriesKey: 'public-figures', type: 'INFJ', description: 'Режиссёр «Зеркала» и «Сталкера», в чьих фильмах важное место занимают темы памяти и веры.', image: '🎬' },
  { name: 'Анна Ахматова', seriesKey: 'public-figures', type: 'INFP', description: 'Поэтесса, автор «Реквиема», в котором личный опыт переплетается с памятью о репрессиях.', image: '🖋️' },
  { name: 'Константин Станиславский', seriesKey: 'public-figures', type: 'ENFJ', description: 'Режиссёр и театральный педагог, сооснователь МХТ и создатель системы подготовки актёров.', image: '🎭' },
  { name: 'Корней Чуковский', seriesKey: 'public-figures', type: 'ENFP', description: 'Автор стихотворных сказок, переводчик и наблюдатель за детской речью, которой посвящена книга «От двух до пяти».', image: '📚' },
  { name: 'Павел Третьяков', seriesKey: 'public-figures', type: 'ISTJ', description: 'Купец и коллекционер, десятилетиями собиравший русскую живопись и передавший свою галерею Москве.', image: '🖼️' },
  { name: 'Юрий Никулин', seriesKey: 'public-figures', type: 'ISFJ', description: 'Актёр и клоун, много лет выступавший в цирке на Цветном бульваре, который он впоследствии возглавил.', image: '🎪' },
  { name: 'Татьяна Тарасова', seriesKey: 'public-figures', type: 'ESTJ', description: 'Тренер по фигурному катанию, подготовившая олимпийских чемпионов в нескольких дисциплинах.', image: '⛸️' },
  { name: 'Николай Дроздов', seriesKey: 'public-figures', type: 'ESFJ', description: 'Зоолог и многолетний ведущий передачи «В мире животных», знакомивший зрителей с природой.', image: '🐾' },
  { name: 'Алексей Леонов', seriesKey: 'public-figures', type: 'ISTP', description: 'Космонавт, который во время первого в истории выхода в открытый космос нашёл способ вернуться в шлюз в раздувшемся скафандре.', image: '👨‍🚀' },
  { name: 'Исаак Левитан', seriesKey: 'public-figures', type: 'ISFP', description: 'Художник-пейзажист, автор картин «Март» и «Над вечным покоем».', image: '🎨' },
  { name: 'Александр Овечкин', seriesKey: 'public-figures', type: 'ESTP', description: 'Хоккеист, обладатель Кубка Стэнли в составе «Вашингтон Кэпиталз», известный своим броском.', image: '🏒' },
  { name: 'Алла Пугачёва', seriesKey: 'public-figures', type: 'ESFP', description: 'Эстрадная певица, получившая Гран-при фестиваля «Золотой Орфей» за исполнение песни «Арлекино».', image: '🎤' },
];
