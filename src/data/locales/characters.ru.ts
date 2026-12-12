import type { CharacterItem, CharacterSeries } from '../characters';

export const characterSeriesRu: CharacterSeries[] = [
  { key: 'all', label: 'Все' },
  { key: 'one-piece', label: 'Ван Пис' },
  { key: 'haikyuu', label: 'Волейбол!!' },
  { key: 'demon-slayer', label: 'Истребитель демонов' },
  { key: 'my-hero-academia', label: 'Моя геройская академия' },
  { key: 'ghibli', label: 'Фильмы Ghibli' },
  { key: 'k-pop', label: 'K-POP' },
];

export const charactersRu: CharacterItem[] = [
  { name: 'Монки Д. Луффи', seriesKey: 'one-piece', type: 'ENFP', description: 'Свободолюбивый искатель приключений', image: '🏴‍☠️' },
  { name: 'Ророноа Зоро', seriesKey: 'one-piece', type: 'ISTJ', description: 'Дисциплинированный мечник', image: '⚔️' },
  { name: 'Нами', seriesKey: 'one-piece', type: 'ENTJ', description: 'Стратегический навигатор', image: '🗺️' },
  { name: 'Санджи', seriesKey: 'one-piece', type: 'ESFJ', description: 'Заботливый кок', image: '👨‍🍳' },
  { name: 'Шоё Хината', seriesKey: 'haikyuu', type: 'ESFP', description: 'Энергичный нападающий', image: '🏐' },
  { name: 'Тобио Кагеяма', seriesKey: 'haikyuu', type: 'ISTJ', description: 'Сеттер-перфекционист', image: '👑' },
  { name: 'Кэй Цукишима', seriesKey: 'haikyuu', type: 'INTP', description: 'Спокойный аналитик', image: '🦕' },
  { name: 'Коси Сугавара', seriesKey: 'haikyuu', type: 'ESFJ', description: 'Поддерживающий вице-капитан', image: '🤝' },
  { name: 'Тандзиро Камадо', seriesKey: 'demon-slayer', type: 'ENFJ', description: 'Сострадательный главный герой', image: '🔥' },
  { name: 'Дзэницу Агацума', seriesKey: 'demon-slayer', type: 'ISFP', description: 'Добрый мастер молний', image: '⚡' },
  { name: 'Иносукэ Хасибира', seriesKey: 'demon-slayer', type: 'ESTP', description: 'Дикий воин', image: '🐗' },
  { name: 'Гию Томиока', seriesKey: 'demon-slayer', type: 'INTJ/ISTP', description: 'Молчаливый Столп воды', image: '🌊' },
  { name: 'Идзуку Мидория', seriesKey: 'my-hero-academia', type: 'INFP', description: 'Идеалистичный герой', image: '💚' },
  { name: 'Кацуки Бакуго', seriesKey: 'my-hero-academia', type: 'ENTJ', description: 'Амбициозный соперник', image: '💥' },
  { name: 'Шото Тодороки', seriesKey: 'my-hero-academia', type: 'INTJ', description: 'Спокойный стратег', image: '❄️🔥' },
  { name: 'Очако Урарака', seriesKey: 'my-hero-academia', type: 'ENFJ/ESFJ', description: 'Яркая героиня, которая поддерживает других', image: '✨' },
  { name: 'Тихиро', seriesKey: 'ghibli', type: 'ISFJ', description: 'Взрослеющая девушка', image: '🏮' },
  { name: 'Хаул', seriesKey: 'ghibli', type: 'ENFP', description: 'Обаятельный волшебник', image: '🪶' },
  { name: 'Тоторо', seriesKey: 'ghibli', type: 'ISFP', description: 'Добрый лесной дух', image: '🌳' },
  { name: 'BTS RM', seriesKey: 'k-pop', type: 'ENFP', description: 'Харизматичный лидер', image: '🎤' },
  { name: 'BTS Jin', seriesKey: 'k-pop', type: 'ENFP/ESFJ', description: 'Остроумный и озорной обаяшка', image: '🎵' },
  { name: 'BTS SUGA', seriesKey: 'k-pop', type: 'INTJ', description: 'Интровертный гений', image: '🎹' },
  { name: 'TREASURE Йоши', seriesKey: 'k-pop', type: 'ESFP', description: 'Яркий артист', image: '💎' },
];
