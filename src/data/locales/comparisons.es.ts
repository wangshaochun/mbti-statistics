import type { TypeComparison } from '../comparisons';

export const comparisonDatabaseEs: Record<string, TypeComparison> = {
  'infp-infj': {
    type1: 'INFP',
    type2: 'INFJ',
    slug: 'infp-infj',
    summary: 'INFP e INFJ son ambos introvertidos, intuitivos y dan importancia al juicio afectivo, por lo que a primera vista parecen similares; sin embargo, las diferencias en sus funciones cognitivas hacen que sus enfoques del procesamiento de la información y de la toma de decisiones sean muy distintos.',
    keyDifferences: [
      {
        aspect: 'Función dominante',
        type1Trait: 'Fi (sentimiento introvertido): juzga según sus valores internos',
        type2Trait: 'Ni (intuición introvertida): prioriza la perspicacia profunda y la visión'
      },
      {
        aspect: 'Toma de decisiones',
        type1Trait: 'Antepone sus valores personales y la autenticidad',
        type2Trait: 'Da importancia a la visión global y a la armonía'
      },
      {
        aspect: 'Planificación',
        type1Trait: 'Flexible y fluido (tipo P); explora posibilidades hasta el último momento antes del plazo',
        type2Trait: 'Planificador y estructurado (tipo J); decide de antemano y así obtiene seguridad'
      },
      {
        aspect: 'Expresión',
        type1Trait: 'Siente emociones intensas por dentro, pero las expresa poco; se expresa mediante el arte',
        type2Trait: 'Expresa consideración hacia los demás y crea activamente armonía'
      },
      {
        aspect: 'Búsqueda del ideal',
        type1Trait: 'Un ideal basado en la autenticidad personal y la autoexpresión',
        type2Trait: 'Un ideal basado en el impacto social y el crecimiento de las personas'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Fi (sentimiento introvertido)', 'Ne (intuición extravertida)', 'Si (sensación introvertida)', 'Te (pensamiento extravertido)'],
      type2Stack: ['Ni (intuición introvertida)', 'Fe (sentimiento extravertido)', 'Ti (pensamiento introvertido)', 'Se (sensación extravertida)'],
      analysis: 'El INFP, con Fi-Ne, explora diversas posibilidades a partir de sus valores personales. El INFJ, con Ni-Fe, traza una visión unificada y la materializa en armonía con los demás. Por esta diferencia, el INFP prioriza la «autenticidad personal» y el INFJ «la armonía y el crecimiento del grupo».'
    },
    careerDifferences: {
      type1Careers: ['Escritor', 'Consejero', 'Artista', 'Redactor', 'Trabajador social'],
      type2Careers: ['Consejero psicológico', 'Docente', 'Coach', 'Consultor de desarrollo organizacional', 'Gerente de RR. HH.'],
      overlap: ['Consejería', 'Educación', 'Escritura', 'Ámbito creativo'],
      explanation: 'El INFP prefiere trabajos creativos donde pueda aprovechar la autoexpresión y la autenticidad personales. El INFJ busca roles que apoyen el crecimiento de las personas y generen un impacto a largo plazo en organizaciones y comunidades.'
    },
    relationshipStyle: {
      type1Style: 'Busca una conexión emocional profunda, pero también valora la independencia y el espacio personal. Da importancia a la autenticidad y a la afinidad de valores con su pareja.',
      type2Style: 'Busca una conexión espiritual profunda y un entendimiento mutuo. Quiere apoyar el crecimiento de su pareja y compartir una visión a largo plazo.',
      comparison: 'Ambos tipos buscan relaciones profundas, pero el INFP da importancia a «poder ser uno mismo tal como es» y el INFJ a «poder crecer juntos».'
    },
    commonMisconceptions: [
      'Ambos son idealistas, pero el INFP persigue un ideal basado en sus valores personales y el INFJ un ideal que incluye el impacto social',
      'El INFP parece emocional pero es interior; el INFJ parece sereno pero es sensible a las emociones de los demás',
      'Ambos son introvertidos, pero el INFJ se adapta más fácilmente a las situaciones sociales gracias a su Fe (sentimiento extravertido)',
      'El INFP parece indeciso pero está explorando posibilidades; el INFJ decide rápido, aunque luego puede tener dudas'
    ],
    howToDistinguish: [
      {
        question: '¿Cómo te sientes respecto a los plazos y la planificación?',
        type1Answer: 'INFP: los plazos son una presión, pero quiere explorar posibilidades hasta el último momento. Prefiere que los planes puedan cambiar con flexibilidad.',
        type2Answer: 'INFJ: se queda tranquilo si planifica de antemano y termina antes del plazo. Los cambios no previstos le estresan.'
      },
      {
        question: '¿Cuáles son tus criterios de valores y de decisión?',
        type1Answer: 'INFP: sus valores internos y su autenticidad. «¿Es correcto para mí? ¿Puedo ser yo mismo?»',
        type2Answer: 'INFJ: la visión global y la armonía. «¿Tendrá esto un impacto positivo en las personas a largo plazo?»'
      },
      {
        question: '¿Cómo te relacionas con los demás?',
        type1Answer: 'INFP: prefiere las relaciones profundas de uno a uno. En grupo tiende a ser observador. Guarda sus emociones para sí.',
        type2Answer: 'INFJ: percibe y atiende las emociones de los demás. Trata de crear armonía en el grupo. Quiere apoyar el crecimiento de los demás.'
      },
      {
        question: '¿Cuál es tu estilo de procesar la información?',
        type1Answer: 'INFP: considera varias posibilidades a la vez (Ne). Amplía su imaginación con «¿y si...?».',
        type2Answer: 'INFJ: converge en una visión profunda (Ni). Comprende de forma intuitiva: «Esto va a ocurrir así».'
      }
    ]
  },

  'intj-entj': {
    type1: 'INTJ',
    type2: 'ENTJ',
    slug: 'intj-entj',
    summary: 'INTJ y ENTJ son ambos intuitivos y pensadores, estratégicos y lógicos, pero la diferencia en la dirección de su energía (introvertida/extravertida) hace que su estilo de liderazgo y su enfoque de la ejecución sean distintos.',
    keyDifferences: [
      {
        aspect: 'Fuente de energía',
        type1Trait: 'Introvertido (I): se recarga con tiempo a solas para pensar y prefiere trabajar de forma independiente',
        type2Trait: 'Extravertido (E): se recarga con la interacción y obtiene vitalidad de liderar equipos'
      },
      {
        aspect: 'Liderazgo',
        type1Trait: 'Estratega en la sombra; ejerce influencia como experto',
        type2Trait: 'Líder en primera línea; dirige toda la organización'
      },
      {
        aspect: 'Toma de decisiones',
        type1Trait: 'Analiza con calma antes de decidir (prioriza Ni)',
        type2Trait: 'Decide rápido y pasa a la acción (prioriza Te)'
      },
      {
        aspect: 'Comunicación',
        type1Trait: 'Mínima y necesaria; prefiere conversaciones profundas',
        type2Trait: 'Activa; construye redes amplias'
      },
      {
        aspect: 'Enfoque',
        type1Trait: 'Visión y estrategia a largo plazo (Ni-Te)',
        type2Trait: 'Ejecución y resultados (Te-Ni)'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Ni (intuición introvertida)', 'Te (pensamiento extravertido)', 'Fi (sentimiento introvertido)', 'Se (sensación extravertida)'],
      type2Stack: ['Te (pensamiento extravertido)', 'Ni (intuición introvertida)', 'Se (sensación extravertida)', 'Fi (sentimiento introvertido)'],
      analysis: 'El INTJ traza estrategias a partir de una perspicacia profunda con Ni-Te y las ejecuta de forma lógica. El ENTJ prioriza la ejecución eficiente con Te-Ni y sostiene una visión que la respalda. Esta diferencia en el orden de las funciones genera la diferencia de enfoque.'
    },
    careerDifferences: {
      type1Careers: ['Consultor estratégico', 'Arquitecto de sistemas', 'Investigador', 'Analista de inversiones', 'Especialista'],
      type2Careers: ['CEO', 'Directivo', 'Gestor de proyectos', 'Emprendedor', 'Político'],
      overlap: ['Consultoría de gestión', 'Planificación estratégica', 'Directivo de TI', 'Desarrollo de negocio'],
      explanation: 'El INTJ prefiere roles donde aprovechar su conocimiento especializado y su visión propia. El ENTJ busca roles para liderar organizaciones e impulsar una ejecución a gran escala.'
    },
    relationshipStyle: {
      type1Style: 'Prefiere un círculo reducido de relaciones profundas. Respeta la independencia de su pareja y busca estímulo intelectual.',
      type2Style: 'Sociable y con una red amplia de contactos. Quiere alcanzar objetivos junto a su pareja.',
      comparison: 'Ambos tipos valoran la eficiencia y la lógica, pero el INTJ aporta una profundidad serena a la relación y el ENTJ un liderazgo activo.'
    },
    commonMisconceptions: [
      'Ambos son estratégicos, pero el INTJ parte de la visión y el ENTJ de la ejecución',
      'El INTJ es introvertido, pero tiene opiniones claras. El ENTJ es extravertido e influye de forma activa',
      'Ambos expresan poco sus emociones, pero el INTJ tiene valores profundos gracias a Fi (sentimiento introvertido) y el ENTJ prioriza la eficiencia',
      'El INTJ es perfeccionista; el ENTJ es pragmático y orientado a resultados'
    ],
    howToDistinguish: [
      {
        question: '¿Cómo te sientes respecto a los roles de liderazgo?',
        type1Answer: 'INTJ: asume el liderazgo si es necesario, pero prefiere contribuir como experto en segundo plano. No le gusta estar ante mucha gente.',
        type2Answer: 'ENTJ: asume el liderazgo de forma natural y da un paso al frente. Liderar una organización le resulta muy gratificante.'
      },
      {
        question: '¿Cómo es tu proceso de toma de decisiones?',
        type1Answer: 'INTJ: analiza con calma, comprende el panorama completo y luego decide. Le cuesta que le metan prisa.',
        type2Answer: 'ENTJ: decide rápido y pasa enseguida a la acción. Prioriza la acción sobre el análisis.'
      },
      {
        question: '¿Cómo recargas energía?',
        type1Answer: 'INTJ: se sumerge en la lectura o la reflexión a solas. Las actividades sociales le cansan.',
        type2Answer: 'ENTJ: obtiene energía de reunirse con gente, debatir e impulsar proyectos.'
      },
      {
        question: '¿Cuál es tu papel en un equipo?',
        type1Answer: 'INTJ: contribuye como experto en planificación estratégica y resolución de problemas. Prefiere trabajar de forma independiente.',
        type2Answer: 'ENTJ: dirige el conjunto como líder del equipo y motiva a sus miembros.'
      }
    ]
  },

  'enfp-enfj': {
    type1: 'ENFP',
    type2: 'ENFJ',
    slug: 'enfp-enfj',
    summary: 'ENFP y ENFJ son ambos extravertidos e intuitivos y dan importancia a las relaciones con los demás, pero la diferencia en su criterio de decisión (sentimiento frente a percepción) hace que su enfoque y sus prioridades sean distintos.',
    keyDifferences: [
      {
        aspect: 'Función dominante',
        type1Trait: 'Ne (intuición extravertida): prioriza la exploración de posibilidades',
        type2Trait: 'Fe (sentimiento extravertido): prioriza la armonía y las necesidades de los demás'
      },
      {
        aspect: 'Planificación',
        type1Trait: 'Flexible y espontáneo (tipo P); disfruta del cambio',
        type2Trait: 'Planificador y organizado (tipo J); prefiere la estructura'
      },
      {
        aspect: 'Enfoque',
        type1Trait: 'Ideas y posibilidades: «¡Esto también se puede hacer!»',
        type2Trait: 'El crecimiento y la armonía de las personas: «Que todos sean felices»'
      },
      {
        aspect: 'Toma de decisiones',
        type1Trait: 'Se basa en sus valores personales (Fi)',
        type2Trait: 'Tiene en cuenta la armonía del grupo (Fe)'
      },
      {
        aspect: 'Ejecución',
        type1Trait: 'Impulsivo; se interesa por varios proyectos',
        type2Trait: 'Planificado; da importancia a una ejecución coherente'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Ne (intuición extravertida)', 'Fi (sentimiento introvertido)', 'Te (pensamiento extravertido)', 'Si (sensación introvertida)'],
      type2Stack: ['Fe (sentimiento extravertido)', 'Ni (intuición introvertida)', 'Se (sensación extravertida)', 'Ti (pensamiento introvertido)'],
      analysis: 'El ENFP explora nuevas posibilidades con Ne-Fi y decide según sus valores personales. El ENFJ prioriza la armonía de las personas con Fe-Ni y guía con una visión a largo plazo. Por esta diferencia, el ENFP es un «explorador» y el ENFJ un «guía».'
    },
    careerDifferences: {
      type1Careers: ['Especialista en marketing', 'Creador', 'Innovador', 'Periodista', 'Consultor'],
      type2Careers: ['Docente', 'Coach', 'Especialista de RR. HH.', 'Líder de ONG', 'Consejero'],
      overlap: ['Puestos de comunicación', 'Ámbito creativo', 'Coaching', 'Team building'],
      explanation: 'El ENFP prefiere roles donde aprovechar su creatividad y sus nuevas ideas. El ENFJ busca roles para apoyar el crecimiento de las personas y crear armonía en las organizaciones.'
    },
    relationshipStyle: {
      type1Style: 'Apasionado y espontáneo. Quiere disfrutar de nuevas experiencias con su pareja. También valora la independencia.',
      type2Style: 'Entregado y comprensivo. Quiere apoyar el crecimiento de su pareja y construir una relación armoniosa.',
      comparison: 'Ambos tipos son cálidos y emocionales, pero el ENFP busca en la relación una exploración libre y el ENFJ un crecimiento estable.'
    },
    commonMisconceptions: [
      'Ambos son sociables, pero el ENFP se relaciona por curiosidad y el ENFJ por consideración hacia los demás',
      'El ENFP parece libre y despreocupado, pero tiene valores profundos. El ENFJ es planificador y muy responsable',
      'Ambos son idealistas, pero el ENFP persigue posibilidades y el ENFJ el crecimiento de las personas',
      'El ENFP tiene muchos intereses y un foco disperso. El ENFJ avanza hacia objetivos coherentes'
    ],
    howToDistinguish: [
      {
        question: '¿Cómo te sientes respecto a los planes y los plazos?',
        type1Answer: 'ENFP: prefiere la flexibilidad. Los planes deben poder cambiar para adaptarse a nuevas ideas.',
        type2Answer: 'ENFJ: planificar de antemano le da tranquilidad. Quiere cumplir los plazos y asumir su responsabilidad.'
      },
      {
        question: '¿Cuál es tu criterio para tomar decisiones?',
        type1Answer: 'ENFP: sus propios valores e intuición. «¿Tiene esto sentido para mí?»',
        type2Answer: 'ENFJ: la armonía del grupo y el impacto en las personas. «¿Es esto bueno para todos?»'
      },
      {
        question: '¿Cuál es tu papel en un grupo?',
        type1Answer: 'ENFP: aporta ideas y anima el ambiente. Ofrece perspectivas nuevas.',
        type2Answer: 'ENFJ: cohesiona al grupo y crea un entorno donde todos puedan participar. Asume el liderazgo.'
      },
      {
        question: '¿Cómo centras tu atención?',
        type1Answer: 'ENFP: persigue varios proyectos e intereses a la vez. Quiere ampliar posibilidades.',
        type2Answer: 'ENFJ: avanza de forma planificada hacia objetivos coherentes. Quiere apoyar el crecimiento de las personas.'
      }
    ]
  },

  'istj-isfj': {
    type1: 'ISTJ',
    type2: 'ISFJ',
    slug: 'istj-isfj',
    summary: 'ISTJ e ISFJ son ambos introvertidos, sensoriales y con un fuerte sentido de la responsabilidad, pero la diferencia en su criterio de decisión (pensamiento frente a sentimiento) hace que su enfoque de la toma de decisiones y sus prioridades sean distintos.',
    keyDifferences: [
      {
        aspect: 'Criterio de decisión',
        type1Trait: 'Te (pensamiento extravertido): prioriza la lógica y la eficiencia',
        type2Trait: 'Fe (sentimiento extravertido): prioriza la armonía y los sentimientos de los demás'
      },
      {
        aspect: 'Toma de decisiones',
        type1Trait: 'Se basa en hechos objetivos y reglas',
        type2Trait: 'Da importancia al impacto en las personas y a la consideración emocional'
      },
      {
        aspect: 'Comunicación',
        type1Trait: 'Directa y centrada en los hechos; comunica lo necesario',
        type2Trait: 'Cálida y considerada; tiene en cuenta los sentimientos del otro'
      },
      {
        aspect: 'Ante los conflictos',
        type1Trait: 'Debate de forma lógica y busca una solución',
        type2Trait: 'Evita el conflicto y trata de mantener la armonía'
      },
      {
        aspect: 'Enfoque del trabajo',
        type1Trait: 'La finalización de las tareas y la eficiencia',
        type2Trait: 'El apoyo a las personas y la cooperación'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Si (sensación introvertida)', 'Te (pensamiento extravertido)', 'Fi (sentimiento introvertido)', 'Ne (intuición extravertida)'],
      type2Stack: ['Si (sensación introvertida)', 'Fe (sentimiento extravertido)', 'Ti (pensamiento introvertido)', 'Ne (intuición extravertida)'],
      analysis: 'Ambos tienen Si como función dominante y dan importancia a las experiencias pasadas y a los métodos consolidados, pero el ISTJ decide con Te (lógica y eficiencia) y el ISFJ con Fe (armonía y consideración). Esta diferencia genera respuestas distintas ante una misma situación.'
    },
    careerDifferences: {
      type1Careers: ['Contable', 'Ingeniero', 'Auditor', 'Gestor de proyectos', 'Especialista jurídico'],
      type2Careers: ['Enfermero/a', 'Docente', 'Trabajo administrativo', 'Atención al cliente', 'Responsable de RR. HH.'],
      overlap: ['Puestos directivos', 'Control de calidad', 'Gestión organizacional', 'Profesiones tradicionales'],
      explanation: 'El ISTJ prefiere roles que valoran la lógica y los sistemas. El ISFJ busca roles para apoyar a las personas y crear armonía.'
    },
    relationshipStyle: {
      type1Style: 'Sincero y con un fuerte sentido de la responsabilidad. Demuestra su amor con apoyo práctico. Expresa poco sus emociones.',
      type2Style: 'Entregado y cálido. Es sensible a las necesidades del otro y muestra una consideración minuciosa.',
      comparison: 'Ambos tipos son leales y buscan estabilidad, pero el ISTJ apoya de forma práctica y el ISFJ de forma emocional.'
    },
    commonMisconceptions: [
      'Ambos tienen un fuerte sentido de la responsabilidad, pero el ISTJ prioriza las reglas y el ISFJ a las personas',
      'El ISTJ parece frío, pero es sincero. El ISFJ es cálido y se preocupa por los demás',
      'Ambos son tradicionales, pero el ISTJ valora la eficiencia y el ISFJ la armonía',
      'El ISTJ es estricto; el ISFJ es flexible (por consideración hacia los demás)'
    ],
    howToDistinguish: [
      {
        question: '¿Cómo reaccionas ante un conflicto o un problema?',
        type1Answer: 'ISTJ: debate de forma lógica basándose en hechos y reglas, y busca una solución.',
        type2Answer: 'ISFJ: evita el conflicto y prioriza el compromiso y la armonía. No quiere herir los sentimientos del otro.'
      },
      {
        question: '¿Cuál es tu criterio para tomar decisiones?',
        type1Answer: 'ISTJ: la lógica, la eficiencia y las reglas existentes. «¿Es esto lo más racional?»',
        type2Answer: 'ISFJ: el impacto en las personas y la consideración emocional. «¿Herirá esto al otro?»'
      },
      {
        question: '¿Cuál es tu papel en un equipo?',
        type1Answer: 'ISTJ: completa las tareas con eficiencia y garantiza la calidad. Da importancia al cumplimiento de las reglas.',
        type2Answer: 'ISFJ: apoya a los miembros del equipo y crea un entorno armonioso.'
      },
      {
        question: '¿Cómo das retroalimentación?',
        type1Answer: 'ISTJ: directa y basada en hechos. Señala con claridad los puntos de mejora.',
        type2Answer: 'ISFJ: amable y considerada. Lo comunica sin herir los sentimientos del otro.'
      }
    ]
  },
  'intp-intj': {
    type1: 'INTP',
    type2: 'INTJ',
    slug: 'intp-intj',
    summary: 'INTP e INTJ comparten una gran curiosidad intelectual y son tipos «arquitectos» lógicos, pero el INTP prefiere comprender los procesos y explorar con flexibilidad, mientras que el INTJ da importancia a alcanzar resultados y a una ejecución eficiente.',
    keyDifferences: [
      {
        aspect: 'Enfoque del pensamiento',
        type1Trait: 'Ti (pensamiento introvertido): persigue definiciones precisas y coherencia de la lógica interna',
        type2Trait: 'Te (pensamiento extravertido): persigue efectos prácticos y la eficiencia de los sistemas externos'
      },
      {
        aspect: 'Procesamiento de la información',
        type1Trait: 'Ne (intuición extravertida): divergente. Considera todas las posibilidades y mantiene opciones abiertas',
        type2Trait: 'Ni (intuición introvertida): convergente. Reduce a la mejor conclusión y avanza hacia la meta'
      },
      {
        aspect: 'Planificación',
        type1Trait: 'Tipo P: flexible e improvisador. Disfruta de los descubrimientos inesperados',
        type2Trait: 'Tipo J: planificador y decidido. Quiere reducir y controlar la incertidumbre'
      },
      {
        aspect: 'Comunicación',
        type1Trait: 'Detallada y precisa, aunque puede tardar en llegar a una conclusión',
        type2Trait: 'Concisa y orientada a conclusiones. Tiende a rechazar las conversaciones sin propósito'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Ti (pensamiento introvertido)', 'Ne (intuición extravertida)', 'Si (sensación introvertida)', 'Fe (sentimiento extravertido)'],
      type2Stack: ['Ni (intuición introvertida)', 'Te (pensamiento extravertido)', 'Fi (sentimiento introvertido)', 'Se (sensación extravertida)'],
      analysis: 'El INTP, con Ti-Ne, da importancia a comprender los mecanismos («¿por qué ocurre esto?») y a explorar posibilidades. El INTJ, con Ni-Te, da importancia a construir y ejecutar una visión («¿cómo se puede hacer realidad?»).'
    },
    careerDifferences: {
      type1Careers: ['Investigador', 'Programador', 'Filósofo', 'Profesor universitario', 'Analista de sistemas'],
      type2Careers: ['Estratega corporativo', 'Gestor de proyectos', 'Arquitecto de sistemas', 'Emprendedor', 'Consultor'],
      overlap: ['Ingeniero', 'Científico', 'Analista', 'Puesto técnico'],
      explanation: 'El INTP prefiere entornos de investigación con pocos plazos, donde satisfacer su curiosidad intelectual pura. El INTJ prefiere roles con influencia donde pueda dar forma a su visión y construir y mejorar sistemas.'
    },
    relationshipStyle: {
      type1Style: 'Respeta la autonomía y busca estímulo intelectual. Le cuesta expresar emociones y también espera lógica de su pareja.',
      type2Style: 'Da importancia al compromiso a largo plazo. Busca crecer junto a su pareja y compartir objetivos.',
      comparison: 'El INTP busca «conversaciones interesantes»; el INTJ, «una relación constructiva».'
    },
    commonMisconceptions: [
      'Ambos son inteligentes, pero el INTP tiene alma de académico y el INTJ de estratega',
      'El INTP parece indeciso, pero está reuniendo información. El INTJ parece terco, pero tiene una visión',
      'El INTP se obsesiona con las definiciones precisas; el INTJ con la estructura general'
    ],
    howToDistinguish: [
      {
        question: '¿Cómo abordas la resolución de un problema?',
        type1Answer: 'INTP: comprende los principios fundamentales y analiza desde todos los ángulos. A veces prioriza la corrección teórica sobre la utilidad práctica de la solución.',
        type2Answer: 'INTJ: identifica la solución más eficiente y eficaz, y traza un plan de ejecución. No le interesan las teorías que no sirven.'
      },
      {
        question: '¿Cómo reaccionas cuando llega información nueva?',
        type1Answer: 'INTP: la recibe con gusto («¡Interesante! Quizá pueda corregir mis teorías») y reconsidera.',
        type2Answer: 'INTJ: siente que «estorba al plan» o juzga al instante si ayuda a alcanzar el objetivo.'
      }
    ]
  },
  'isfp-infp': {
    type1: 'ISFP',
    type2: 'INFP',
    slug: 'isfp-infp',
    summary: 'ISFP e INFP comparten el sentimiento introvertido (Fi) como función dominante, por lo que valoran los valores personales y la autenticidad; sin embargo, el ISFP da importancia a la experiencia sensorial en el mundo real y el INFP al significado y las posibilidades en el mundo ideal.',
    keyDifferences: [
      {
        aspect: 'Foco de la percepción',
        type1Trait: 'Se (sensación extravertida): la experiencia del «aquí y ahora», la belleza y la acción concreta',
        type2Trait: 'Ne (intuición extravertida): las posibilidades futuras, el significado y las ideas abstractas'
      },
      {
        aspect: 'Forma de expresión',
        type1Trait: 'Expresión visual y física (moda, arte, acción)',
        type2Trait: 'Expresión verbal y conceptual (poesía, relatos, metáforas)'
      },
      {
        aspect: 'Objetos de interés',
        type1Trait: 'Experiencias concretas, la naturaleza, los animales y la artesanía',
        type2Trait: 'La psicología humana, la filosofía, los problemas sociales y la fantasía'
      },
      {
        aspect: 'Estilo de acción',
        type1Trait: 'Práctico y muy adaptable. Primero lo intenta',
        type2Trait: 'Soñador y persigue ideales. Reflexiona profundamente antes de actuar'
      }
    ],
    cognitiveFunctions: {
      type1Stack: ['Fi (sentimiento introvertido)', 'Se (sensación extravertida)', 'Ni (intuición introvertida)', 'Te (pensamiento extravertido)'],
      type2Stack: ['Fi (sentimiento introvertido)', 'Ne (intuición extravertida)', 'Si (sensación introvertida)', 'Te (pensamiento extravertido)'],
      analysis: 'Ambos valoran con Fi la «identidad propia», pero el ISFP disfruta y expresa el mundo a través de los cinco sentidos con Se. El INFP expande el mundo en su interior con Ne y busca el significado.'
    },
    careerDifferences: {
      type1Careers: ['Diseñador de moda', 'Chef', 'Veterinario', 'Artesano', 'Asesor de interiorismo'],
      type2Careers: ['Escritor', 'Consejero psicológico', 'Editor', 'Activista de derechos humanos', 'Filósofo'],
      overlap: ['Artista', 'Músico', 'Trabajos relacionados con la sanación', 'Puesto creativo'],
      explanation: 'El ISFP prefiere trabajos prácticos donde aprovechar su sentido estético concreto. El INFP prefiere trabajos que manejan palabras y conceptos y que tocan el corazón de las personas.'
    },
    relationshipStyle: {
      type1Style: 'Demuestra su amor con acciones y regalos más que con palabras. Quiere pasar momentos agradables con su pareja.',
      type2Style: 'Busca una conexión espiritual profunda y el diálogo. Quiere compartir los sueños e ideales de ambos.',
      comparison: 'El ISFP busca «una conexión sensorial»; el INFP, «una conexión espiritual».'
    },
    commonMisconceptions: [
      'Ambos son artistas, pero el ISFP es visual y el INFP literario',
      'Puede parecer que el ISFP no es realista, pero en realidad tiene una capacidad de observación muy aguda',
      'El INFP parece débil, pero se vuelve muy fuerte cuando defiende sus convicciones'
    ],
    howToDistinguish: [
      {
        question: '¿Qué te apetece hacer un día libre?',
        type1Answer: 'ISFP: comer algo delicioso, ir a la naturaleza o disfrutar de las compras.',
        type2Answer: 'INFP: leer en una cafetería, dejarse llevar por la imaginación o mantener una conversación profunda.'
      },
      {
        question: '¿Qué opinas de las teorías abstractas y la filosofía?',
        type1Answer: 'ISFP: si no se relacionan con la vida real, no le interesan demasiado. Prefiere lo concreto y lo visible.',
        type2Answer: 'INFP: le interesan mucho. Le gusta pensar en el sentido de la vida y en la psicología del universo.'
      }
    ]
  }
};
