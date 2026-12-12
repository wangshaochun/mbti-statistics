import type { CareerDetail } from '../careers';

export const careerDatabaseEs: Record<string, CareerDetail> = {
  'software-engineer': {
    slug: 'software-engineer',
    name: 'Ingeniero de software',
    category: 'IT y tecnología',
    description: 'Los ingenieros de software son profesionales especializados que diseñan, desarrollan y mantienen software y aplicaciones utilizando lenguajes de programación. Se requiere pensamiento lógico, capacidad de resolución de problemas y afán de aprendizaje continuo.',
    requiredSkills: [
      'Dominio de lenguajes de programación (Java, Python, JavaScript, etc.)',
      'Pensamiento lógico y capacidad de resolución de problemas',
      'Comprensión de estructuras de datos y algoritmos',
      'Uso de sistemas de control de versiones (Git)',
      'Habilidades para trabajar en equipo',
      'Afán de aprendizaje continuo y capacidad de adaptación'
    ],
    suitableTypes: [
      { type: 'INTJ', rating: 5, reason: 'Excelente para el diseño de arquitecturas gracias a su pensamiento sistémico y su visión a largo plazo' },
      { type: 'INTP', rating: 5, reason: 'Genera soluciones innovadoras gracias al análisis lógico y la curiosidad por las nuevas tecnologías' },
      { type: 'ISTJ', rating: 4, reason: 'Aporta atención al detalle y un código de alta fiabilidad' },
      { type: 'ENTJ', rating: 4, reason: 'Impulsa proyectos a gran escala con liderazgo y eficiencia' },
      { type: 'ENTP', rating: 4, reason: 'Destaca en la resolución creativa de problemas y en la exploración de nuevas tecnologías' },
      { type: 'ISTP', rating: 4, reason: 'Posee una gran habilidad práctica y capacidad de resolución de incidencias' }
    ],
    typeAnalysis: {
      'INTJ': {
        strengths: [
          'Capaz de contemplar el sistema completo y diseñar la arquitectura óptima',
          'Capacidad de formular y ejecutar estrategias tecnológicas a largo plazo',
          'Descompone y resuelve problemas complejos de forma lógica'
        ],
        weaknesses: [
          'Se aburre con la corrección de errores menores y las tareas de mantenimiento',
          'Tiende a comunicarse poco dentro del equipo',
          'Su perfeccionismo puede hacerle perder los plazos'
        ],
        advice: 'Apunta a roles de arquitecto, líder técnico o diseño de sistemas. Procura compartir conocimiento en el equipo mediante revisiones de código periódicas.'
      },
      'INTP': {
        strengths: [
          'Aprende rápidamente nuevas tecnologías y frameworks',
          'Encuentra enfoques innovadores para problemas existentes',
          'Aguda capacidad analítica para detectar errores lógicos'
        ],
        weaknesses: [
          'Tiende a descuidar los plazos prácticos',
          'Deja la documentación para después',
          'Emprende demasiados proyectos y no los termina'
        ],
        advice: 'Le convienen los ámbitos de I+D, la validación experimental de nuevas tecnologías o el desarrollo de algoritmos. Utiliza herramientas de gestión de tareas y define plazos claros.'
      },
      'ISTJ': {
        strengths: [
          'Escribe código fiable y con pocos errores',
          'Respeta las buenas prácticas consolidadas',
          'Contribuye al mantenimiento y a la operación estable del sistema'
        ],
        weaknesses: [
          'Demasiado cauteloso ante la adopción de nuevas tecnologías',
          'Prefiere los métodos existentes antes que la resolución creativa de problemas',
          'Le estresan los cambios repentinos de requisitos'
        ],
        advice: 'Le favorecen el desarrollo backend, la seguridad y el aseguramiento de calidad. Adaptarse resulta más fácil si prueba las nuevas tecnologías a pequeña escala antes de implantarlas.'
      }
    },
    careerPath: [
      'Ingeniero junior (1-2 años)',
      'Ingeniero intermedio (3-5 años)',
      'Ingeniero sénior (6-10 años)',
      'Líder técnico / Arquitecto (más de 10 años)',
      'CTO / Director de ingeniería'
    ],
    famousPeople: [
      { name: 'Bill Gates', type: 'INTJ', achievement: 'Fundador de Microsoft y filántropo' },
      { name: 'Mark Zuckerberg', type: 'INTJ', achievement: 'Fundador de Facebook' },
      { name: 'Larry Page', type: 'INTP', achievement: 'Cofundador de Google' }
    ],
    relatedCareers: ['data-scientist', 'system-architect', 'devops-engineer']
  },

  'teacher': {
    slug: 'teacher',
    name: 'Docente y educador',
    category: 'Educación',
    description: 'Los docentes son profesionales que apoyan el aprendizaje y el crecimiento de los estudiantes y transmiten conocimientos y habilidades. Son importantes la paciencia, la capacidad de comunicación y la empatía hacia los demás.',
    requiredSkills: [
      'Conocimiento profundo de la materia',
      'Capacidad de comunicación y dotes para la presentación',
      'Paciencia y flexibilidad',
      'Empatía y comprensión hacia los estudiantes',
      'Capacidad para planificar clases y elaborar materiales didácticos',
      'Habilidades de gestión del aula'
    ],
    suitableTypes: [
      { type: 'ENFJ', rating: 5, reason: 'Siente pasión por sacar el potencial de los estudiantes y apoyar su crecimiento' },
      { type: 'INFJ', rating: 5, reason: 'Comprende profundamente a cada estudiante y apoya su crecimiento a largo plazo' },
      { type: 'ESFJ', rating: 5, reason: 'Crea un entorno cálido y de apoyo, y destaca en la construcción de relaciones con los estudiantes' },
      { type: 'ENFP', rating: 4, reason: 'Despierta el interés de los estudiantes con clases creativas y amenas' },
      { type: 'ISTJ', rating: 4, reason: 'Ofrece una enseñanza sistemática y organizada' },
      { type: 'ISFJ', rating: 4, reason: 'Brinda un apoyo entregado y minucioso' }
    ],
    typeAnalysis: {
      'ENFJ': {
        strengths: [
          'Detecta el potencial de cada estudiante y lo impulsa a crecer',
          'Crea un ambiente cálido y alentador en el aula',
          'Construye relaciones de confianza profundas con los estudiantes'
        ],
        weaknesses: [
          'Se toma demasiado a pecho los problemas de los estudiantes',
          'Tiende a sacrificar su propio tiempo',
          'Evita las devoluciones críticas'
        ],
        advice: 'Le convienen roles de coordinación de curso, orientación académica o coordinación educativa. Practica de forma consciente el autocuidado y el establecimiento de límites.'
      },
      'INFJ': {
        strengths: [
          'Comprende las necesidades profundas de los estudiantes',
          'Tiene una visión educativa a largo plazo',
          'Brilla en la enseñanza individualizada'
        ],
        weaknesses: [
          'Le estresa gestionar clases numerosas',
          'Se agota por la brecha entre el ideal y la realidad',
          'Le pesan las tareas administrativas'
        ],
        advice: 'Le favorecen la enseñanza en grupos reducidos, la orientación psicológica y la educación especial. Es importante no buscar la perfección y reconocer los pequeños avances.'
      },
      'ESFJ': {
        strengths: [
          'Es sensible a las necesidades de los estudiantes y responde con rapidez',
          'Construye buenas relaciones con las familias',
          'Mantiene la armonía de la clase'
        ],
        weaknesses: [
          'Tiende a evitar las críticas y los conflictos',
          'Resiste los cambios y los nuevos métodos educativos',
          'Se preocupa en exceso por cómo le valoran'
        ],
        advice: 'Le convienen la docencia en primaria, la tutoría de clase y la orientación del alumnado. Cultiva la flexibilidad para aceptar retroalimentación constructiva.'
      }
    },
    careerPath: [
      'Profesor en prácticas',
      'Docente novel (1-3 años)',
      'Docente con experiencia (4-10 años)',
      'Docente coordinador / Jefe de estudios (10-15 años)',
      'Subdirector / Director / Administración educativa'
    ],
    famousPeople: [
      { name: 'Malala Yousafzai', type: 'INFJ', achievement: 'Activista por la educación y premio Nobel de la Paz' },
      { name: 'Oprah Winfrey', type: 'ENFJ', achievement: 'Icono de los medios y filántropa educativa' }
    ],
    relatedCareers: ['counselor', 'educational-consultant', 'corporate-trainer']
  },

  'designer': {
    slug: 'designer',
    name: 'Diseñador',
    category: 'Creatividad',
    description: 'Los diseñadores son profesionales que crean obras que combinan belleza y funcionalidad mediante la comunicación visual. Se requiere creatividad, sensibilidad estética y una perspectiva centrada en el usuario.',
    requiredSkills: [
      'Dominio de herramientas de diseño (Adobe CC, Figma, etc.)',
      'Conocimientos de teoría del color y tipografía',
      'Comprensión de la experiencia de usuario (UX)',
      'Capacidad de comunicación con los clientes',
      'Sensibilidad hacia las tendencias',
      'Flexibilidad para aceptar la retroalimentación'
    ],
    suitableTypes: [
      { type: 'INFP', rating: 5, reason: 'Crea diseños que llegan al corazón con una visión estética propia y una sensibilidad profunda' },
      { type: 'ISFP', rating: 5, reason: 'Produce obras refinadas con un sentido estético práctico y atención al detalle' },
      { type: 'ENFP', rating: 4, reason: 'Propone diseños innovadores con ideas creativas y una perspectiva de usuario' },
      { type: 'INTJ', rating: 4, reason: 'Destaca en el diseño de UX con un enfoque sistemático y pensamiento estratégico' },
      { type: 'INFJ', rating: 4, reason: 'Comprende las necesidades profundas de los usuarios y crea diseños con significado' },
      { type: 'ISTP', rating: 3, reason: 'Es fuerte en diseños prácticos y funcionales' }
    ],
    typeAnalysis: {
      'INFP': {
        strengths: [
          'Expresión visual original y personal',
          'Diseños con narrativa que apelan a las emociones',
          'Capacidad de visualizar los valores de la marca'
        ],
        weaknesses: [
          'Dificultad para equilibrar las exigencias prácticas del cliente y el ideal',
          'Le cuesta manejar la presión de los plazos',
          'Se toma las críticas como algo personal'
        ],
        advice: 'Le convienen el branding, la ilustración y la narrativa visual. Enriquece tu portafolio y consolida tu propio estilo.'
      },
      'ISFP': {
        strengths: [
          'Sentido estético y sensibilidad cromática refinados',
          'Acabados cuidados y minuciosos',
          'Equilibrio entre funcionalidad y belleza'
        ],
        weaknesses: [
          'Le cuesta promocionarse',
          'Tiene dificultades para gestionar proyectos grandes',
          'Le cuesta explicar sus ideas de forma teórica'
        ],
        advice: 'Le favorecen el diseño de producto, la UI/UX y el diseño de envases. Deja que tu obra hable por sí misma y colabora con socios de confianza.'
      },
      'ENFP': {
        strengths: [
          'Ideas novedosas y una perspectiva única',
          'Construye buenas relaciones con los clientes',
          'Comprende profundamente las necesidades de los usuarios'
        ],
        weaknesses: [
          'Dispersa su foco entre varios proyectos',
          'A veces descuida el acabado de los detalles',
          'Se aburre pronto del trabajo rutinario'
        ],
        advice: 'Le convienen el diseño UX, la dirección creativa y el desarrollo de conceptos. Visibiliza el progreso con herramientas de gestión de proyectos.'
      }
    },
    careerPath: [
      'Diseñador junior (1-2 años)',
      'Diseñador (3-5 años)',
      'Diseñador sénior (6-10 años)',
      'Director de arte / Líder de diseño (más de 10 años)',
      'Director creativo / Freelance'
    ],
    famousPeople: [
      { name: 'Steve Jobs', type: 'ENTJ', achievement: 'Estableció la filosofía de diseño de los productos Apple' },
      { name: 'Paul Rand', type: 'INTJ', achievement: 'Legendario diseñador gráfico' }
    ],
    relatedCareers: ['ux-designer', 'art-director', 'illustrator']
  },

  'nurse': {
    slug: 'nurse',
    name: 'Enfermero/a',
    category: 'Medicina y salud',
    description: 'El personal de enfermería es un profesional sanitario que se encarga del cuidado de los pacientes y de la gestión de su salud. Se requiere empatía, paciencia, habilidades prácticas y capacidad de juicio rápido.',
    requiredSkills: [
      'Conocimientos médicos y habilidades clínicas',
      'Empatía y escucha activa hacia los pacientes',
      'Tolerancia al estrés y capacidad de juicio sereno',
      'Capacidad de colaboración en equipos sanitarios',
      'Precisión y atención al detalle',
      'Resistencia física y fortaleza mental'
    ],
    suitableTypes: [
      { type: 'ISFJ', rating: 5, reason: 'Brinda cuidados entregados y minuciosos, y sostiene la tranquilidad del paciente' },
      { type: 'ESFJ', rating: 5, reason: 'Apoya a pacientes y familias con una actitud cálida y de ayuda' },
      { type: 'INFJ', rating: 4, reason: 'Comprende las necesidades profundas del paciente y ofrece cuidados integrales' },
      { type: 'ISTJ', rating: 4, reason: 'Realiza procedimientos y registros médicos precisos y fiables' },
      { type: 'ENFJ', rating: 4, reason: 'Anima a los pacientes en su recuperación y cohesiona al equipo' },
      { type: 'ISFP', rating: 3, reason: 'Acompaña al paciente con un cuidado amable y cercano' }
    ],
    typeAnalysis: {
      'ISFJ': {
        strengths: [
          'Detecta y atiende con delicadeza las necesidades del paciente',
          'Ofrece cuidados entregados y con un fuerte sentido de la responsabilidad',
          'Ejecuta con seguridad los protocolos establecidos'
        ],
        weaknesses: [
          'Posterga sus propias necesidades y tiende a quemarse',
          'Evita en exceso los conflictos y las críticas',
          'Tarda en adaptarse a los cambios'
        ],
        advice: 'Le convienen la enfermería de planta, los cuidados de enfermedades crónicas y la atención domiciliaria. Prioriza el autocuidado y toma descansos periódicos.'
      },
      'ESFJ': {
        strengths: [
          'Construye relaciones de confianza con pacientes y familias',
          'Mantiene la armonía dentro del equipo',
          'Crea un ambiente cálido y alentador'
        ],
        weaknesses: [
          'Se implica emocionalmente en exceso',
          'Se preocupa demasiado por la opinión de los demás',
          'Evita las decisiones difíciles y los conflictos'
        ],
        advice: 'Le favorecen la enfermería ambulatoria, la educación para pacientes y la salud comunitaria. Ten presentes los límites profesionales.'
      },
      'INFJ': {
        strengths: [
          'Comprende profundamente las necesidades psicológicas y emocionales del paciente',
          'Enfoque de cuidado integral',
          'Apoya la mejora de la salud a largo plazo'
        ],
        weaknesses: [
          'Le aflige la brecha entre su ideal y la realidad sanitaria',
          'Se agota con facilidad por el trabajo emocional',
          'Le pesan las tareas administrativas'
        ],
        advice: 'Le convienen la enfermería psiquiátrica, los cuidados paliativos y la defensa de los derechos del paciente. Mantén ideales altos, pero fija objetivos realistas.'
      }
    },
    careerPath: [
      'Enfermero/a novel (1-3 años)',
      'Enfermero/a general (4-7 años)',
      'Enfermero/a especialista / con certificación (8-12 años)',
      'Supervisor/a de enfermería / Puesto de gestión (más de 12 años)',
      'Director/a de enfermería / Docente de enfermería'
    ],
    relatedCareers: ['physical-therapist', 'medical-social-worker', 'healthcare-administrator']
  },

  'entrepreneur': {
    slug: 'entrepreneur',
    name: 'Emprendedor',
    category: 'Negocios',
    description: 'Los emprendedores son profesionales que crean nuevos negocios y los hacen crecer asumiendo riesgos. Se requiere visión, capacidad de ejecución, perseverancia y adaptabilidad.',
    requiredSkills: [
      'Estrategia y planificación empresarial',
      'Liderazgo y formación de equipos',
      'Gestión de riesgos y toma de decisiones',
      'Habilidades de ventas y marketing',
      'Conocimientos básicos de gestión financiera',
      'Perseverancia y capacidad de aprender de los fracasos'
    ],
    suitableTypes: [
      { type: 'ENTJ', rating: 5, reason: 'Hace crecer la organización con una visión estratégica y una gran capacidad de ejecución' },
      { type: 'ENTP', rating: 5, reason: 'Abre nuevos mercados con ideas innovadoras y flexibilidad' },
      { type: 'ESTJ', rating: 4, reason: 'Logra un crecimiento estable con una operación eficiente y una ejecución fiable' },
      { type: 'INTJ', rating: 4, reason: 'Crea un valor diferencial con una visión a largo plazo y un enfoque sistemático' },
      { type: 'ESTP', rating: 4, reason: 'Aprovecha las oportunidades con decisiones rápidas y un enfoque práctico' },
      { type: 'ENFP', rating: 4, reason: 'Implica a los demás con pasión y capacidad de crear redes' }
    ],
    typeAnalysis: {
      'ENTJ': {
        strengths: [
          'Visión clara y capacidad de ejecución estratégica',
          'Construye y amplía organizaciones con eficiencia',
          'Toma decisiones difíciles con rapidez'
        ],
        weaknesses: [
          'Tiende a descuidar las emociones de los miembros del equipo',
          'Busca tanto la perfección que pierde flexibilidad',
          'Descuidan los detalles operativos'
        ],
        advice: 'Le convienen las startups centradas en la escala. Desarrolla tu inteligencia emocional (IE) y escucha las voces del equipo.'
      },
      'ENTP': {
        strengths: [
          'Crea modelos de negocio innovadores',
          'Se adapta con rapidez a los cambios del mercado',
          'Capacidad de crear redes y de negociación'
        ],
        weaknesses: [
          'Tiene tantas ideas que dispersa su foco',
          'Descuidan las tareas rutinarias',
          'Le cuesta ejecutar planes a largo plazo'
        ],
        advice: 'Le convienen los negocios de innovación disruptiva. Asóciate con alguien orientado a la ejecución y céntrate en la estrategia.'
      },
      'INTJ': {
        strengths: [
          'Descubre nichos de mercado propios',
          'Construye ventajas competitivas a largo plazo',
          'Impulsa la sistematización y la automatización'
        ],
        weaknesses: [
          'Le cuestan el networking y las ventas',
          'Su perfeccionismo retrasa la salida al mercado',
          'Falta de comunicación dentro del equipo'
        ],
        advice: 'Le convienen la tecnología, la consultoría y los servicios profesionales. Contrata pronto a especialistas en ventas y marketing.'
      }
    },
    careerPath: [
      'Validación de la idea y desarrollo del prototipo',
      'Fase semilla / Captación de los primeros clientes',
      'Serie A / Ampliación del equipo',
      'Escalado / Expansión de mercado',
      'Salida (exit) / Siguiente aventura'
    ],
    famousPeople: [
      { name: 'Elon Musk', type: 'INTJ', achievement: 'Fundador de Tesla y SpaceX' },
      { name: 'Richard Branson', type: 'ENTP', achievement: 'Fundador de Virgin Group' },
      { name: 'Steve Jobs', type: 'ENTJ', achievement: 'Cofundador de Apple' }
    ],
    relatedCareers: ['business-consultant', 'product-manager', 'venture-capitalist']
  },
  'marketer': {
    slug: 'marketer',
    name: 'Especialista en marketing',
    category: 'Ventas y marketing',
    description: 'Los especialistas en marketing se encargan de comunicar el valor de productos y servicios a los clientes y de aumentar las ventas mediante la investigación de mercado, la planificación estratégica y las actividades promocionales. Se requiere tanto creatividad como capacidad analítica.',
    requiredSkills: [
      'Habilidades de investigación de mercado y análisis de datos',
      'Comprensión de la psicología del consumidor',
      'Marketing digital (SEO, publicidad en redes sociales)',
      'Creación de contenidos y copywriting',
      'Capacidad de gestión de proyectos',
      'Sensibilidad hacia las tendencias'
    ],
    suitableTypes: [
      { type: 'ENFP', rating: 5, reason: 'Ideas originales y capacidad de storytelling para atraer al público' },
      { type: 'ENTP', rating: 5, reason: 'Planificación estratégica innovadora y anticipación de nuevas tendencias' },
      { type: 'ESFP', rating: 4, reason: 'Gran intuición para las tendencias actuales y sentido estético' },
      { type: 'INTJ', rating: 4, reason: 'Elaboración de planes de mercado estratégicos y a largo plazo' },
      { type: 'ENTJ', rating: 4, reason: 'Dirección de campañas a gran escala y maximización del ROI' }
    ],
    typeAnalysis: {
      'ENFP': {
        strengths: ['Creación de campañas que conectan con las emociones del cliente', 'Gran cantidad de ideas en las sesiones de brainstorming', 'Papel de motivador del equipo'],
        weaknesses: ['Le cuesta el análisis detallado de cifras', 'Se aburre con el trabajo rutinario', 'Tiende a descuidar la fase de ejecución'],
        advice: 'Apunta a brand manager o a marketing de contenidos. Colaborando con perfiles analíticos de datos podrás convertir la creatividad en resultados.'
      },
      'ENTP': {
        strengths: ['Elaboración de estrategias de diferenciación frente a la competencia', 'Ideación de marketing viral', 'Enfoques que rompen con los esquemas establecidos'],
        weaknesses: ['Continuidad en la gestión operativa a largo plazo', 'Le aburren las tareas de investigación metódicas', 'Prioriza el debate sobre la construcción de consenso con el equipo'],
        advice: 'Le convienen roles de growth hacker o de consultor estratégico. Céntrate en crear hojas de ruta concretas para llevar las ideas a la acción.'
      },
      'INTJ': {
        strengths: ['Planificación estratégica precisa basada en datos', 'Construcción de valor de marca a largo plazo', 'Análisis exhaustivo del ROI (retorno de la inversión)'],
        weaknesses: ['Respuesta inmediata a tendencias repentinas', 'El lado comercial centrado en las relaciones personales', 'Descuido de los aspectos emocionales'],
        advice: 'Puede destacar en ámbitos relacionados con la estrategia y la construcción de sistemas, como el análisis de marketing digital o el diseño de automatización del marketing.'
      }
    },
    careerPath: [
      'Asistente de marketing',
      'Especialista en marketing digital',
      'Brand manager',
      'Director de marketing',
      'CMO (Director de marketing)'
    ],
    famousPeople: [
      { name: 'Steve Jobs', type: 'ENTJ', achievement: 'Construcción de la marca Apple' },
      { name: 'Philip Kotler', type: 'INTJ', achievement: 'Académico del marketing' }
    ],
    relatedCareers: ['sales', 'pr-specialist', 'copywriter']
  },
  'counselor': {
    slug: 'counselor',
    name: 'Consejero psicológico',
    category: 'Medicina y salud',
    description: 'Los consejeros psicológicos son profesionales que acompañan las preocupaciones y problemas psicológicos de sus clientes y apoyan su resolución mediante el diálogo. Se requiere una alta capacidad de empatía, habilidades de escucha y sentido ético.',
    requiredSkills: [
      'Habilidades de escucha activa',
      'Empatía y actitud receptiva',
      'Conocimientos especializados de psicología',
      'Cumplimiento del secreto profesional y sentido ético',
      'Capacidad de observación y perspicacia',
      'Capacidad de autocontrol (tolerancia al estrés)'
    ],
    suitableTypes: [
      { type: 'INFJ', rating: 5, reason: 'Comprende la esencia del cliente con una profunda perspicacia y empatía' },
      { type: 'ENFJ', rating: 5, reason: 'Gran entusiasmo e influencia para guiar a las personas y hacerlas crecer' },
      { type: 'INFP', rating: 5, reason: 'Respeta profundamente las emociones y valores de cada persona y ofrece sanación' },
      { type: 'ISFJ', rating: 4, reason: 'Escucha con paciencia y ofrece un apoyo concreto y práctico' },
      { type: 'ESFJ', rating: 4, reason: 'Crea un ambiente cálido y un espacio donde hablar con tranquilidad' }
    ],
    typeAnalysis: {
      'INFJ': {
        strengths: ['Intuición para leer emociones que no se expresan con palabras', 'Comprensión de estructuras psicológicas complejas', 'Orientación a la resolución de problemas de raíz'],
        weaknesses: ['Se identifica demasiado con las emociones del cliente (fatiga por empatía)', 'Tiende a priorizar el ideal sobre soluciones realistas', 'Posterga el cuidado de sí mismo'],
        advice: 'Le convienen ámbitos que requieren un diálogo profundo, como psicólogo clínico o consejero laboral. Recibe supervisión y practica mantener límites emocionales.'
      },
      'INFP': {
        strengths: ['Actitud receptiva y sin prejuicios', 'Respeto por la singularidad de cada persona', 'Uso de enfoques creativos como la arteterapia'],
        weaknesses: ['Elaboración de planes terapéuticos estructurados', 'Resistencia a comunicar realidades duras', 'Tareas administrativas y de registro'],
        advice: 'Le conviene el apoyo orientado a desarrollar el potencial de cada persona, como consejero escolar o de carrera. Dedica tiempo a ordenar tus propias emociones.'
      },
      'ENFJ': {
        strengths: ['Motivación que impulsa la transformación del cliente', 'Dirección de terapias de grupo', 'Presentación de una visión clara'],
        weaknesses: ['Tiende a precipitar los resultados', 'Asume los problemas del cliente como propios', 'Hipersensibilidad a la retroalimentación negativa'],
        advice: 'También puede destacar como coach, en talleres grupales o como ponente de seminarios. Es importante respetar el ritmo del otro y cultivar la paciencia.'
      }
    },
    careerPath: [
      'Asistente de consejería',
      'Psicólogo general sanitario / Psicólogo clínico',
      'Consejero sénior',
      'Consejero en consulta privada',
      'Director de un centro de consejería'
    ],
    famousPeople: [
      { name: 'Carl Rogers', type: 'INFP', achievement: 'Fundador de la terapia centrada en el cliente' },
      { name: 'Carl Jung', type: 'INFJ', achievement: 'Fundador de la psicología analítica' }
    ],
    relatedCareers: ['social-worker', 'hr-specialist', 'coach']
  },
  'data-scientist': {
    slug: 'data-scientist',
    name: 'Científico de datos',
    category: 'IT y tecnología',
    description: 'Los científicos de datos son especialistas que analizan y procesan macrodatos para extraer conocimiento útil que ayude a resolver problemas de negocio y a tomar decisiones. Se necesitan habilidades de matemáticas, estadística y programación.',
    requiredSkills: [
      'Conocimientos avanzados de estadística y matemáticas',
      'Conocimientos de aprendizaje automático e IA',
      'Programación (Python, R, SQL)',
      'Habilidades de visualización de datos',
      'Capacidad de comprender los problemas de negocio',
      'Pensamiento lógico'
    ],
    suitableTypes: [
      { type: 'INTP', rating: 5, reason: 'Construcción de modelos teóricos complejos y descubrimiento de patrones esenciales' },
      { type: 'INTJ', rating: 5, reason: 'Perspectivas estratégicas basadas en datos y construcción de modelos predictivos' },
      { type: 'ISTP', rating: 4, reason: 'Procesamiento eficiente de datos y dominio de herramientas' },
      { type: 'ISTJ', rating: 4, reason: 'Procesamiento preciso de datos y análisis detallado' },
      { type: 'ENTJ', rating: 4, reason: 'Capacidad de vincular los resultados analíticos directamente con la estrategia de negocio' }
    ],
    typeAnalysis: {
      'INTP': {
        strengths: ['Desarrollo de nuevos métodos analíticos que rompen con los esquemas existentes', 'Comprensión de algoritmos complejos', 'Investigación de causas fundamentales'],
        weaknesses: ['Escaso interés por la aplicación práctica de los resultados', 'Aversión a repetir tareas simples', 'Un nivel de abstracción demasiado alto en sus explicaciones'],
        advice: 'Le convienen ámbitos donde pueda profundizar técnicamente, como la investigación en IA o el desarrollo de algoritmos. Reserva tiempo para hablar con el lado de negocio y ten presente la utilidad práctica.'
      },
      'INTJ': {
        strengths: ['Construcción de modelos predictivos a partir de los resultados del análisis', 'Diseño eficiente de análisis orientado a objetivos', 'Estrategia de datos con visión de conjunto'],
        weaknesses: ['Falta de flexibilidad ante las excepciones en los datos', 'Conflicto interno cuando la intuición contradice los datos', 'Ignora los factores emocionales de los demás'],
        advice: 'Destaca en puestos cercanos a la inteligencia de negocio (BI) o la estrategia corporativa. Ten en cuenta también el factor «humano» que hay detrás de los datos.'
      },
      'ISTJ': {
        strengths: ['Verificación y limpieza de la integridad de los datos', 'Precisión en la elaboración de informes periódicos', 'Análisis comparativo con datos históricos'],
        weaknesses: ['Adaptación a tendencias de datos impredecibles', 'Resistencia a adoptar nuevas herramientas analíticas', 'Se fija demasiado en los detalles y pierde la visión de conjunto'],
        advice: 'Le convienen tareas donde la fiabilidad es clave, como la ingeniería de datos, el control de calidad o la elaboración de informes periódicos. Aprende también de forma activa nuevos métodos analíticos.'
      }
    },
    careerPath: [
      'Analista de datos',
      'Científico de datos junior',
      'Científico de datos sénior',
      'Científico de datos líder',
      'CDO (Director de datos)'
    ],
    famousPeople: [
      { name: 'Geoffrey Hinton', type: 'INTP', achievement: 'Padre del deep learning' },
      { name: 'Ada Lovelace', type: 'ENTP', achievement: 'Primera programadora de la historia' }
    ],
    relatedCareers: ['software-engineer', 'financial-analyst', 'researcher']
  }
};
