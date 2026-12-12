/* ==========================================================
   DATOS DE EJEMPLO DE LA MAQUETA
   Catálogo de cursos + datos iniciales (alumnos, empresas,
   certificados). Precios, preguntas y personas son de ejemplo:
   se reemplazan con la planilla de cursos de Ismontmar.
   ========================================================== */

var CURSOS = [
  {
    id: 'altura',
    nombre: 'Trabajo Seguro en Altura',
    etiqueta: 'Más solicitado',
    horas: 16, modalidad: 'Teórico-práctico', precio: 45000, plazoDias: 30,
    foto: 'img/curso-altura.jpg',
    resumen: 'Normativa vigente, sistemas de detención de caídas, inspección de arnés y rescate.',
    descripcion: 'Curso para trabajadores que realizan tareas sobre 1,8 metros. Revisa la normativa, el uso correcto de los sistemas de detención de caídas y los procedimientos de rescate, con certificación válida para faenas industriales, forestales y de construcción.',
    dirigido: 'Trabajadores de faenas industriales, forestales y de construcción.',
    lecciones: [
      { t: 'Marco legal del trabajo en altura', tipo: 'Video', min: 18 },
      { t: 'Sistemas de detención de caídas', tipo: 'Video', min: 24 },
      { t: 'Puntos de anclaje y líneas de vida', tipo: 'Lectura', min: 15 },
      { t: 'Inspección y uso del arnés', tipo: 'Video', min: 20 },
      { t: 'Procedimientos de rescate', tipo: 'Lectura', min: 16 }
    ],
    material: ['Manual Trabajo Seguro en Altura (PDF)', 'Ficha de inspección de arnés (PDF)'],
    preguntas: [
      { p: '¿Desde qué altura se considera trabajo en altura según la normativa chilena?', a: ['1,0 metro', '1,8 metros', '3,0 metros', '5,0 metros'], c: 1 },
      { p: '¿Qué elemento del sistema de detención de caídas se ajusta al cuerpo del trabajador?', a: ['La línea de vida', 'El punto de anclaje', 'El arnés de cuerpo completo', 'El absorbedor de energía'], c: 2 },
      { p: '¿Cuándo se debe inspeccionar el arnés?', a: ['Una vez al año', 'Solo si se ve dañado', 'Antes de cada uso', 'Cada seis meses'], c: 2 },
      { p: '¿Qué función cumple el absorbedor de energía?', a: ['Aumentar la velocidad de descenso', 'Reducir la fuerza de impacto al detener una caída', 'Unir el arnés al casco', 'Reemplazar el punto de anclaje'], c: 1 },
      { p: 'Un arnés que detuvo una caída debe:', a: ['Seguir usándose con normalidad', 'Lavarse y reutilizarse', 'Retirarse de uso', 'Guardarse para emergencias'], c: 2 },
      { p: '¿Dónde debe ubicarse el punto de anclaje idealmente?', a: ['Bajo los pies del trabajador', 'A la altura de la cintura', 'Sobre la cabeza del trabajador', 'En cualquier lugar firme'], c: 2 },
      { p: '¿Qué se debe tener antes de iniciar un trabajo en altura?', a: ['Un plan de rescate', 'Solo el casco', 'Autorización verbal', 'Nada especial'], c: 0 },
      { p: 'El síndrome de suspensión ocurre cuando:', a: ['El trabajador queda colgado del arnés por mucho tiempo', 'Se usa casco sin barbiquejo', 'Se sube una escalera muy rápido', 'Se trabaja de noche'], c: 0 }
    ]
  },
  {
    id: 'extintores',
    nombre: 'Uso y Manejo de Extintores',
    etiqueta: 'Disponible',
    horas: 8, modalidad: 'Teórico-práctico', precio: 32000, plazoDias: 30,
    foto: '', /* la única foto real (img/clase-extintores.jpg) se ve borrosa en grande: se usa en "Quiénes somos" */
    resumen: 'Tipos de fuego, tipos de extintor y técnicas de control inicial de un amago de incendio.',
    descripcion: 'Aprende a actuar correctamente ante un amago de incendio, utilizando el extintor adecuado de forma segura y eficaz. Enfoque práctico y preventivo, con certificación incluida.',
    dirigido: 'Trabajadores, empresas y público en general.',
    lecciones: [
      { t: 'Química del fuego y clases de fuego', tipo: 'Video', min: 15 },
      { t: 'Tipos de extintor y su uso', tipo: 'Video', min: 18 },
      { t: 'Técnica de operación del extintor', tipo: 'Video', min: 12 },
      { t: 'Control inicial y evacuación', tipo: 'Lectura', min: 10 }
    ],
    material: ['Manual Uso y Manejo de Extintores (PDF)'],
    preguntas: [
      { p: '¿Cuáles son los tres elementos del triángulo del fuego?', a: ['Calor, oxígeno y combustible', 'Agua, aire y calor', 'Humo, llama y calor', 'Gas, chispa y viento'], c: 0 },
      { p: 'Un fuego de clase A corresponde a:', a: ['Líquidos inflamables', 'Equipos eléctricos', 'Sólidos combustibles como madera y papel', 'Metales'], c: 2 },
      { p: '¿Qué extintor NO debe usarse en un fuego eléctrico energizado?', a: ['CO2', 'Polvo químico seco', 'Agua', 'Ninguno'], c: 2 },
      { p: '¿Hacia dónde se dirige el chorro del extintor?', a: ['A la parte alta de las llamas', 'A la base del fuego', 'Al humo', 'Al techo'], c: 1 },
      { p: 'Antes de operar el extintor se debe:', a: ['Retirar el pasador de seguridad', 'Agitarlo boca abajo', 'Abrir la válvula de fondo', 'Calentarlo'], c: 0 },
      { p: 'Los fuegos de clase B corresponden a:', a: ['Metales combustibles', 'Líquidos y gases inflamables', 'Papel y cartón', 'Aceites de cocina'], c: 1 },
      { p: 'Si el fuego no se controla en los primeros segundos, se debe:', a: ['Buscar otro extintor', 'Evacuar y dar aviso', 'Echar agua', 'Esperar'], c: 1 }
    ]
  },
  {
    id: 'auxilios',
    nombre: 'Primeros Auxilios y RCP Básico',
    etiqueta: 'Disponible',
    horas: 12, modalidad: 'Teórico-práctico', precio: 38000, plazoDias: 30,
    foto: 'img/curso-primeros-auxilios.jpg',
    resumen: 'Evaluación del paciente, RCP adulto y manejo de las emergencias más frecuentes.',
    descripcion: 'Aprende a actuar de forma rápida y segura ante una emergencia, pudiendo salvar una vida mientras llega la atención médica. Incluye evaluación inicial del paciente, técnicas básicas de primeros auxilios y reanimación cardiopulmonar en adultos.',
    dirigido: 'Trabajadores, empresas y público en general.',
    lecciones: [
      { t: 'Evaluación inicial del paciente', tipo: 'Video', min: 16 },
      { t: 'Reanimación cardiopulmonar (RCP) adulto', tipo: 'Video', min: 22 },
      { t: 'Hemorragias, quemaduras y fracturas', tipo: 'Video', min: 20 },
      { t: 'Manejo de emergencias frecuentes', tipo: 'Lectura', min: 14 }
    ],
    material: ['Manual Primeros Auxilios y RCP (PDF)', 'Guía rápida RCP (PDF)'],
    preguntas: [
      { p: '¿Qué es lo primero que se debe hacer ante una emergencia?', a: ['Mover al paciente', 'Evaluar que la escena sea segura', 'Darle agua', 'Iniciar RCP de inmediato'], c: 1 },
      { p: '¿Cuántas compresiones por minuto se recomiendan en RCP adulto?', a: ['40 a 60', '60 a 80', '100 a 120', '150 a 180'], c: 2 },
      { p: '¿Qué profundidad deben tener las compresiones en un adulto?', a: ['1 a 2 cm', '5 a 6 cm', '10 cm', 'La que se pueda'], c: 1 },
      { p: 'Ante una hemorragia externa, lo primero es:', a: ['Aplicar presión directa', 'Poner un torniquete siempre', 'Lavar con alcohol', 'Elevar al paciente'], c: 0 },
      { p: '¿Qué número se llama para pedir una ambulancia en Chile?', a: ['131', '132', '133', '134'], c: 0 },
      { p: 'Una quemadura leve se enfría con:', a: ['Hielo directo', 'Agua corriente a temperatura ambiente', 'Pasta dental', 'Aceite'], c: 1 },
      { p: '¿Para qué sirve un DEA?', a: ['Medir la presión', 'Aplicar una descarga ante un paro cardíaco', 'Dar oxígeno', 'Inmovilizar fracturas'], c: 1 }
    ]
  },
  {
    id: 'aversion',
    nombre: 'Examen Aversión al Riesgo',
    etiqueta: 'Examen',
    horas: 2, modalidad: 'Evaluación', precio: 18000, plazoDias: 15,
    foto: '',
    resumen: 'Evaluación exigida para trabajos en altura. Se rinde en línea y el resultado queda certificado.',
    descripcion: 'Examen que evalúa la percepción y conducta del trabajador frente al riesgo, exigido por muchas empresas antes de autorizar trabajos en altura.',
    dirigido: 'Trabajadores que realizarán trabajos en altura.',
    lecciones: [
      { t: 'Instrucciones del examen', tipo: 'Lectura', min: 5 }
    ],
    material: ['Instructivo del examen (PDF)'],
    preguntas: [
      { p: 'Si ves a un compañero trabajando en altura sin arnés, lo correcto es:', a: ['Seguir con mi trabajo', 'Avisarle y detener la tarea', 'Sacarle una foto', 'Esperar a que termine'], c: 1 },
      { p: 'Si un equipo de protección está dañado:', a: ['Lo uso igual con cuidado', 'Lo reporto y no lo uso', 'Lo reparo con cinta', 'Lo presto a otro'], c: 1 },
      { p: 'Con apuro por terminar una tarea, lo más seguro es:', a: ['Saltarse pasos del procedimiento', 'Mantener el procedimiento completo', 'Trabajar sin supervisor', 'Quitarse el casco'], c: 1 },
      { p: 'Si no entiendes una instrucción de trabajo:', a: ['Hago lo que creo mejor', 'Pregunto antes de empezar', 'Copio a un compañero', 'No hago nada'], c: 1 },
      { p: 'Ante viento fuerte en una tarea en altura:', a: ['Sigo igual', 'Evalúo y suspendo si hay riesgo', 'Me amarro a una baranda', 'Trabajo más rápido'], c: 1 },
      { p: 'Un accidente sin lesiones (cuasi accidente) se debe:', a: ['Ignorar', 'Reportar', 'Ocultar', 'Contar solo a un amigo'], c: 1 }
    ]
  },
  {
    id: 'karin',
    nombre: 'Ley Karin: prevención del acoso laboral',
    etiqueta: 'Nuevo',
    horas: 8, modalidad: 'En línea', precio: 28000, plazoDias: 30,
    foto: 'img/curso-ley-karin.jpg',
    resumen: 'Ley 21.643: prevención, investigación y sanción del acoso laboral, sexual y la violencia en el trabajo.',
    descripcion: 'Capacitación sobre la Ley 21.643 (Ley Karin): qué conductas sanciona, cómo se previenen, cómo se denuncian y qué obligaciones tiene la empresa.',
    dirigido: 'Trabajadores, jefaturas y empresas de todo rubro.',
    lecciones: [
      { t: 'Qué es la Ley Karin', tipo: 'Video', min: 14 },
      { t: 'Acoso laboral, sexual y violencia en el trabajo', tipo: 'Video', min: 18 },
      { t: 'Protocolo de prevención y denuncia', tipo: 'Lectura', min: 12 }
    ],
    material: ['Resumen Ley 21.643 (PDF)', 'Modelo de protocolo de prevención (PDF)'],
    preguntas: [
      { p: '¿Qué número tiene la Ley Karin?', a: ['Ley 16.744', 'Ley 21.643', 'Ley 20.123', 'Ley 19.628'], c: 1 },
      { p: 'Para que exista acoso laboral según la Ley Karin:', a: ['Debe repetirse muchas veces', 'Basta una sola conducta grave', 'Debe haber testigos', 'Debe ser de un jefe'], c: 1 },
      { p: '¿Quién debe tener un protocolo de prevención?', a: ['Solo empresas grandes', 'Todo empleador', 'Solo el sector público', 'Nadie, es voluntario'], c: 1 },
      { p: 'Una denuncia puede presentarse ante:', a: ['La empresa o la Dirección del Trabajo', 'Solo Carabineros', 'Solo un tribunal', 'Redes sociales'], c: 0 },
      { p: 'La violencia en el trabajo incluye conductas de:', a: ['Solo compañeros', 'Terceros ajenos, como clientes', 'Solo jefaturas', 'Nadie'], c: 1 },
      { p: 'Durante una investigación, la empresa debe:', a: ['Despedir al denunciante', 'Adoptar medidas de resguardo', 'Hacerla pública', 'No hacer nada'], c: 1 }
    ]
  }
];

/* Reglas de la evaluación (iguales para todos los cursos en la maqueta) */
var EVALUACION = { preguntas: 5, exigencia: 0.6, intentos: 2, minutos: 15 };

/* Datos iniciales: lo que el panel muestra la primera vez */
var DATOS_INICIALES = {
  empresas: [
    { id: 'emp1', nombre: 'Forestal Los Robles SpA', rut: '76.543.210-K', usuario: 'losrobles', contacto: 'Patricia Muñoz', correo: 'pmunoz@ejemplo.cl' },
    { id: 'emp2', nombre: 'Constructora Malleco Ltda.', rut: '77.123.456-3', usuario: 'malleco', contacto: 'Jorge Riquelme', correo: 'jriquelme@ejemplo.cl' }
  ],
  alumnos: [
    { rut: '12.345.678-5', nombre: 'Juan Pérez Soto', correo: 'jperez@ejemplo.cl', empresa: 'emp1' },
    { rut: '15.432.987-1', nombre: 'María González Lagos', correo: 'mgonzalez@ejemplo.cl', empresa: 'emp1' },
    { rut: '17.876.543-2', nombre: 'Luis Contreras Vera', correo: 'lcontreras@ejemplo.cl', empresa: 'emp1' },
    { rut: '16.111.222-3', nombre: 'Camila Fuentes Rojas', correo: 'cfuentes@ejemplo.cl', empresa: 'emp2' },
    { rut: '18.999.888-7', nombre: 'Pedro Sandoval Mora', correo: 'psandoval@ejemplo.cl', empresa: '' }
  ],
  /* inscripciones: un alumno en un curso */
  inscripciones: [
    { id: 'i1', rut: '12.345.678-5', curso: 'altura', inicio: -40, vista: 5, intentos: 1, nota: 6.4, estado: 'aprobado', folio: 'IM-2026-0147' },
    { id: 'i2', rut: '15.432.987-1', curso: 'altura', inicio: -26, vista: 3, intentos: 0, nota: null, estado: 'en curso', folio: '' },
    { id: 'i3', rut: '17.876.543-2', curso: 'aversion', inicio: -12, vista: 1, intentos: 0, nota: null, estado: 'en curso', folio: '' },
    { id: 'i4', rut: '16.111.222-3', curso: 'auxilios', inicio: -20, vista: 4, intentos: 1, nota: 5.8, estado: 'aprobado', folio: 'IM-2026-0152' },
    { id: 'i5', rut: '18.999.888-7', curso: 'extintores', inicio: -3, vista: 1, intentos: 0, nota: null, estado: 'en curso', folio: '' },
    { id: 'i6', rut: '16.111.222-3', curso: 'karin', inicio: -9, vista: 3, intentos: 1, nota: 6.0, estado: 'aprobado', folio: 'IM-2026-0158' }
  ],
  ventas: [
    { id: 'V-1041', dia: -40, comprador: 'Forestal Los Robles SpA', detalle: 'Trabajo Seguro en Altura ×2', total: 90000, medio: 'Transferencia' },
    { id: 'V-1043', dia: -20, comprador: 'Constructora Malleco Ltda.', detalle: 'Primeros Auxilios y RCP ×1', total: 38000, medio: 'Débito' },
    { id: 'V-1044', dia: -12, comprador: 'Forestal Los Robles SpA', detalle: 'Examen Aversión al Riesgo ×1', total: 18000, medio: 'Crédito' },
    { id: 'V-1045', dia: -9, comprador: 'Constructora Malleco Ltda.', detalle: 'Ley Karin ×1', total: 28000, medio: 'Débito' },
    { id: 'V-1046', dia: -3, comprador: 'Pedro Sandoval Mora', detalle: 'Uso y Manejo de Extintores ×1', total: 32000, medio: 'Crédito' }
  ],
  /* Certificados emitidos en papel antes de la plataforma.
     En el sistema real se leen desde una planilla de Google. */
  papel: [
    { folio: 'IM-2025-0031', nombre: 'Roberto Catalán Pino', rut: '11.222.333-4', curso: 'Trabajo Seguro en Altura', fecha: '2025-07-03' },
    { folio: 'IM-2025-0032', nombre: 'Andrea Leal Muñoz', rut: '13.444.555-6', curso: 'Trabajo Seguro en Altura', fecha: '2025-07-03' },
    { folio: 'IM-2025-0044', nombre: 'Héctor Vidal Soto', rut: '9.876.543-2', curso: 'Uso y Manejo de Extintores', fecha: '2025-09-15' },
    { folio: 'IM-2026-0008', nombre: 'Fabiola Torres Ruiz', rut: '14.567.890-1', curso: 'Primeros Auxilios y RCP Básico', fecha: '2026-02-08' }
  ],
  cotizaciones: [
    { dia: -2, nombre: 'Sergio Pavez, Jefe de Prevención', empresa: 'Aserradero El Huape', correo: 'spavez@ejemplo.cl', curso: 'Trabajo Seguro en Altura', cantidad: 18, estado: 'Nueva' }
  ],
  avisos: []
};
