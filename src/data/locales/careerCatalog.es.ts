import type { CareerCatalogCategory } from '../careerCatalog';

export const careerCatalogEs: CareerCatalogCategory[] = [
  {
    name: 'Negocios y gestión',
    careers: [
      { name: 'Empresario y emprendedor', description: 'Dirige organizaciones y diseña estrategias', bestTypes: ['ENTJ', 'INTJ', 'ESTJ', 'ENTP'], goodTypes: ['ENFJ', 'ISTJ', 'ESTP'] },
      { name: 'Consultor de gestión', description: 'Analiza los problemas de las empresas y propone soluciones', bestTypes: ['ENTJ', 'INTJ', 'ENTP', 'ESTJ'], goodTypes: ['INTP', 'ENFJ', 'ISTJ'] },
      { name: 'Jefe de proyecto', description: 'Gestiona todo el proyecto y guía la consecución de objetivos', bestTypes: ['ENTJ', 'ESTJ', 'INTJ', 'ISTJ'], goodTypes: ['ENFJ', 'ENTP', 'ESTP'] },
      { name: 'Ventas y comercial', description: 'Construye relaciones con los clientes y propone productos y servicios', bestTypes: ['ENFP', 'ESTP', 'ESFP', 'ENFJ'], goodTypes: ['ENTP', 'ESFJ', 'ENTJ'] },
      { name: 'Marketing', description: 'Analiza el mercado y promociona productos de forma estratégica', bestTypes: ['ENFP', 'ENTP', 'ENTJ', 'ENFJ'], goodTypes: ['INTJ', 'INFJ', 'ESTP'] },
    ],
  },
  {
    name: 'Educación y apoyo',
    careers: [
      { name: 'Docente y profesor', description: 'Transmite conocimientos y apoya el crecimiento de los alumnos', bestTypes: ['ENFJ', 'INFJ', 'ENFP', 'ESFJ'], goodTypes: ['ISFJ', 'INFP', 'ENTJ'] },
      { name: 'Orientador', description: 'Acompaña las preocupaciones de las personas y ayuda a resolverlas', bestTypes: ['INFJ', 'INFP', 'ENFJ', 'ISFJ'], goodTypes: ['ENFP', 'ESFJ', 'INTP'] },
      { name: 'Coach y entrenador', description: 'Apoya el desarrollo de las capacidades de personas y equipos', bestTypes: ['ENFJ', 'ENFP', 'ENTJ', 'ESFJ'], goodTypes: ['INFJ', 'ESTJ', 'ESTP'] },
      { name: 'Recursos humanos (RR. HH.)', description: 'Apoya a la organización en la selección y el desarrollo del talento', bestTypes: ['ENFJ', 'ESFJ', 'INFJ', 'ENFP'], goodTypes: ['ISFJ', 'ENTJ', 'INFP'] },
      { name: 'Trabajador social', description: 'Ayuda a las personas en el ámbito de los servicios sociales', bestTypes: ['INFJ', 'ISFJ', 'ENFJ', 'INFP'], goodTypes: ['ESFJ', 'ENFP', 'ISFP'] },
    ],
  },
  {
    name: 'Creatividad y arte',
    careers: [
      { name: 'Diseñador', description: 'Diseña lo visual y los espacios y crea valor', bestTypes: ['ISFP', 'INFP', 'ENFP', 'INFJ'], goodTypes: ['INTJ', 'INTP', 'ESFP'] },
      { name: 'Artista', description: 'Crea obras con una sensibilidad propia', bestTypes: ['INFP', 'ISFP', 'INFJ', 'ENFP'], goodTypes: ['INTP', 'INTJ', 'ESFP'] },
      { name: 'Escritor y editor', description: 'Comunica información e historias con palabras', bestTypes: ['INFP', 'INFJ', 'ENFP', 'INTP'], goodTypes: ['INTJ', 'ENTP', 'ISFJ'] },
      { name: 'Director creativo', description: 'Supervisa los proyectos creativos', bestTypes: ['ENFP', 'ENTP', 'ENTJ', 'INFJ'], goodTypes: ['INTJ', 'ENFJ', 'INFP'] },
      { name: 'YouTuber y creador de contenido', description: 'Cautiva a la gente con contenido original', bestTypes: ['ENFP', 'ESFP', 'ENTP', 'ESTP'], goodTypes: ['ENFJ', 'INFP', 'ESFJ'] },
    ],
  },
  {
    name: 'Informática y tecnología',
    careers: [
      { name: 'Programador e ingeniero', description: 'Escribe código y construye sistemas', bestTypes: ['INTP', 'INTJ', 'ISTP', 'ISTJ'], goodTypes: ['ENTP', 'INFJ', 'ENTJ'] },
      { name: 'Científico de datos', description: 'Analiza datos y extrae conclusiones valiosas', bestTypes: ['INTJ', 'INTP', 'ISTJ', 'ENTJ'], goodTypes: ['ENTP', 'INFJ', 'ESTJ'] },
      { name: 'Arquitecto de sistemas', description: 'Diseña y optimiza sistemas completos', bestTypes: ['INTJ', 'INTP', 'ENTJ', 'ISTJ'], goodTypes: ['ENTP', 'ESTJ', 'INFJ'] },
      { name: 'Diseñador de UX', description: 'Investiga y diseña la experiencia de usuario', bestTypes: ['INFJ', 'ENFP', 'INFP', 'INTP'], goodTypes: ['INTJ', 'ENFJ', 'ENTP'] },
      { name: 'Especialista en seguridad', description: 'Garantiza la seguridad de los sistemas', bestTypes: ['INTJ', 'ISTJ', 'INTP', 'ISTP'], goodTypes: ['ENTJ', 'ESTJ', 'ENTP'] },
    ],
  },
  {
    name: 'Medicina y cuidados',
    careers: [
      { name: 'Enfermero', description: 'Cuida de los pacientes y gestiona su salud', bestTypes: ['ISFJ', 'ESFJ', 'INFJ', 'ISFP'], goodTypes: ['ENFJ', 'INFP', 'ESFP'] },
      { name: 'Médico', description: 'Protege la salud de las personas mediante el diagnóstico y el tratamiento', bestTypes: ['INTJ', 'ENTJ', 'ISTJ', 'INFJ'], goodTypes: ['INTP', 'ESTJ', 'ENFJ'] },
      { name: 'Psicólogo', description: 'Estudia la mente humana y profundiza en su comprensión', bestTypes: ['INFJ', 'INFP', 'INTP', 'INTJ'], goodTypes: ['ENFJ', 'ENFP', 'ENTP'] },
      { name: 'Fisioterapeuta', description: 'Apoya la recuperación de las funciones físicas', bestTypes: ['ISFJ', 'ISFP', 'INFP', 'ESFJ'], goodTypes: ['INFJ', 'ISTJ', 'ENFJ'] },
      { name: 'Cuidador', description: 'Apoya la vida de las personas mayores o con discapacidad', bestTypes: ['ISFJ', 'ESFJ', 'ISFP', 'INFP'], goodTypes: ['ENFJ', 'INFJ', 'ESFP'] },
    ],
  },
  {
    name: 'Administración y oficina',
    careers: [
      { name: 'Contabilidad y finanzas', description: 'Gestión financiera y registros precisos', bestTypes: ['ISTJ', 'ISFJ', 'ESTJ', 'INTJ'], goodTypes: ['ESFJ', 'INTP', 'ENTJ'] },
      { name: 'Administrativo y oficinista', description: 'Tareas administrativas que sostienen la organización', bestTypes: ['ISFJ', 'ISTJ', 'ESFJ', 'ESTJ'], goodTypes: ['INFJ', 'ENFJ', 'INFP'] },
      { name: 'Control de calidad', description: 'Garantiza la calidad de los productos y servicios', bestTypes: ['ISTJ', 'ESTJ', 'INTJ', 'ISFJ'], goodTypes: ['INTP', 'ENTJ', 'ISTP'] },
      { name: 'Auditoría', description: 'Verifica la adecuación financiera y operativa', bestTypes: ['ISTJ', 'INTJ', 'ESTJ', 'INTP'], goodTypes: ['ENTJ', 'ISFJ', 'ENTP'] },
      { name: 'Funcionario público', description: 'Contribuye a la sociedad mediante el servicio público', bestTypes: ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'], goodTypes: ['INFJ', 'ENFJ', 'INTJ'] },
    ],
  },
  {
    name: 'Investigación y análisis',
    careers: [
      { name: 'Investigador y científico', description: 'Explora nuevos conocimientos y descubre', bestTypes: ['INTP', 'INTJ', 'INFJ', 'ISTJ'], goodTypes: ['ENTP', 'INFP', 'ISTP'] },
      { name: 'Analista', description: 'Analiza datos y mercados y aporta perspectivas', bestTypes: ['INTJ', 'INTP', 'ISTJ', 'ENTJ'], goodTypes: ['ENTP', 'INFJ', 'ESTJ'] },
      { name: 'Consultor estratégico', description: 'Planificación estratégica avanzada y resolución de problemas', bestTypes: ['INTJ', 'ENTJ', 'ENTP', 'INTP'], goodTypes: ['INFJ', 'ESTJ', 'ENFJ'] },
      { name: 'Profesor universitario', description: 'Investiga su especialidad y forma a la próxima generación', bestTypes: ['INTJ', 'INTP', 'INFJ', 'ENTP'], goodTypes: ['ENTJ', 'INFP', 'ISTJ'] },
      { name: 'Inventor', description: 'Da forma a ideas innovadoras', bestTypes: ['INTP', 'ENTP', 'INTJ', 'INFP'], goodTypes: ['ENFP', 'ISTP', 'ENTJ'] },
    ],
  },
  {
    name: 'Entretenimiento y servicios',
    careers: [
      { name: 'Productor de eventos', description: 'Planifica y ejecuta eventos completos', bestTypes: ['ENFP', 'ENFJ', 'ESFP', 'ENTP'], goodTypes: ['ESTP', 'ENTJ', 'ESFJ'] },
      { name: 'Atención al cliente y hospitalidad', description: 'Ofrece la mejor experiencia a los clientes', bestTypes: ['ESFJ', 'ESFP', 'ENFJ', 'ISFJ'], goodTypes: ['ENFP', 'ESTP', 'ISFP'] },
      { name: 'Peluquero y estilista', description: 'Profesional que realza la belleza', bestTypes: ['ESFP', 'ISFP', 'ENFP', 'ESFJ'], goodTypes: ['ESTP', 'ISFJ', 'INFP'] },
      { name: 'Presentador y maestro de ceremonias', description: 'Ameniza el evento y gestiona su desarrollo', bestTypes: ['ENFP', 'ESFP', 'ENFJ', 'ESTP'], goodTypes: ['ENTP', 'ESFJ', 'ENTJ'] },
      { name: 'Deportista y entrenador', description: 'Aprovecha la capacidad física y rinde al máximo', bestTypes: ['ESTP', 'ISTP', 'ESFP', 'ENFP'], goodTypes: ['ESTJ', 'ISTJ', 'ENTP'] },
    ],
  },
];
