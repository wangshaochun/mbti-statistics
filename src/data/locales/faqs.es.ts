import type { FAQItem } from '../faqs';

export const faqDataEs: FAQItem[] = [
  // Conceptos básicos del MBTI
  {
    id: 'what-is-mbti',
    question: '¿Qué es el MBTI?',
    answer: 'El MBTI (Indicador de Tipos de Myers-Briggs) es una herramienta de evaluación de la personalidad desarrollada por Katharine Cook Briggs e Isabel Briggs Myers. Basado en la teoría psicológica de Carl Jung, clasifica la personalidad en 16 tipos según la combinación de cuatro dimensiones (E/I, S/N, T/F, J/P). Se utiliza ampliamente para el autoconocimiento, la mejora de las relaciones interpersonales y la elección profesional.',
    category: 'Conceptos básicos del MBTI'
  },
  {
    id: 'mbti-accuracy',
    question: '¿Son exactos los resultados del MBTI?',
    answer: 'Como el MBTI es una evaluación de autoevaluación, los resultados pueden variar según el estado psicológico del momento y la interpretación de las preguntas. Aunque su validez científica es objeto de debate, resulta muy útil como herramienta de autoconocimiento y de comprensión de los demás. Para obtener resultados más precisos, se recomienda realizar la evaluación varias veces o leer las descripciones detalladas de cada tipo y elegir la que mejor se ajuste a uno mismo.',
    category: 'Conceptos básicos del MBTI'
  },
  {
    id: 'cognitive-functions',
    question: '¿Qué son las funciones cognitivas?',
    answer: 'Las funciones cognitivas son ocho funciones psicológicas que explican cómo recibimos la información y cómo tomamos decisiones. Incluyen Se (sensación extravertida), Si (sensación introvertida), Ne (intuición extravertida), Ni (intuición introvertida), Te (pensamiento extravertido), Ti (pensamiento introvertido), Fe (sentimiento extravertido) y Fi (sentimiento introvertido), y cada tipo de MBTI las utiliza en un orden específico. Comprender las funciones cognitivas permite un autoconocimiento más profundo.',
    category: 'Conceptos básicos del MBTI'
  },
  {
    id: 'mbti-vs-big5',
    question: '¿Cuál es la diferencia entre el MBTI y el Big Five?',
    answer: 'El MBTI es una evaluación de tipo categórico que clasifica en 16 tipos y resulta adecuada para comprender las características y tendencias de cada tipo. Por otro lado, el Big Five (apertura, responsabilidad, extraversión, amabilidad y neuroticismo) es una evaluación dimensional que mide cada rasgo con una puntuación. El MBTI es apropiado para el autoconocimiento cotidiano y la comunicación, mientras que el Big Five lo es para la investigación académica y el análisis detallado de la personalidad.',
    category: 'Conceptos básicos del MBTI'
  },

  // Preguntas sobre el test
  {
    id: 'type-change',
    question: '¿Puede cambiar el tipo de MBTI?',
    answer: 'Sí, el tipo de MBTI puede cambiar. Es natural que las tendencias de la personalidad cambien con las experiencias vitales, los cambios de entorno o el crecimiento personal. Especialmente en la juventud (adolescencia y veintitantos), el tipo puede parecer cambiar durante el proceso de autodescubrimiento. Sin embargo, se dice que las tendencias básicas (especialmente la función dominante) son relativamente estables.',
    category: 'Preguntas sobre el test'
  },
  {
    id: 'two-types',
    question: 'Dudo entre dos tipos. ¿Qué debería hacer?',
    answer: 'Si dudas entre dos tipos, prueba lo siguiente: 1) compara las funciones cognitivas de cada tipo y piensa cuál usas con más naturalidad; 2) revisa tus patrones de reacción en momentos de estrés o cansancio; 3) recuerda cómo eras de niño para explorar tus tendencias originales; 4) lee las descripciones detalladas de ambos tipos y elige el que te resulte más cercano en lo profundo. También es posible que seas un tipo límite (con características tanto de E como de I).',
    category: 'Preguntas sobre el test'
  },
  {
    id: 'accurate-diagnosis',
    question: '¿Cómo puedo obtener un diagnóstico más preciso?',
    answer: 'Claves para un diagnóstico preciso: 1) responde con sinceridad en un estado relajado; 2) básate en el comportamiento del «yo real», no en el «yo ideal»; 3) prueba varias pruebas de diagnóstico y compara los resultados; 4) lee las descripciones detalladas de cada tipo y elige la que más te identifique; 5) pide opiniones objetivas a amigos y familiares; 6) dedica tiempo a la autoobservación. También se recomienda realizar la evaluación oficial del MBTI.',
    category: 'Preguntas sobre el test'
  },
  {
    id: 'free-vs-paid',
    question: '¿Cuál es la diferencia entre el test gratuito y el de pago?',
    answer: 'El test gratuito es útil como herramienta introductoria para conocer fácilmente tu tipo. La evaluación oficial de pago del MBTI (Step I, Step II) incluye la interpretación y la retroalimentación de expertos, y ofrece un análisis más detallado (subfacetas, etc.). Si es tu primera vez, se recomienda usar primero el test gratuito para hacerte una idea de tu tipo y, si quieres profundizar, realizar la evaluación oficial.',
    category: 'Preguntas sobre el test'
  },

  // Dudas por tipo
  {
    id: 'introvert-social',
    question: 'Soy introvertido (I), ¿por qué no puedo ser sociable?',
    answer: 'Los introvertidos no carecen de capacidad para ser sociables. La diferencia entre introvertidos y extravertidos está en cómo recargan su energía. Los introvertidos se recargan con el tiempo a solas, mientras que los extravertidos lo hacen interactuando con los demás. Los introvertidos también pueden tener habilidades sociales y disfrutar de la interacción con otras personas. Es importante descansar a tu propio ritmo y disfrutar de la vida social dentro de límites cómodos.',
    category: 'Dudas por tipo'
  },
  {
    id: 'judging-vs-perceiving',
    answer: 'Que el tipo J sea planificado y el tipo P flexible es una tendencia general, pero es posible usar ambas características según la situación. Para que un tipo J aumente su flexibilidad: 1) reserva un «margen flexible» en tus planes; 2) practica soltar el perfeccionismo; 3) interpreta los cambios inesperados como «oportunidades de aprendizaje». Para que un tipo P aumente su planificación: 1) empieza con objetivos pequeños; 2) fija tus propios plazos; 3) utiliza herramientas de gestión de tareas. Lo ideal es poder desarrollar ambas características según la situación.',
    category: 'Dudas por tipo',
    question: 'Soy tipo J pero quiero ser más flexible. Soy tipo P pero quiero ser más planificado.'
  },
  {
    id: 'thinking-vs-feeling',
    question: 'Existe la imagen de que el tipo T es frío y el tipo F es emocional, ¿es cierto?',
    answer: 'Es un malentendido. Las personas de tipo T también tienen emociones, y las de tipo F también piensan de forma lógica. La diferencia está en la «prioridad» a la hora de tomar decisiones. El tipo T tiende a priorizar criterios objetivos y la lógica, mientras que el tipo F tiende a priorizar el impacto en las personas y los valores. El tipo T suele interiorizar sus emociones, y el tipo F tiende a integrar el pensamiento lógico con las emociones. Ambos pueden usar los dos aspectos según la situación, y el equilibrio es importante.',
    category: 'Dudas por tipo'
  },
  {
    id: 'rare-type',
    question: 'Soy un tipo poco común (INFJ, INTJ, etc.) y no me entienden.',
    answer: 'Las personas con tipos poco comunes (alrededor del 2-5% de la población) pueden tener perspectivas y valores diferentes a los de la mayoría, por lo que a veces resultan difíciles de entender. Estrategias: 1) comprende tu tipo y ten confianza; 2) únete a comunidades con el mismo tipo; 3) explica tu forma de pensar a los demás con paciencia; 4) busca entornos donde se acepte la diversidad; 5) aprovecha tu singularidad como fortaleza. No olvides que, precisamente por ser poco común, tienes un valor que solo tú puedes aportar.',
    category: 'Dudas por tipo'
  },

  // Compatibilidad y relaciones
  {
    id: 'compatibility-absolute',
    question: '¿Es imposible llevarse bien con un tipo incompatible?',
    answer: 'No, incluso con tipos considerados «incompatibles» es posible construir una buena relación. La compatibilidad del MBTI muestra tendencias y no es absoluta. Incluso en combinaciones consideradas poco compatibles, entender y respetar las diferencias mutuas y esforzarse en la comunicación puede convertirse, de hecho, en una oportunidad de crecimiento. Lo que importa es la madurez de cada persona, la capacidad de comunicación y el esfuerzo por comprenderse mutuamente.',
    category: 'Compatibilidad y relaciones'
  },
  {
    id: 'same-type-relationship',
    question: '¿Cómo es la compatibilidad entre personas del mismo tipo?',
    answer: 'Las relaciones entre personas del mismo tipo son fáciles de entender y cómodas, pero al compartir los mismos puntos ciegos pueden ofrecer menos oportunidades de crecimiento. Ventajas: comprensión mutua profunda, valores afines y comunicación sencilla. Desventajas: compartir las mismas debilidades, tender a tener una visión limitada y dificultad para repartir roles. Incluso dentro del mismo tipo hay diferencias individuales, por lo que no se puede generalizar. Es importante construir de forma consciente una relación que fomente el crecimiento mutuo y se complemente.',
    category: 'Compatibilidad y relaciones'
  },
  {
    id: 'improve-compatibility',
    question: '¿Cómo puedo mejorar la compatibilidad?',
    answer: 'Claves para mejorar la compatibilidad: 1) comprende el tipo de MBTI de la otra persona y aprende de su perspectiva; 2) reconoce y ajusta las diferencias en el estilo de comunicación; 3) reconoce las fortalezas mutuas y compense las debilidades; 4) en caso de conflicto, habla con calma y busca puntos en común; 5) revisa periódicamente la relación y habla de posibles mejoras; 6) madura como persona y aumenta tu flexibilidad. Es importante ver las diferencias de tipo no como «errores», sino como «diversidad».',
    category: 'Compatibilidad y relaciones'
  },
  {
    id: 'work-compatibility',
    question: '¿Cómo debo relacionarme con alguien con quien no congenio en el trabajo?',
    answer: 'Estrategias en el trabajo: 1) comprende las fortalezas y motivaciones del tipo de la otra persona; 2) aclara el reparto de roles y minimiza las interferencias; 3) adapta tu forma de comunicarte a la otra persona (correo electrónico o cara a cara, etc.); 4) no te dejes llevar por las emociones y dialoga basándote en hechos y objetivos; 5) si es necesario, pide la mediación de un tercero (como un superior); 6) asume la relación como algo profesional. No es necesaria una compatibilidad perfecta; lo importante es centrarse en alcanzar los objetivos laborales.',
    category: 'Compatibilidad y relaciones'
  },

  // Carrera y elección profesional
  {
    id: 'career-change',
    question: 'Trabajo en una profesión que no encaja con mi tipo, ¿debería cambiar de trabajo?',
    answer: 'Incluso en una profesión que «no encaja» con tu tipo, es posible aumentar la satisfacción con ingenio. Antes de considerar un cambio de trabajo: 1) busca áreas en tu trabajo actual donde puedas aprovechar tus fortalezas; 2) consulta con tu superior la posibilidad de ajustar tus funciones o tareas; 3) realiza actividades que se ajusten a ti en trabajos secundarios o pasatiempos; 4) amplía tus horizontes laborales mejorando tus habilidades. Si aun así no estás satisfecho, considera cambiar de trabajo comparando con tus valores y estilo de vida. El MBTI es solo una referencia; lo importante es tomar la decisión final de forma integral.',
    category: 'Carrera y elección profesional'
  },
  {
    id: 'multiple-careers',
    question: 'Hay demasiadas profesiones recomendadas para mi tipo y no puedo elegir.',
    answer: 'Pasos para elegir una profesión: 1) aclara tus valores (ingresos, estabilidad, creatividad, contribución social, etc.); 2) haz un inventario de tus habilidades y experiencias; 3) reduce a unas tres áreas de interés; 4) habla con personas que ejerzan esa profesión (entrevistas); 5) pruébalo con prácticas o proyectos de corta duración; 6) piensa en una trayectoria profesional a largo plazo. Las profesiones recomendadas por el MBTI son solo una referencia; en última instancia, decide considerando de forma integral tus intereses, valores y entorno.',
    category: 'Carrera y elección profesional'
  },
  {
    id: 'entrepreneur-type',
    question: '¿Hay algún tipo adecuado para emprender?',
    answer: 'Todos los tipos tienen potencial para emprender, pero los enfoques difieren. En general, se dice que ENTJ, ENTP, ESTJ y ESTP son frecuentes entre emprendedores, pero INFP, INFJ, INTJ y otros también triunfan con su propia visión. Lo importante es: 1) elegir un modelo de negocio que aproveche tus fortalezas; 2) encontrar un equipo o socio que compense tus debilidades; 3) aprendizaje y adaptación continuos; 4) autogestión y manejo del estrés. Independientemente del tipo, la pasión, la perseverancia y la flexibilidad son la clave del éxito.',
    category: 'Carrera y elección profesional'
  },

  // Malentendidos habituales
  {
    id: 'mbti-limiting',
    question: '¿Existe el riesgo de que el MBTI encasille a las personas?',
    answer: 'Si se utiliza el MBTI como una «etiqueta fija», ciertamente existe el riesgo de encasillar a las personas. Sin embargo, si se entiende correctamente, se convierte en una herramienta de autoconocimiento y crecimiento. Puntos a tener en cuenta: 1) el tipo es una «tendencia» y no algo «absoluto»; 2) las personas pueden actuar con flexibilidad según la situación; 3) hay grandes diferencias individuales dentro de un mismo tipo; 4) el crecimiento y el cambio siempre son posibles; 5) no uses el tipo como excusa. Usemos el MBTI como una herramienta para ampliar posibilidades.',
    category: 'Malentendidos habituales'
  },
  {
    id: 'ambivert',
    question: '¿Existen los «ambivertidos», que no son ni extravertidos ni introvertidos?',
    answer: 'Sí, muchas personas no son extravertidas ni introvertidas puras, sino que muestran ambas características según la situación (ambiversión). El MBTI muestra la tendencia principal, pero las personas con puntuaciones intermedias en E/I tienen ambas características bien equilibradas. Lo importante es: 1) conocer tu forma de recuperar energía; 2) usar una u otra según la situación; 3) no forzarte a encajar en un solo lado. Poder aprovechar ambas características con flexibilidad es una fortaleza.',
    category: 'Malentendidos habituales'
  },
  {
    id: 'mbti-excuse',
    question: '¿No es malo usar el MBTI como excusa?',
    answer: 'Conviene evitar usar el MBTI como excusa para eludir oportunidades de crecimiento. Ejemplo: «Soy tipo P, así que no puedo planificar» o «Soy tipo T, así que es normal que no sepa expresar emociones». Sin embargo, comprender tus tendencias naturales y crecer de una manera que se adapte a ellas es beneficioso. Ejemplo: «A mí, como tipo P, me funciona establecer plazos pequeños» o «Yo, como tipo T, organizo mis emociones de forma lógica antes de expresarlas». Aprovechemos el MBTI como herramienta para el autoconocimiento y para diseñar estrategias adecuadas.',
    category: 'Malentendidos habituales'
  }
];
