import type { MBTIType, TypeOverview } from '../types';

export const typeOverviewEs = {
  ENFJ: {
    traits: [
      { title: 'Atención a quien queda fuera', description: 'En una sobremesa, quizá te fijes antes en quién lleva un rato sin hablar que en quién está contando la mejor anécdota.' },
      { title: 'Ganas de reunir al grupo', description: 'Si varias amistades dicen que hace tiempo que no se ven, puede que abras un chat para averiguar qué día les viene bien.' },
      { title: 'Un motivo para implicarte', description: 'En una colecta del barrio, quizá te interese más saber a quién ayudará lo reunido que batir la cifra del año pasado.' },
      { title: 'Interés por el progreso ajeno', description: 'Si alguien te cuenta que va a dar su primera charla, es probable que luego le preguntes cómo le fue.' },
    ],
    strengths: [
      { title: 'Dar voz a más personas', description: 'En una reunión donde hablan siempre los mismos, puedes pedir un minuto para escribir ideas antes de compartirlas, así también participa quien necesita pensarlo.' },
      { title: 'Explicar para qué sirve el esfuerzo', description: 'Para organizar una limpieza del parque, puedes mostrar qué cambiaría para quienes lo usan a diario y proponer un primer turno fácil de cubrir.' },
      { title: 'Bajar el tono de un desacuerdo', description: 'Si dos compañeros discuten por el reparto de tareas, puedes reformular qué necesita cada uno y encontrar un punto por el que empezar.' },
      { title: 'Animar con ejemplos concretos', description: 'Si alguien duda de su presentación, puedes señalar la diapositiva que mejor se entiende y sugerir que la use como modelo para las demás.' },
    ],
    weaknesses: [
      { title: 'Cargar con tareas ajenas', description: 'Si quedan turnos sin cubrir, quizá acabes apuntándote a todos. Di cuál puedes hacer y pide que otra persona coordine los que faltan.' },
      { title: 'Dejar tu descanso para después', description: 'Si varias personas te piden ayuda la misma semana, puedes perder la única tarde libre. Resérvala en el calendario antes de ofrecer otros horarios.' },
      { title: 'Tomarte una crítica como algo personal', description: 'Un comentario sobre tu forma de dirigir una reunión puede sonarte a un juicio sobre ti. Pide un ejemplo de lo que pasó y elige un cambio que puedas probar.' },
      { title: 'Querer que todo el mundo esté de acuerdo', description: 'Al repartir tareas, quizá alargues la conversación para que nadie se quede disconforme. Distingue entre las objeciones que hay que resolver y las preferencias que pueden quedar abiertas.' },
    ],
  },
  INTJ: {
    traits: [
      { title: 'Mirada a largo plazo', description: 'Al elegir dónde vivir, quizá mires primero cuánto tiempo te llevaría ir al trabajo cada semana y luego te fijes en la decoración.' },
      { title: 'Gusto por entender el sistema', description: 'Si en casa se repiten compras, quizá te preguntes cómo se hace la lista en vez de quedarte solo con el último producto duplicado.' },
      { title: 'Espacio para pensar por tu cuenta', description: 'Antes de opinar sobre un presupuesto compartido, puede que prefieras revisar los números a solas y comentarlos después.' },
      { title: 'Concentración en pocas cosas', description: 'Si un tema te interesa, quizá prefieras dedicarle una tarde entera a leer y comparar fuentes antes que ir saltando entre varias tareas.' },
    ],
    strengths: [
      { title: 'Ordenar un plan complejo', description: 'Para una mudanza, puedes detectar qué gestiones dependen de la fecha de entrega de llaves y organizarlas en el orden correcto.' },
      { title: 'Detectar problemas que se repiten', description: 'Si faltan materiales en varios talleres, puedes ver que el problema está en cómo se registran los pedidos y proponer una lista compartida.' },
      { title: 'Aprender de forma autónoma', description: 'Si necesitas dominar una hoja de cálculo, puedes aislar las funciones que te hacen falta y practicarlas con un presupuesto real.' },
      { title: 'Comparar sin perder el objetivo', description: 'Al elegir una tarifa de internet, puedes comparar el coste anual y las condiciones de salida sin dejarte llevar por el precio del primer mes.' },
    ],
    weaknesses: [
      { title: 'Pulir antes de compartir', description: 'Quizá tardes en enseñar un plan porque aún no has cerrado todos los detalles. Comparte un borrador con las dos dudas que más te interesa aclarar.' },
      { title: 'Pasar directo a la solución', description: 'Si alguien se queja de un día difícil, tu consejo puede llegar antes de que termine de contarlo. Pregunta si prefiere desahogarse o buscar opciones.' },
      { title: 'Aferrarte al plan original', description: 'Si cambia el horario de una actividad, quizá intentes mantener un itinerario que ya no encaja. Vuelve al objetivo del día y descarta los pasos que ya no ayudan.' },
      { title: 'Dar por hecho tus criterios', description: 'Si devuelves un trabajo con muchas correcciones, quizá la otra persona no distinga lo imprescindible de lo opcional. Señala primero el cambio más importante y explica por qué.' },
    ],
  },
  INTP: {
    traits: [
      { title: 'Curiosidad por cómo funciona', description: 'Si una regla de un juego te parece rara, quizá quieras saber qué problema evita antes de memorizarla.' },
      { title: 'Gusto por las hipótesis', description: 'Al leer un relato de misterio, puede que te divierta imaginar varias explicaciones antes de elegir la que mejor encaja.' },
      { title: 'Preguntas sobre los supuestos', description: 'Si alguien dice que una tarea siempre lleva una hora, quizá preguntes si en ese cálculo también entra el tiempo de preparación.' },
      { title: 'Tiempo para darle vueltas', description: 'Después de una conversación interesante, quizá sigas pensando en una pregunta mientras paseas, aunque ya se haya cambiado de tema.' },
    ],
    strengths: [
      { title: 'Separar la causa del síntoma', description: 'Si una impresora falla solo con ciertos archivos, puedes probar otro formato antes de dar por hecho que el equipo está averiado.' },
      { title: 'Crear un modelo sencillo', description: 'Si el reparto de gastos de un viaje se complica, puedes separar los gastos comunes de los individuales en una tabla que todos puedan revisar.' },
      { title: 'Poner a prueba una explicación', description: 'Si dos recetas salen distintas, puedes repetir una cambiando solo el tiempo de cocción para ver si ahí está la diferencia.' },
      { title: 'Encontrar una excepción útil', description: 'Al revisar las reglas de préstamo de un club, puedes detectar que no dicen qué pasa si dos personas reservan el mismo libro y sugerir un criterio claro.' },
    ],
    weaknesses: [
      { title: 'Investigar cuando ya puedes decidir', description: 'Puedes pasar una tarde comparando modelos de lámpara que cumplen lo mismo. Fija dos requisitos y una hora límite para elegir.' },
      { title: 'Dejar el cierre a medias', description: 'Una vez resuelta la parte difícil de un proyecto, quizá pierdas interés en ordenar y enviar los archivos. Reserva un bloque corto para revisar, nombrar y entregar.' },
      { title: 'Saltarte pasos al explicar', description: 'En una conversación puedes dar la conclusión sin contar cómo llegaste a ella. Añade un ejemplo y una frase que lo conecte con tu conclusión.' },
      { title: 'Olvidar lo rutinario', description: 'Si estás pensando en otra cosa, puede que se te pase el plazo para devolver un libro. Pon un recordatorio el mismo día que te lo llevas.' },
    ],
  },
  ENTJ: {
    traits: [
      { title: 'Primero, la meta', description: 'Al empezar un proyecto en grupo, quizá quieras acordar qué se va a entregar antes de hablar del formato o repartir tareas.' },
      { title: 'Gusto por los retos', description: 'Si un equipo tiene dos semanas para preparar una feria, puede que el plazo ajustado te dé ganas de ponerte en marcha.' },
      { title: 'Interés por ganar tiempo', description: 'Si hay que copiar los mismos datos en tres listas, quizá te preguntes por qué no basta con mantener una sola.' },
      { title: 'Comodidad al tomar la iniciativa', description: 'Si en una reunión nadie propone por dónde empezar, puede que pongas una primera opción sobre la mesa.' },
    ],
    strengths: [
      { title: 'Convertir metas en etapas', description: 'Para poner en marcha un taller mensual, puedes separar la búsqueda del espacio, la inscripción y la primera sesión, y dar a cada etapa una fecha.' },
      { title: 'Decidir con información incompleta', description: 'Si hay que reservar una sala antes de confirmar la asistencia, puedes comparar qué reservas se pueden cambiar y elegir sin frenar al equipo.' },
      { title: 'Redistribuir recursos', description: 'Si quedan pocas manos para montar un evento, puedes mover a parte del equipo a la entrada y aplazar la decoración sin perder lo esencial.' },
      { title: 'Quitar obstáculos al equipo', description: 'Si un proyecto se frena porque nadie tiene permiso para publicar, puedes averiguar quién debe darlo y resolverlo antes de la siguiente reunión.' },
    ],
    weaknesses: [
      { title: 'Cerrar el debate demasiado pronto', description: 'Cuando ves una salida clara, quizá des el asunto por zanjado antes de oír al resto. Antes de decidir, pregunta si hay algún riesgo que todavía no se haya mencionado.' },
      { title: 'Corregir con demasiada brusquedad', description: 'Un «esto no sirve» puede dejar a quien lo oye sin saber qué hacer. Nombra el problema concreto y explica qué cambio haría útil el trabajo.' },
      { title: 'Poner el descanso al final', description: 'Si la meta está cerca, quizá sigas añadiendo horas aunque ya te cueste concentrarte. Fija una hora de cierre y apunta la primera tarea de mañana.' },
      { title: 'Medir todo por el resultado', description: 'Si se retrasa una entrega, quizá te centres en recuperar el plazo sin preguntar qué pasó. Habla primero con quien lleva la tarea para distinguir un obstáculo de un problema de organización.' },
    ],
  },
  ENTP: {
    traits: [
      { title: 'Gusto por poner ideas a prueba', description: 'Si alguien propone una regla para un juego, quizá plantees un caso raro para ver qué pasa, incluso si la regla te gusta.' },
      { title: 'Curiosidad por lo poco habitual', description: 'Al pasar por un mercado, puede que te detengas en el puesto que vende algo que no sabrías usar.' },
      { title: 'Facilidad para cambiar de enfoque', description: 'Si una conversación se atasca hablando del precio de una actividad, quizá te salga preguntar si hay otra forma de organizarla.' },
      { title: 'Gusto por improvisar', description: 'Si se cancela una salida, puede que disfrutes inventando otro plan con lo que hay a mano en lugar de recuperar uno que ya conoces.' },
    ],
    strengths: [
      { title: 'Abrir alternativas', description: 'Si un club no puede pagar un local fijo, puedes proponer un intercambio con otra asociación o alternar encuentros en distintos espacios.' },
      { title: 'Cruzar ideas de mundos distintos', description: 'Puedes tomar el sistema de turnos de un juego de mesa y adaptarlo para que en una reunión nadie monopolice la palabra.' },
      { title: 'Probar antes de invertir', description: 'Antes de imprimir cien folletos, puedes enseñar dos versiones a unas pocas personas y ver con cuál entienden mejor la invitación.' },
      { title: 'Responder sin un guion', description: 'Si en una charla te preguntan algo inesperado, puedes recurrir a una comparación cotidiana para explicar el punto sin volver a las diapositivas.' },
    ],
    weaknesses: [
      { title: 'Rebatir por reflejo', description: 'Si alguien comparte una idea que le hace ilusión, quizá señales primero todo lo que podría fallar. Pregunta si quiere explorar la idea o recibir objeciones.' },
      { title: 'Abrir demasiados frentes', description: 'En un proyecto puedes sumar ideas más deprisa de lo que el grupo puede probarlas. Elige un experimento para esta semana y apunta el resto aparte.' },
      { title: 'Cambiar de rumbo a destiempo', description: 'Una idea mejor justo antes de la entrega puede obligar a rehacer el trabajo de todos. Acuerda con el equipo una fecha a partir de la cual solo se corrijan los errores importantes.' },
      { title: 'Dejar detalles sin rematar', description: 'Tras una demostración que sale bien, quizá queden instrucciones que nadie más sabría seguir. Pide a alguien que haga la prueba sin tu ayuda y anota dónde se atasca.' },
    ],
  },
  ENFP: {
    traits: [
      { title: 'Curiosidad por lo nuevo', description: 'Si una amistad te habla de una afición que no conoces, quizá pases de preguntar cómo funciona a pedirle que te lleve a probarla.' },
      { title: 'Siempre hay otro plan', description: 'Mientras el grupo decide dónde comer el sábado, quizá se te ocurra recorrer varios locales del barrio en vez de elegir uno solo.' },
      { title: 'Conversaciones con confianza', description: 'Quizá entables conversación con facilidad, pero cuando empiezas a conocer a alguien te importa más hablar con sinceridad que llenar todos los silencios.' },
      { title: 'Un rumbo, no un guion', description: 'En un proyecto, quizá te baste saber qué hay que conseguir y prefieras ir probando cómo llegar en lugar de seguir todos los pasos al pie de la letra.' },
    ],
    strengths: [
      { title: 'Enlazar ideas sueltas', description: 'Al preparar un taller, puedes convertir un juego sugerido de pasada en una forma entretenida de responder las dudas más frecuentes al comienzo.' },
      { title: 'Contagiar las ganas de probar', description: 'Si el equipo duda de una propuesta, puedes explicar qué tiene de interesante e invitarlo a hacer una prueba pequeña sin tener que cambiarlo todo de golpe.' },
      { title: 'Aclarar qué preocupa de verdad', description: 'Si alguien dice «no quiero ir», puedes preguntar si no le interesa el plan o si le inquieta no conocer a nadie, y ofrecer ayuda según la respuesta.' },
      { title: 'Salvar lo esencial del plan', description: 'Si llueve y se cancela el pícnic, puedes proponer un café tranquilo cerca: si lo importante era ponerse al día, eso sigue siendo posible.' },
    ],
    weaknesses: [
      { title: 'Empezar demasiadas cosas', description: 'Entre cursos y proyectos nuevos, quizá descubras que no puedes avanzar en todos. Elige una o dos prioridades para la semana y guarda el resto para más adelante.' },
      { title: 'Dejar el remate para después', description: 'Hacer el borrador puede entusiasmarte más que revisarlo y entregarlo. Define qué significa «terminado» al empezar y reserva un rato para el cierre.' },
      { title: 'Decir que sí en el momento', description: 'Una invitación suena genial hasta que ves que ya tenías dos compromisos ese día. Prueba a decir «miro mi agenda y te confirmo» antes de aceptar.' },
      { title: 'Salir sin un siguiente paso', description: 'Una charla llena de ideas puede acabar sin que nadie sepa qué hacer primero. Antes de cerrar, confirma con el grupo qué se hará, quién lo hará y cuándo toca revisar el avance.' },
    ],
  },
  INFJ: {
    traits: [
      { title: 'Atención a lo que queda sin decir', description: 'Si alguien hace la misma broma cada vez que se habla de un tema, quizá te preguntes si debajo hay una preocupación que aún no ha expresado.' },
      { title: 'Necesidad de un propósito', description: 'Antes de comprometerte con un voluntariado, puede que quieras entender qué cambia para la comunidad y no solo qué tareas hay que hacer.' },
      { title: 'Tiempo para asimilar', description: 'Después de una reunión movida, quizá prefieras caminar un rato a solas antes de decidir qué piensas de lo ocurrido.' },
      { title: 'Preferencia por hablar a fondo', description: 'En una fiesta, puede que disfrutes más de una charla tranquila en un rincón que de ir saludando a todos los grupos.' },
    ],
    strengths: [
      { title: 'Hacer preguntas que abren espacio', description: 'Si una amistad dice que está bien pero apenas ha hablado, puedes preguntarle en privado cómo lleva la semana y dejarle tiempo para contestar.' },
      { title: 'Ver el hilo de un problema', description: 'Si las personas nuevas dejan de asistir a un taller, puedes comparar sus dudas y proponer una bienvenida que explique cómo incorporarse.' },
      { title: 'Dar continuidad a un propósito', description: 'Si un grupo quiere que sus reuniones sean más accesibles, puedes llevar esa intención a decisiones concretas sobre horarios, espacio y materiales.' },
      { title: 'Acompañar sin imponer', description: 'Si alguien duda entre dos cursos, puedes devolverle con tus propias palabras lo que más le importa para que pueda decidir con más claridad.' },
    ],
    weaknesses: [
      { title: 'Absorber problemas ajenos', description: 'Después de varias conversaciones difíciles, puede que sigas pendiente del teléfono toda la noche. Di hasta qué hora puedes hablar y acuerda cuándo retomar la charla.' },
      { title: 'Dar demasiado peso a una señal', description: 'Una respuesta breve puede hacerte repasar toda una conversación. Antes de sacar conclusiones, pregunta con calma si quedó algo pendiente.' },
      { title: 'Esperar la versión ideal', description: 'Un proyecto útil puede quedarse en borrador porque aún no representa del todo lo que querías. Comparte primero una versión que resuelva la necesidad más urgente.' },
      { title: 'Callar para no incomodar', description: 'Quizá aceptes un horario que no te conviene para no crear tensión. Di qué franja no puedes cubrir y ofrece otra si la tienes.' },
    ],
  },
  ISTJ: {
    traits: [
      { title: 'Confianza en lo que ya funciona', description: 'Al preparar una reunión familiar, quizá empieces por recuperar la lista que funcionó el año pasado.' },
      { title: 'Gusto por el orden', description: 'En un espacio compartido, puede que prefieras que cada herramienta tenga su sitio y vuelva allí después de usarla.' },
      { title: 'Prudencia antes de comprometerte', description: 'Antes de reservar un alojamiento, quizá leas las condiciones de cancelación aunque las fotos te hayan convencido.' },
      { title: 'Seguimiento de los compromisos', description: 'Si quedas en llevar algo el viernes, es probable que lo anotes en cuanto lo acuerdes en lugar de confiar en la memoria.' },
    ],
    strengths: [
      { title: 'Dar continuidad a lo cotidiano', description: 'En un piso compartido, puedes mantener al día los turnos y avisar con tiempo si alguien necesita un cambio.' },
      { title: 'Detectar errores pequeños', description: 'Al revisar un pedido, puedes notar que se cambió una referencia y evitar que llegue una pieza que no sirve.' },
      { title: 'Prever contratiempos', description: 'Antes de una excursión, puedes comprobar el último horario de regreso y dejar apuntada una ruta alternativa.' },
      { title: 'Dejar instrucciones claras', description: 'Si otra persona va a encargarse de abrir el local, puedes dejarle una lista breve con lo que hay que encender, revisar y registrar.' },
    ],
    weaknesses: [
      { title: 'Desconfiar de un cambio útil', description: 'Una nueva forma de organizar turnos puede parecerte innecesaria solo porque la anterior funcionaba. Pruébala una semana y compara si reduce los cambios de última hora.' },
      { title: 'Seguir la regla sin mirar el caso', description: 'Si alguien no puede cumplir un plazo por un imprevisto, quizá te aferres a la fecha original. Revisa para qué existe el plazo antes de decidir si cabe una excepción.' },
      { title: 'Dejar el agradecimiento implícito', description: 'Puede que des por hecho que alguien sabe que valoras su ayuda. Dile qué hizo y cómo te facilitó el día.' },
      { title: 'Exigirte demasiado por un error', description: 'Un dato mal anotado puede hacerte repasar un trabajo que por lo demás está bien. Corrige el dato y añade una comprobación concreta para la próxima vez.' },
    ],
  },
  ISFJ: {
    traits: [
      { title: 'Atención a pequeños detalles', description: 'Al preparar una merienda, quizá recuerdes quién toma el café sin azúcar aunque solo lo haya mencionado una vez.' },
      { title: 'Apoyo discreto', description: 'Si alguien llega por primera vez a una actividad, puede que prefieras sentarte a su lado y explicarle cómo funciona en lugar de presentarlo ante todos.' },
      { title: 'Gusto por preparar con tiempo', description: 'Si recibes visitas el sábado, quizá dejes las camas y las toallas listas el día anterior para no andar con prisas.' },
      { title: 'Preferencia por lo familiar', description: 'Al organizar una comida con amistades, puede que te apetezca repetir un plan que todos disfrutan en vez de buscar uno distinto cada vez.' },
    ],
    strengths: [
      { title: 'Convertir el cuidado en algo concreto', description: 'Si alguien vuelve tarde de un viaje, puedes dejarle una cena lista y un mensaje para que sepa dónde encontrarla.' },
      { title: 'Asegurar una buena bienvenida', description: 'Al llegar una persona nueva al equipo, puedes mostrarle dónde se guarda cada cosa y volver al día siguiente para resolver las dudas que le hayan surgido.' },
      { title: 'Mantener un apoyo en el tiempo', description: 'Si una vecina necesita ayuda durante varias semanas, puedes fijar un turno realista para hacerle la compra sin depender de avisos de última hora.' },
      { title: 'Detectar lo que falta', description: 'Antes de una reunión, puedes darte cuenta de que falta una copia para quien se incorporó a última hora y prepararla a tiempo.' },
    ],
    weaknesses: [
      { title: 'Aceptar por no defraudar', description: 'Quizá digas que sí a otro turno aunque te deje sin descanso. Antes de responder, di qué parte puedes cubrir y cuál necesita otra persona.' },
      { title: 'Apartar tus propias prioridades', description: 'Es fácil ocuparte de los recados ajenos y dejar el tuyo para otro día. Reserva primero un hueco para lo que necesitas hacer tú.' },
      { title: 'Inquietarte con avisos tardíos', description: 'Un cambio de lugar a última hora puede alterarte si ya tenías todo preparado. Confirma qué cambia y qué sigue igual antes de reorganizarte.' },
      { title: 'Guardarte una crítica', description: 'Si una corrección te deja con dudas, quizá sigas pensando en ella sin decir nada. En un momento tranquilo, pide un ejemplo y aclara qué puedes ajustar.' },
    ],
  },
  ESTJ: {
    traits: [
      { title: 'Preferencia por acuerdos claros', description: 'Antes de un viaje en grupo, quizá quieras dejar claro quién reserva y cuándo se paga, en lugar de dar por hecho que alguien se ocupará.' },
      { title: 'Gusto por poner orden', description: 'Si varias personas usan el mismo almacén, puede que te salga pensar en etiquetas y sitios fijos.' },
      { title: 'Orientación a lo concreto', description: 'Cuando alguien propone mejorar una actividad, tal vez preguntes primero qué habría que cambiar esta semana.' },
      { title: 'Satisfacción al terminar', description: 'En una mañana de recados, quizá disfrutes más tachando lo que ya está hecho que añadiendo ideas a la lista.' },
    ],
    strengths: [
      { title: 'Coordinar tareas en marcha', description: 'En una comida vecinal, puedes repartir la compra, el montaje y la limpieza de modo que nadie tenga dos tareas a la vez.' },
      { title: 'Simplificar un proceso', description: 'Si cada persona envía los pedidos de una forma distinta, puedes crear un formulario breve que recoja justo los datos necesarios.' },
      { title: 'Ordenar prioridades bajo presión', description: 'Si se retrasa la entrega de materiales, puedes decidir qué se prepara mientras tanto y avisar a quienes deben cambiar de horario.' },
      { title: 'Dar seguimiento a un acuerdo', description: 'Tras una reunión, puedes enviar un resumen con responsables y fechas para que el grupo no tenga que reconstruir lo decidido.' },
    ],
    weaknesses: [
      { title: 'Delegar solo a medias', description: 'Puedes encargar una tarea y terminar rehaciéndola porque se hizo de otra manera. Aclara qué resultado necesitas y acuerda una sola revisión intermedia.' },
      { title: 'Resolver antes de escuchar', description: 'Si alguien no cumple un turno, quizá propongas enseguida una regla más estricta. Pregunta qué se lo impidió antes de cambiar el acuerdo para todos.' },
      { title: 'Confundir orden con rigidez', description: 'Un nuevo recorrido para hacer los recados puede parecerte desordenado solo porque no sigue tu secuencia. Compara cuánto tiempo lleva cada opción antes de descartarlo.' },
      { title: 'Señalar fallos sin reconocer avances', description: 'En una revisión, quizá empieces por lo que falta y dejes sin mencionar lo que ya funciona. Reconoce un logro concreto antes de pedir el siguiente ajuste.' },
    ],
  },
  ESFJ: {
    traits: [
      { title: 'Gusto por hacer equipo', description: 'Para preparar una fiesta, quizá te apetezca organizarla entre varias personas aunque hacerlo a solas parezca más rápido.' },
      { title: 'Atención a cómo está el grupo', description: 'En una mesa grande, puede que te fijes en quién no conoce a nadie o en si hay alguien que no alcanza a oír.' },
      { title: 'Valor de los gestos compartidos', description: 'Quizá recuerdes los cumpleaños del grupo porque te gusta que cada persona tenga un momento para celebrar con las demás.' },
      { title: 'Ayuda práctica', description: 'Si alguien se muda, puede que lo primero que preguntes sea si tiene cajas o si necesita un par de manos el sábado.' },
    ],
    strengths: [
      { title: 'Facilitar las primeras conexiones', description: 'En una reunión de vecinos, puedes presentar a dos personas que tienen un interés en común para que no tengan que empezar de cero.' },
      { title: 'Coordinar ayuda sin duplicarla', description: 'Si varias familias quieren llevar comida a alguien, puedes repartir los días y preguntar por preferencias para que la ayuda sirva de verdad.' },
      { title: 'Recuperar la cooperación', description: 'Si dos personas no se ponen de acuerdo sobre el horario de una actividad, puedes preguntar qué necesita cada una y encontrar un turno que ambas puedan cubrir.' },
      { title: 'Sostener los acuerdos del grupo', description: 'En un club de lectura, puedes recordar la fecha, confirmar quién trae los libros y avisar con tiempo si cambia el lugar.' },
    ],
    weaknesses: [
      { title: 'Buscar aprobación para todo', description: 'Tras organizar una cena, quizá interpretes el silencio del chat como una mala señal. Antes de pedir opinión, pregúntate si el plan cumplió lo que querías conseguir.' },
      { title: 'Evitar una conversación incómoda', description: 'Si alguien llega tarde a cada turno, quizá dejes pasar el asunto para no tensar el ambiente. Habla en privado y pide un cambio concreto para el próximo turno.' },
      { title: 'Ofrecer más ayuda de la que cabe', description: 'Organizar una actividad y además cubrir todos los huecos puede dejarte sin tiempo propio. Di qué puedes asumir y deja claras las tareas que quedan por repartir.' },
      { title: 'Dar por hecho cómo ayudar', description: 'Un favor bien intencionado puede no ser lo que la otra persona necesita. Antes de organizarte, pregunta si prefiere ayuda práctica o simplemente compañía.' },
    ],
  },
  ISTP: {
    traits: [
      { title: 'Curiosidad por los mecanismos', description: 'Si un cajón se atasca, quizá te interese mirar por dónde roza antes de decidir si hace falta cambiar algo.' },
      { title: 'Preferencia por probar', description: 'Al estrenar una aplicación, puede que prefieras tocar un par de opciones antes de leer toda la guía.' },
      { title: 'Observación antes de intervenir', description: 'Cuando algo falla en una actividad de grupo, quizá mires primero qué está pasando en vez de sumarte a las explicaciones de inmediato.' },
      { title: 'Libertad para ajustar sobre la marcha', description: 'Si vas en bici y encuentras una calle cortada, quizá prefieras elegir el desvío en ese momento en lugar de llevar todas las rutas preparadas.' },
    ],
    strengths: [
      { title: 'Aislar el fallo', description: 'Si un altavoz no suena, puedes probar por separado el cable, la entrada y el volumen antes de decidir qué pieza necesita atención.' },
      { title: 'Aprovechar lo que tienes', description: 'Si falta un soporte para grabar, puedes aprovechar una pila de libros para colocar el teléfono y conseguir un encuadre estable.' },
      { title: 'Mantener la calma ante un contratiempo', description: 'Si se corta el sonido en una presentación, puedes señalar cómo seguir sin micrófono mientras otra persona revisa la conexión.' },
      { title: 'Elegir una solución proporcionada', description: 'Si una silla cojea por un tornillo flojo, puedes ajustar esa pieza en lugar de cambiar la silla o desmontarla entera.' },
    ],
    weaknesses: [
      { title: 'Dejar el mantenimiento para después', description: 'Si una reparación ya funciona, quizá olvides la revisión que convenía hacer unos días más tarde. Pon la fecha en el calendario en cuanto termines.' },
      { title: 'No contar lo que estás haciendo', description: 'Mientras arreglas algo, el resto puede no saber si hace falta esperar o buscar otra solución. Di qué estás probando y cuándo podrás confirmar si funciona.' },
      { title: 'Posponer decisiones lejanas', description: 'Una reserva para dentro de meses puede parecerte poco urgente hasta que se agotan las plazas. Anota la fecha a partir de la cual pierdes opciones.' },
      { title: 'Callar hasta que algo molesta mucho', description: 'Puede que aceptes interrupciones mientras trabajas hasta que ya te cuesta responder con calma. Avisa antes y ofrece una hora concreta para hablar.' },
    ],
  },
  ISFP: {
    traits: [
      { title: 'Atención a colores y texturas', description: 'En una tienda, quizá te atraiga primero cómo cae una tela o cómo cambia su color con la luz.' },
      { title: 'Decisiones con sello propio', description: 'Al decorar tu espacio, puede que elijas un objeto por lo que significa para ti, aunque no combine con el resto.' },
      { title: 'Gusto por explorar sin prisa', description: 'En un barrio nuevo, quizá disfrutes desviándote hacia una librería o un patio que te llame la atención, sin tener que seguir un itinerario.' },
      { title: 'Preferencia por un trato tranquilo', description: 'Si una conversación se pone tensa, puede que prefieras retomarla más tarde de tú a tú, en lugar de resolverla delante de todo el grupo.' },
    ],
    strengths: [
      { title: 'Expresar sin grandes discursos', description: 'Para dar las gracias, puedes hacer una tarjeta con un detalle de un recuerdo compartido que diga más que un mensaje genérico.' },
      { title: 'Hacer un lugar más acogedor', description: 'Si cuesta conversar en una sala fría y ruidosa, puedes mover las sillas, bajar la música y aprovechar una luz más suave.' },
      { title: 'Adaptar una idea a lo disponible', description: 'Si falta un material para un taller, puedes cambiar el acabado o el diseño sin que el resultado parezca un arreglo de última hora.' },
      { title: 'Dar espacio sin presionar', description: 'Si alguien no se anima a participar, puedes ofrecerle una tarea pequeña o la opción de mirar primero, sin convertirlo en el centro de atención.' },
    ],
    weaknesses: [
      { title: 'Aplazar una conversación incómoda', description: 'Si un cambio de horario te perjudica, quizá no lo menciones hasta que se vuelve costumbre. Explica qué te complica ese horario y propón un ajuste concreto.' },
      { title: 'Dejar los planes muy abiertos', description: 'Improvisar un fin de semana puede acabar en que no haya entradas. Reserva lo que se agota y deja libre el resto del día.' },
      { title: 'Dudar al mostrar algo personal', description: 'Si has hecho un diseño que te importa, quizá te cueste pedir comentarios. Pregunta primero por un detalle concreto, como la legibilidad del texto.' },
      { title: 'Perder el hilo de las tareas repetidas', description: 'Si vendes tus creaciones, puede que anotar los pedidos te resulte menos atractivo que preparar las piezas. Usa una lista breve con pedido, fecha y estado.' },
    ],
  },
  ESTP: {
    traits: [
      { title: 'Aprender al probar', description: 'En tu primer día en una cancha nueva, quizá prefieras jugar una ronda corta antes de repasar todas las reglas.' },
      { title: 'Atención a lo que pasa ahora', description: 'En un mercado concurrido, puede que notes qué fila avanza más rápido antes de decidir dónde comprar.' },
      { title: 'Gusto por un reto inmediato', description: 'Si en un juego falta una persona, quizá te pique la curiosidad y te sumes aunque aún no sepas cómo se juega.' },
      { title: 'Facilidad para iniciar contacto', description: 'En un sitio nuevo, puede que prefieras preguntarle a alguien del lugar dónde comer en vez de comparar reseñas durante media hora.' },
    ],
    strengths: [
      { title: 'Reaccionar sin paralizar al grupo', description: 'Si el espacio de una actividad sigue cerrado, puedes contactar con quien tiene la llave y empezar mientras tanto una parte que no depende de la sala.' },
      { title: 'Negociar en lo concreto', description: 'Si dos grupos necesitan la misma cancha, puedes escuchar cuánto tiempo pide cada uno y proponer turnos que los dos puedan usar.' },
      { title: 'Leer señales en el momento', description: 'Si ves que nadie sigue una explicación, puedes pasar a una demostración para que las instrucciones se entiendan al verlas en acción.' },
      { title: 'Usar bien los recursos disponibles', description: 'Si faltan mesas en una feria, puedes reorganizar los puestos según el espacio que necesita cada uno en vez de detener el montaje.' },
    ],
    weaknesses: [
      { title: 'Decidir sin mirar el coste', description: 'Una oferta puede llevarte a pagar en el momento sin ver las condiciones de devolución. Antes de aceptar, comprueba el precio total y qué pasa si cambias de idea.' },
      { title: 'Olvidar el seguimiento', description: 'Tras resolver un problema en el momento, puede quedar pendiente avisar a quien no estaba. Cierra con un mensaje breve que diga qué cambió y a quién afecta.' },
      { title: 'Dejar lo lejano sin preparar', description: 'Si una salida es dentro de un mes, puede que te acuerdes de reservar cuando ya quedan pocos horarios. Pon un aviso para el día en que abran las reservas.' },
      { title: 'Actuar antes de escuchar', description: 'Si un amigo te cuenta un problema, quizá empieces a mover contactos antes de saber si quiere ese tipo de ayuda. Pregunta qué le vendría bien antes de intervenir.' },
    ],
  },
  ESFP: {
    traits: [
      { title: 'Gusto por disfrutar en compañía', description: 'Si encuentras un sitio con música en directo, quizá lo primero que pienses sea a quién le gustaría ir contigo.' },
      { title: 'Sensibilidad al ambiente', description: 'Al entrar en un café, puede que notes antes la luz, la música y el ruido de las mesas que cuánto cuesta el menú.' },
      { title: 'Espontaneidad con los planes', description: 'Si sale el sol después de días de lluvia, quizá te animes a proponer una merienda al aire libre esa misma tarde.' },
      { title: 'Expresión abierta de la alegría', description: 'Si alguien del grupo recibe una buena noticia, puede que se te note la ilusión enseguida y propongas celebrarlo.' },
    ],
    strengths: [
      { title: 'Romper el hielo', description: 'En un encuentro donde casi nadie se conoce, puedes proponer un juego sencillo que dé a todos algo de lo que hablar.' },
      { title: 'Ajustar el ambiente al grupo', description: 'Si la música tapa las conversaciones, puedes bajarla y mover algunas sillas para que sea más fácil charlar.' },
      { title: 'Animar a participar sin presionar', description: 'Si alguien duda si sumarse a una actividad, puedes ofrecerle que te acompañe en la primera ronda en lugar de pedirle que empiece en solitario.' },
      { title: 'Mantener el ánimo cuando cambia el plan', description: 'Si se cancela una actuación, puedes proponer una actividad breve con lo que hay en el lugar para que el grupo no se quede esperando sin saber qué hacer.' },
    ],
    weaknesses: [
      { title: 'Comprar por el entusiasmo del momento', description: 'Algo que llama la atención en una feria puede salirse de lo que tenías pensado gastar. Fija un presupuesto antes de ir y da una vuelta antes de decidir si lo compras.' },
      { title: 'Pasar por alto la organización', description: 'Puedes tener listo el lugar de la fiesta y olvidar quién recoge las llaves. Repasa una lista con lo imprescindible el día anterior.' },
      { title: 'Perder interés en lo repetitivo', description: 'Apuntar gastos puede ser lo último que te apetezca al volver a casa. Hazlo en cinco minutos justo después de una rutina que ya tengas, como preparar el café.' },
      { title: 'Llenar la agenda sin mirar más allá', description: 'Varios planes atractivos pueden dejarte sin tiempo para preparar el lunes. Mira la semana entera y deja un hueco libre antes de apuntarte a otro.' },
    ],
  },
  INFP: {
    traits: [
      { title: 'Decisiones que encajan con tus valores', description: 'Al elegir un proyecto, quizá te importe más poder defender su propósito que lo bien que quede en el currículum.' },
      { title: 'Imaginación narrativa', description: 'Una escena en el autobús puede bastarte para imaginar la historia de un personaje que no habías pensado antes.' },
      { title: 'Tiempo para entender lo que sientes', description: 'Tras una charla intensa, puede que necesites escribir unas líneas o salir a caminar para ordenar lo que te dejó.' },
      { title: 'Independencia al expresarte', description: 'Si preparas un regalo, quizá prefieras hacerlo a tu manera, aunque comprar lo que está de moda sea más rápido.' },
    ],
    strengths: [
      { title: 'Escuchar sin intentar arreglarlo todo', description: 'Si alguien se siente fuera de lugar en un grupo, puedes escuchar qué le pasó y poner en palabras su incomodidad sin apresurarte a darle consejos.' },
      { title: 'Dar forma a una idea difícil', description: 'Para explicar lo que significa despedirse de un lugar, puedes contar una escena cotidiana que acerque esa sensación a quien nunca la ha vivido.' },
      { title: 'Abrir espacio a otra perspectiva', description: 'Si en una actividad todos prefieren hablar en público, puedes proponer que también se acepten aportes escritos para no dejar fuera a quien prefiere expresarse así.' },
      { title: 'Sostener una causa con hechos', description: 'Si te importa que más gente use la biblioteca del barrio, puedes asumir un turno regular de intercambio de libros en lugar de limitarte a difundir la idea.' },
    ],
    weaknesses: [
      { title: 'Buscar una opción perfecta', description: 'Al elegir un curso, quizá descartes opciones útiles porque ninguna encaja del todo. Decide qué dos cosas son imprescindibles y prueba la que las cumpla.' },
      { title: 'Sentir una crítica como algo personal', description: 'Si te piden cambios en un relato que te importa, puede costarte separar el texto de lo que significa para ti. Pide que señalen el pasaje que no se entiende y decide qué ajuste conserva tu intención.' },
      { title: 'Evitar un desacuerdo por cuidar el vínculo', description: 'Si un reparto de gastos te parece injusto, quizá calles para no discutir. Describe el gasto concreto y plantea una forma de repartirlo que se pueda revisar.' },
      { title: 'Quedarte en la idea', description: 'Imaginar un proyecto creativo puede ser más cómodo que hacer una primera versión imperfecta. Date veinte minutos para terminar un boceto que puedas mirar al día siguiente.' },
    ],
  },
} satisfies Record<MBTIType, TypeOverview>;
