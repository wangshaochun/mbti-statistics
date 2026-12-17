import type { CareerStat, RegionalStats } from '../statistics';

export const regionalStatsEs: RegionalStats = {
  countryStats: [
    { type: 'ENFP', percentage: 13.6, color: 'bg-green-500' },
    { type: 'ENFJ', percentage: 12.7, color: 'bg-green-300' },
    { type: 'INFP', percentage: 11.7, color: 'bg-green-400' },
    { type: 'ENTJ', percentage: 8.2, color: 'bg-purple-200' },
    { type: 'INFJ', percentage: 8.1, color: 'bg-green-200' },
    { type: 'INTJ', percentage: 7.0, color: 'bg-purple-300' },
    { type: 'INTP', percentage: 6.6, color: 'bg-purple-400' },
    { type: 'ISFP', percentage: 5.7, color: 'bg-orange-500' },
    { type: 'ENTP', percentage: 5.5, color: 'bg-purple-500' },
    { type: 'ESFP', percentage: 3.9, color: 'bg-orange-400' },
    { type: 'ISFJ', percentage: 3.8, color: 'bg-blue-500' },
    { type: 'ESFJ', percentage: 3.6, color: 'bg-blue-400' },
    { type: 'ISTJ', percentage: 3.1, color: 'bg-blue-300' },
    { type: 'ISTP', percentage: 2.9, color: 'bg-orange-200' },
    { type: 'ESTJ', percentage: 2.1, color: 'bg-blue-200' },
    { type: 'ESTP', percentage: 1.6, color: 'bg-orange-300' },
  ],
  diffHighlightType: 'ENFP',
  rareThreshold: 3.5,
  dimensions: {
    ei: '50.1% : 49.9%',
    sn: '40.2% : 59.8%',
    tf: '46.5% : 53.5%',
    jp: '50.2% : 49.8%',
  },
  categories: {
    diplomat: '46.1%',
    analyst: '27.3%',
    explorer: '14.1%',
    sentinel: '12.6%',
  },
};

export const careerStatsEs: CareerStat[] = [
  {
    career: 'Educación, Docencia y Orientación',
    types: ['ENFJ', 'ENFP', 'ISFJ', 'ESFJ'],
    reason:
      'En el sistema educativo de España y América Latina se valoran enormemente la cercanía comunicativa, el aprendizaje colaborativo y la vocación social. Los tipos Diplomáticos como ENFJ y ENFP —muy frecuentes en el mundo hispanohablante— destacan por inspirar y motivar al alumnado, mientras que ISFJ y ESFJ aportan estructura y acompañamiento cercano en educación infantil y primaria.',
  },
  {
    career: 'Tecnología, Ingeniería y Desarrollo de Software',
    types: ['INTJ', 'INTP', 'ENTJ', 'ISTJ'],
    reason:
      'En los polos tecnológicos de Madrid, Barcelona, Ciudad de México o Buenos Aires, la ingeniería de software y la transformación digital requieren pensamiento analítico (T) y visión de arquitectura. INTJ e INTP lideran en desarrollo backend, inteligencia artificial y ciberseguridad, mientras que ENTJ destaca en la dirección de equipos ágiles y startups tecnológicas.',
  },
  {
    career: 'Ventas, Turismo, Comunicación y Marketing',
    types: ['ENFP', 'ESFJ', 'ESTP', 'ENFJ'],
    reason:
      'En sectores clave de las economías hispanas como el turismo, la hostelería, el comercio y el marketing digital, la calidez interpersonal y la capacidad de generar confianza son decisivas. ENFP y ENFJ sobresalen en comunicación de marca y relaciones públicas, ESFJ fideliza clientes a largo plazo y ESTP brilla en la negociación comercial directa.',
  },
  {
    career: 'Sanidad, Enfermería y Psicología',
    types: ['ISFJ', 'ENFJ', 'INFJ', 'ESFJ'],
    reason:
      'El sistema sanitario público y privado hispanohablante combina una alta exigencia asistencial con un trato humano muy cercano al paciente y su familia. ISFJ y ESFJ son pilares fundamentales en enfermería y medicina familiar, mientras que INFJ y ENFJ tienen una presencia muy destacada en psicología clínica, salud mental y trabajo social.',
  },
  {
    career: 'Artes, Diseño, Arquitectura y Cultura',
    types: ['INFP', 'ENFP', 'ISFP', 'INTJ'],
    reason:
      'La rica tradición cultural, audiovisual, literaria y arquitectónica del ámbito hispano atrae fuertemente a perfiles intuitivos y expresivos. INFP e ISFP abundan en literatura, ilustración, música y diseño de moda; ENFP impulsa las artes escénicas y la producción audiovisual; e INTJ combina estética y estructura en arquitectura y diseño urbano.',
  },
  {
    career: 'Dirección Empresarial, Banca y Consultoría',
    types: ['ENTJ', 'ESTJ', 'INTJ', 'ISTJ'],
    reason:
      'En la alta dirección corporativa, el sector bancario y la consultoría estratégica, perfiles como ENTJ y ESTJ destacan por su liderazgo resolutivo, capacidad organizativa y orientación a resultados. Por su parte, ISTJ e INTJ son esenciales en auditoría financiera, control de gestión, cumplimiento normativo y planificación a largo plazo.',
  },
  {
    career: 'Investigación Científica y Análisis de Datos',
    types: ['INTP', 'INTJ', 'ENTP', 'ISTJ'],
    reason:
      'En universidades, centros de investigación biomédica, energías renovables y ciencia de datos, la curiosidad intelectual de INTP y la visión sistémica de INTJ resultan fundamentales. ISTJ aporta rigor metodológico en el análisis estadístico y control de calidad, mientras que ENTP impulsa la innovación aplicada.',
  },
];
