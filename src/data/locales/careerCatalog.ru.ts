import type { CareerCatalogCategory } from '../careerCatalog';

export const careerCatalogRu: CareerCatalogCategory[] = [
  {
    name: 'Бизнес и управление',
    careers: [
      { name: 'Руководитель / предприниматель', description: 'Ведёт организацию и разрабатывает стратегию', bestTypes: ['ENTJ', 'INTJ', 'ESTJ', 'ENTP'], goodTypes: ['ENFJ', 'ISTJ', 'ESTP'] },
      { name: 'Управленческий консультант', description: 'Анализирует проблемы компаний и предлагает решения', bestTypes: ['ENTJ', 'INTJ', 'ENTP', 'ESTJ'], goodTypes: ['INTP', 'ENFJ', 'ISTJ'] },
      { name: 'Проектный менеджер', description: 'Управляет проектом целиком и ведёт к достижению целей', bestTypes: ['ENTJ', 'ESTJ', 'INTJ', 'ISTJ'], goodTypes: ['ENFJ', 'ENTP', 'ESTP'] },
      { name: 'Продажи', description: 'Строит отношения с клиентами и предлагает продукты и услуги', bestTypes: ['ENFP', 'ESTP', 'ESFP', 'ENFJ'], goodTypes: ['ENTP', 'ESFJ', 'ENTJ'] },
      { name: 'Маркетинг', description: 'Анализирует рынок и стратегически продвигает продукт', bestTypes: ['ENFP', 'ENTP', 'ENTJ', 'ENFJ'], goodTypes: ['INTJ', 'INFJ', 'ESTP'] },
    ],
  },
  {
    name: 'Образование и поддержка',
    careers: [
      { name: 'Учитель / преподаватель', description: 'Передаёт знания и поддерживает рост учеников', bestTypes: ['ENFJ', 'INFJ', 'ENFP', 'ESFJ'], goodTypes: ['ISFJ', 'INFP', 'ENTJ'] },
      { name: 'Консультант-психолог', description: 'Сопровождает людей в трудностях и помогает их решить', bestTypes: ['INFJ', 'INFP', 'ENFJ', 'ISFJ'], goodTypes: ['ENFP', 'ESFJ', 'INTP'] },
      { name: 'Коуч / тренер', description: 'Помогает развивать способности людей и команд', bestTypes: ['ENFJ', 'ENFP', 'ENTJ', 'ESFJ'], goodTypes: ['INFJ', 'ESTJ', 'ESTP'] },
      { name: 'HR-специалист', description: 'Поддерживает организацию через найм и развитие персонала', bestTypes: ['ENFJ', 'ESFJ', 'INFJ', 'ENFP'], goodTypes: ['ISFJ', 'ENTJ', 'INFP'] },
      { name: 'Социальный работник', description: 'Помогает людям в сфере социального обеспечения', bestTypes: ['INFJ', 'ISFJ', 'ENFJ', 'INFP'], goodTypes: ['ESFJ', 'ENFP', 'ISFP'] },
    ],
  },
  {
    name: 'Творчество и искусство',
    careers: [
      { name: 'Дизайнер', description: 'Создаёт визуальные и пространственные решения, создавая ценность', bestTypes: ['ISFP', 'INFP', 'ENFP', 'INFJ'], goodTypes: ['INTJ', 'INTP', 'ESFP'] },
      { name: 'Художник', description: 'Создаёт произведения благодаря собственной чувствительности', bestTypes: ['INFP', 'ISFP', 'INFJ', 'ENFP'], goodTypes: ['INTP', 'INTJ', 'ESFP'] },
      { name: 'Писатель / редактор', description: 'Передаёт информацию и истории словом', bestTypes: ['INFP', 'INFJ', 'ENFP', 'INTP'], goodTypes: ['INTJ', 'ENTP', 'ISFJ'] },
      { name: 'Креативный директор', description: 'Руководит творческими проектами', bestTypes: ['ENFP', 'ENTP', 'ENTJ', 'INFJ'], goodTypes: ['INTJ', 'ENFJ', 'INFP'] },
      { name: 'YouTuber / контент-мейкер', description: 'Увлекает людей оригинальным контентом', bestTypes: ['ENFP', 'ESFP', 'ENTP', 'ESTP'], goodTypes: ['ENFJ', 'INFP', 'ESFJ'] },
    ],
  },
  {
    name: 'IT и технологии',
    careers: [
      { name: 'Программист / инженер', description: 'Пишет код и строит системы', bestTypes: ['INTP', 'INTJ', 'ISTP', 'ISTJ'], goodTypes: ['ENTP', 'INFJ', 'ENTJ'] },
      { name: 'Data Scientist', description: 'Анализирует данные и находит ценные инсайты', bestTypes: ['INTJ', 'INTP', 'ISTJ', 'ENTJ'], goodTypes: ['ENTP', 'INFJ', 'ESTJ'] },
      { name: 'Системный архитектор', description: 'Проектирует и оптимизирует систему целиком', bestTypes: ['INTJ', 'INTP', 'ENTJ', 'ISTJ'], goodTypes: ['ENTP', 'ESTJ', 'INFJ'] },
      { name: 'UX-дизайнер', description: 'Исследует и проектирует пользовательский опыт', bestTypes: ['INFJ', 'ENFP', 'INFP', 'INTP'], goodTypes: ['INTJ', 'ENFJ', 'ENTP'] },
      { name: 'Специалист по безопасности', description: 'Обеспечивает безопасность систем', bestTypes: ['INTJ', 'ISTJ', 'INTP', 'ISTP'], goodTypes: ['ENTJ', 'ESTJ', 'ENTP'] },
    ],
  },
  {
    name: 'Медицина и уход',
    careers: [
      { name: 'Медсестра / медбрат', description: 'Ухаживает за пациентами и следит за здоровьем', bestTypes: ['ISFJ', 'ESFJ', 'INFJ', 'ISFP'], goodTypes: ['ENFJ', 'INFP', 'ESFP'] },
      { name: 'Врач', description: 'Защищает здоровье людей через диагностику и лечение', bestTypes: ['INTJ', 'ENTJ', 'ISTJ', 'INFJ'], goodTypes: ['INTP', 'ESTJ', 'ENFJ'] },
      { name: 'Психолог', description: 'Изучает человеческую психику и углубляет понимание', bestTypes: ['INFJ', 'INFP', 'INTP', 'INTJ'], goodTypes: ['ENFJ', 'ENFP', 'ENTP'] },
      { name: 'Физиотерапевт', description: 'Помогает восстанавливать функции тела', bestTypes: ['ISFJ', 'ISFP', 'INFP', 'ESFJ'], goodTypes: ['INFJ', 'ISTJ', 'ENFJ'] },
      { name: 'Сиделка', description: 'Помогает пожилым людям и людям с инвалидностью', bestTypes: ['ISFJ', 'ESFJ', 'ISFP', 'INFP'], goodTypes: ['ENFJ', 'INFJ', 'ESFP'] },
    ],
  },
  {
    name: 'Администрирование и офис',
    careers: [
      { name: 'Бухгалтерия и учёт', description: 'Финансовый контроль и точная отчётность', bestTypes: ['ISTJ', 'ISFJ', 'ESTJ', 'INTJ'], goodTypes: ['ESFJ', 'INTP', 'ENTJ'] },
      { name: 'Офис-администратор', description: 'Обеспечивает офисную работу организации', bestTypes: ['ISFJ', 'ISTJ', 'ESFJ', 'ESTJ'], goodTypes: ['INFJ', 'ENFJ', 'INFP'] },
      { name: 'Контроль качества', description: 'Гарантирует качество продуктов и услуг', bestTypes: ['ISTJ', 'ESTJ', 'INTJ', 'ISFJ'], goodTypes: ['INTP', 'ENTJ', 'ISTP'] },
      { name: 'Аудит', description: 'Проверяет законность и правильность финансов и операций', bestTypes: ['ISTJ', 'INTJ', 'ESTJ', 'INTP'], goodTypes: ['ENTJ', 'ISFJ', 'ENTP'] },
      { name: 'Государственный служащий', description: 'Приносит пользу обществу через государственные услуги', bestTypes: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'], goodTypes: ['INFJ', 'ENFJ', 'INTJ'] },
    ],
  },
  {
    name: 'Исследования и аналитика',
    careers: [
      { name: 'Исследователь / учёный', description: 'Ищет новые знания и делает открытия', bestTypes: ['INTP', 'INTJ', 'INFJ', 'ISTJ'], goodTypes: ['ENTP', 'INFP', 'ISTP'] },
      { name: 'Аналитик', description: 'Анализирует данные и рынок, предлагая инсайты', bestTypes: ['INTJ', 'INTP', 'ISTJ', 'ENTJ'], goodTypes: ['ENTP', 'INFJ', 'ESTJ'] },
      { name: 'Стратегический консультант', description: 'Разрабатывает сложные стратегии и решает проблемы', bestTypes: ['INTJ', 'ENTJ', 'ENTP', 'INTP'], goodTypes: ['INFJ', 'ESTJ', 'ENFJ'] },
      { name: 'Профессор', description: 'Исследует свою область и воспитывает новое поколение', bestTypes: ['INTJ', 'INTP', 'INFJ', 'ENTP'], goodTypes: ['ENTJ', 'INFP', 'ISTJ'] },
      { name: 'Изобретатель', description: 'Воплощает инновационные идеи', bestTypes: ['INTP', 'ENTP', 'INTJ', 'INFP'], goodTypes: ['ENFP', 'ISTP', 'ENTJ'] },
    ],
  },
  {
    name: 'Развлечения и сервис',
    careers: [
      { name: 'Продюсер мероприятий', description: 'Планирует и проводит мероприятия целиком', bestTypes: ['ENFP', 'ENFJ', 'ESFP', 'ENTP'], goodTypes: ['ESTP', 'ENTJ', 'ESFJ'] },
      { name: 'Сфера обслуживания и гостеприимство', description: 'Дарит гостям лучший опыт', bestTypes: ['ESFJ', 'ESFP', 'ENFJ', 'ISFJ'], goodTypes: ['ENFP', 'ESTP', 'ISFP'] },
      { name: 'Парикмахер / стилист', description: 'Профессионал, раскрывающий красоту', bestTypes: ['ESFP', 'ISFP', 'ENFP', 'ESFJ'], goodTypes: ['ESTP', 'ISFJ', 'INFP'] },
      { name: 'Ведущий / конферансье', description: 'Зажигает публику и управляет ходом мероприятия', bestTypes: ['ENFP', 'ESFP', 'ENFJ', 'ESTP'], goodTypes: ['ENTP', 'ESFJ', 'ENTJ'] },
      { name: 'Спортсмен / тренер', description: 'Использует физические способности и показывает результат', bestTypes: ['ESTP', 'ISTP', 'ESFP', 'ENFP'], goodTypes: ['ESTJ', 'ISTJ', 'ENTP'] },
    ],
  },
];
