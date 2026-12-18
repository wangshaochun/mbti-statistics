import type { CharacterItem, CharacterSeries } from '../characters';

export const characterSeriesEs: CharacterSeries[] = [
  { key: 'all', label: 'Todos' },
  { key: 'literatura-espanola', label: 'Literatura española' },
  { key: 'cine-espanol', label: 'Cine español' },
  { key: 'series-espanolas', label: 'Series españolas' },
  { key: 'animacion-comic-espanol', label: 'Animación y cómic de España' },
  { key: 'public-figures', label: 'Figuras públicas de España', kind: 'real' },
];

export const charactersEs: CharacterItem[] = [
  // Literatura española
  { name: 'Don Quijote', seriesKey: 'literatura-espanola', type: 'ENFP', description: 'Don Quijote de la Mancha: caballero idealista que convierte cualquier encuentro en una aventura.', image: '📖' },
  { name: 'Ana Ozores', seriesKey: 'literatura-espanola', type: 'INFJ', description: 'La Regenta: introspectiva, busca en la espiritualidad un sentido que no encuentra en la vida social de Vetusta.', image: '🕯️' },
  { name: 'Benina', seriesKey: 'literatura-espanola', type: 'ISFJ', description: 'Misericordia: cuida de los suyos con discreción y encuentra la manera de sostener la casa en tiempos difíciles.', image: '🍞' },
  { name: 'Max Estrella', seriesKey: 'literatura-espanola', type: 'INTP', description: 'Luces de bohemia: poeta que examina con ironía cuanto le rodea y formula su propia teoría del esperpento.', image: '🌙' },

  // Cine español
  { name: 'Raimunda', seriesKey: 'cine-espanol', type: 'ENTJ', description: 'Volver: toma las riendas en plena crisis y organiza lo necesario para proteger a su hija.', image: '🍳' },
  { name: 'Manuela', seriesKey: 'cine-espanol', type: 'ENFJ', description: 'Todo sobre mi madre: escucha, acoge y crea lazos entre quienes atraviesan una pérdida o necesitan apoyo.', image: '🎭' },
  { name: 'Lola', seriesKey: 'cine-espanol', type: 'ISFP', description: 'Carmen y Lola: joven que pinta grafitis y busca vivir sus afectos sin renunciar a lo que siente.', image: '🎨' },
  { name: 'Diego Alatriste', seriesKey: 'cine-espanol', type: 'ISTP', description: 'Alatriste: veterano reservado y pragmático, más dado a actuar que a explicar sus motivos.', image: '⚔️' },

  // Series españolas
  { name: 'El Profesor', seriesKey: 'series-espanolas', type: 'INTJ', description: 'La casa de papel: planificador meticuloso que anticipa contratiempos y coordina al grupo desde fuera.', image: '🎓' },
  { name: 'Paquita Salas', seriesKey: 'series-espanolas', type: 'ESFP', description: 'Paquita Salas: representante de artistas que se desenvuelve con espontaneidad y confía en el trato directo.', image: '📱' },
  { name: 'Alicia Sierra', seriesKey: 'series-espanolas', type: 'ESTJ', description: 'La casa de papel: inspectora tajante que toma el mando y centra las negociaciones en resultados concretos.', image: '🕵️' },
  { name: 'Mercedes Alcántara', seriesKey: 'series-espanolas', type: 'ESFJ', description: 'Cuéntame cómo pasó: sostiene la vida familiar, se ocupa de los suyos y procura que nadie se quede al margen.', image: '🏠' },

  // Animación y cómic español
  { name: 'Klaus', seriesKey: 'animacion-comic-espanol', type: 'INFP', description: 'Klaus: juguetero solitario que vuelve a compartir lo que crea cuando encuentra un motivo que le importa.', image: '🎁' },
  { name: 'Mortadelo', seriesKey: 'animacion-comic-espanol', type: 'ENTP', description: 'Mortadelo y Filemón: agente inventivo que tira de disfraces e ideas disparatadas en cuanto falla el plan.', image: '🕶️' },
  { name: 'Filemón', seriesKey: 'animacion-comic-espanol', type: 'ISTJ', description: 'Mortadelo y Filemón: procura seguir las instrucciones de la agencia pese al caos que desata su compañero.', image: '🗂️' },
  { name: 'Tadeo Jones', seriesKey: 'animacion-comic-espanol', type: 'ESTP', description: 'Las aventuras de Tadeo Jones: aspirante a arqueólogo que se lanza a la aventura y se las apaña sobre la marcha.', image: '🧭' },

  // Lecturas editoriales de figuras públicas; no implican autoidentificación MBTI
  { name: 'Pedro Almodóvar', seriesKey: 'public-figures', type: 'ENFP', description: 'Director y guionista; su obra pública destaca por la imaginación, el color y la libertad creativa', image: '🎬' },
  { name: 'José Andrés', seriesKey: 'public-figures', type: 'ENFJ', description: 'Cocinero y fundador de World Central Kitchen, organización que moviliza a equipos locales para servir comidas en emergencias.', image: '🍲' },
  { name: 'David Broncano', seriesKey: 'public-figures', type: 'ENTP', description: 'Presentador y cómico; es conocido por la improvisación, el humor rápido y las entrevistas poco convencionales', image: '🎙️' },
  { name: 'Florentino Pérez', seriesKey: 'public-figures', type: 'ENTJ', description: 'Empresario y presidente del Real Madrid durante la renovación del estadio Santiago Bernabéu.', image: '🏟️' },
  { name: 'Julio Iglesias', seriesKey: 'public-figures', type: 'ESFP', description: 'Cantante y compositor con una larga trayectoria internacional y una fuerte presencia escénica', image: '🎼' },
  { name: 'Anne Igartiburu', seriesKey: 'public-figures', type: 'ESFJ', description: 'Presentadora de televisión conocida por su trato cercano en los magacines de RTVE y en las Campanadas.', image: '📺' },
  { name: 'Fernando Alonso', seriesKey: 'public-figures', type: 'ESTP', description: 'Piloto de Fórmula 1; destaca por la competitividad, la reacción rápida y la lectura práctica de la carrera', image: '🏎️' },
  { name: 'Ana Botín', seriesKey: 'public-figures', type: 'ESTJ', description: 'Banquera y presidenta ejecutiva de Banco Santander.', image: '📈' },
  { name: 'Federico García Lorca', seriesKey: 'public-figures', type: 'INFP', description: 'Poeta y dramaturgo; su legado combina sensibilidad, simbolismo y atención a los personajes marginados', image: '✒️' },
  { name: 'María Zambrano', seriesKey: 'public-figures', type: 'INFJ', description: 'Filósofa y ensayista; desarrolló una obra centrada en la razón poética, la memoria y el exilio', image: '📚' },
  { name: 'Santiago Ramón y Cajal', seriesKey: 'public-figures', type: 'INTP', description: 'Médico y científico, premio Nobel; investigó el sistema nervioso mediante observación y razonamiento minuciosos', image: '🔬' },
  { name: 'Antoni Gaudí', seriesKey: 'public-figures', type: 'INTJ', description: 'Arquitecto cuya obra en Barcelona convirtió la estructura, la naturaleza y la visión personal en un lenguaje propio', image: '🏛️' },
  { name: 'Joan Miró', seriesKey: 'public-figures', type: 'ISFP', description: 'Pintor y escultor; desarrolló un lenguaje visual poético basado en formas, colores y símbolos', image: '🖌️' },
  { name: 'Clara Campoamor', seriesKey: 'public-figures', type: 'ISFJ', description: 'Abogada y diputada; defendió el sufragio femenino durante la Segunda República', image: '⚖️' },
  { name: 'Miguel Induráin', seriesKey: 'public-figures', type: 'ISTP', description: 'Ganó cinco Tours de Francia consecutivos y destacó en la contrarreloj por su capacidad para regular el esfuerzo.', image: '🚴' },
  { name: 'Severo Ochoa', seriesKey: 'public-figures', type: 'ISTJ', description: 'Médico y bioquímico, premio Nobel; realizó investigaciones fundamentales sobre la síntesis del ARN', image: '🧬' },
];
