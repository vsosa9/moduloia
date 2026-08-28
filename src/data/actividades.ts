import { Actividad } from "../types";

export const actividades: Actividad[] = [
  {
    id: "A1",
    ruta: "explorador",
    dimension: "lenguaje",
    titulo: "Prompt Battle",
    tiempoEstimado: "20–30 min",
    herramientas: ["ChatGPT", "Claude"],
    detonante: "La IA no lee tu mente, lee exactamente lo que escribes. Aprende a hackear sus respuestas con un prompt de nivel Dios.",
    pasos: [
      "Elige un tema real: explicar una tarea difícil, redactar un correo formal o simular un examen de repaso.",
      "Ronda 1: Escribe un prompt súper corto, como se te ocurra directamente, y mira qué respuesta tan básica obtienes.",
      "Ronda 2: Agrégale superpoderes al prompt: dale un Rol, indícale una Meta clara y el Formato exacto de respuesta.",
      "Ronda 3: Pídele a la IA una autocrítica: 'Analiza tu respuesta anterior y mejórala para que sea súper divertida y fácil para un estudiante de 15 años'.",
      "Escribe tu reflexión final: ¿Qué cambió entre la Ronda 1 y la Ronda 3? ¿Cómo te servirá este hack en tu día a día?"
    ],
    miniProducto: "Tus 3 niveles de prompts comparados y tu reflexión crítica sobre la precisión de la IA.",
    checklist: [
      "Completé las 3 rondas con el mismo tema",
      "El prompt de la Ronda 3 es mucho más específico",
      "Anoté mis reflexiones con honestidad"
    ],
    planB: "Escribe tus prompts en papel imaginando la respuesta ideal que esperarías recibir."
  },
  {
    id: "B1",
    ruta: "explorador",
    dimension: "decisiones",
    titulo: "Tres IAs, una pregunta",
    tiempoEstimado: "25–35 min",
    herramientas: ["ChatGPT", "Gemini", "Perplexity"],
    detonante: "Distintas IAs se comportan de formas diferentes. Compara la misma pregunta en tres herramientas, analiza sus diferencias y forma tu propio criterio.",
    pasos: [
      "Elige un dilema interesante: '¿Los algoritmos destruyen nuestra atención?' o '¿Estudiar una sola carrera ya pasó de moda?'.",
      "Haz exactamente la misma pregunta en ChatGPT, Gemini y Perplexity simultáneamente.",
      "Analiza las diferencias: ¿Quién cita fuentes reales? ¿Quién es 100% neutral? ¿Quién da la mejor respuesta?",
      "Fusiona las tres respuestas en un texto propio de 5 líneas con tu opinión informada.",
      "Completa tu lección aprendida: 'De ahora en adelante, cuando consulte con IA, mi estrategia será...'"
    ],
    miniProducto: "Tabla comparativa interactiva, tu síntesis analítica y tu estrategia de consulta crítica.",
    checklist: [
      "Pregunté exactamente lo mismo en las 3 IAs",
      "Completé la tabla de criterios de evaluación",
      "Redacté mi propia respuesta sin copiar y pegar"
    ],
    planB: "Compara tu pregunta buscando en un libro de texto, tus apuntes y preguntándole a un familiar."
  },
  {
    id: "C1",
    ruta: "explorador",
    dimension: "creacion",
    titulo: "Una canción sobre mi mundo",
    tiempoEstimado: "20–30 min",
    herramientas: ["Suno AI", "Canva AI"],
    detonante: "La IA hace canciones en 10 segundos, pero no tiene corazón ni vivencias reales. Dirígela para contar tu verdadera historia.",
    pasos: [
      "Elige un tema personal: el ruido de tu calle, una emoción fuerte o tu lugar preferido en el mundo.",
      "Crea 3 versiones en Suno AI cambiando el ritmo (ej: Trap pesado, Cumbia alegre, Acústico de guitarra).",
      "Crea la portada de tu single en Canva o Adobe Firefly con un prompt loco de inteligencia artificial.",
      "Reflexiona: ¿Qué capturó la IA que te sorprendió? ¿Qué sentimientos humanos profundos arruinó por completo?"
    ],
    miniProducto: "Enlace a tu temazo musical, la portada generada con IA y tu crítica artística personal.",
    checklist: [
      "Elegí un tema personal y auténtico",
      "Generé variantes en distintos estilos musicales",
      "Creé una portada que encaja con el ritmo de la canción",
      "Anoté los límites emocionales del arte robótico"
    ],
    planB: "Escribe a mano la letra, la estructura (coro/verso) y dibuja el concepto de la portada en tu cuaderno."
  },
  {
    id: "D1",
    ruta: "explorador",
    dimension: "trabajo",
    titulo: "El podcast que no grabé",
    tiempoEstimado: "25–35 min",
    herramientas: ["NotebookLM", "ChatGPT"],
    detonante: "Las profesiones cambian tan rápido que lo aprendido hace dos años ya es viejo. Investiga tu futuro y genera tu podcast con un clic.",
    pasos: [
      "Elige una carrera que te encante o te dé curiosidad (ej: Ingeniería, Arte Digital, Marketing).",
      "Busca 2 artículos rápidos o videos sobre cómo la IA está cambiando esa profesión hoy.",
      "Sube las fuentes a NotebookLM y haz clic en 'Audio Overview' para generar una charla de podcast con dos presentadores virtuales.",
      "Escucha el podcast y anota: 2 conceptos clave que dijeron, 1 cosa importante que olvidaron y 1 idea loca que te sorprendió.",
      "Responde: ¿Cambió tu visión sobre esta carrera? ¿Aún consideras estudiarla en el futuro?"
    ],
    miniProducto: "Tu libreta de apuntes del podcast de IA y tu plan de carrera actualizado con tecnología.",
    checklist: [
      "Subí al menos 2 fuentes reales sobre mi profesión",
      "Generé y escuché la charla de los dos presentadores de IA",
      "Tomé notas sobre aciertos y fallas del podcast algorítmico"
    ],
    planB: "Investiga en internet de forma tradicional y escribe un guion de 2 minutos simulando el podcast."
  },
  {
    id: "E1",
    ruta: "explorador",
    dimension: "sociedad",
    titulo: "Mi algoritmo me delata",
    tiempoEstimado: "15–20 min",
    herramientas: ["Instagram / TikTok", "Gemini"],
    detonante: "Hay un sistema que sabe qué ves a las 11:00 p.m. y qué música pones cuando estás triste. ¿Quién es? Tu algoritmo de recomendaciones.",
    pasos: [
      "Abre TikTok, Instagram o YouTube y anota los primeros 6 contenidos sugeridos que te aparecieron en tu feed principal.",
      "Pásale tu lista a Gemini con este prompt: 'Estas son mis sugerencias: [pega tu lista]. Dime mi perfil psicológico y qué marcas querrán patrocinarme'.",
      "Analiza el veredicto de la IA: ¿Fue acertado, exagerado o te dio un poco de miedo ver lo bien que te conoce?",
      "Completa tus 3 compromisos digitales: 'Mi algoritmo cree que soy...', 'Me parece...', y 'Mi nueva regla de oro en redes será...'"
    ],
    miniProducto: "Tu bitácora de feed, reporte de personalidad de Gemini y tu nueva regla para hackear el algoritmo.",
    checklist: [
      "Registré mis 6 recomendaciones reales de pantalla",
      "Consulté a Gemini con el prompt recomendado",
      "Diseñé una regla concreta para tomar el control de mi feed"
    ],
    planB: "Analiza tú mismo tus sugerencias recientes e identifica qué patrones o categorías se repiten."
  },
  {
    id: "A2",
    ruta: "creador",
    dimension: "lenguaje",
    titulo: "Mi asistente personal de estudio",
    tiempoEstimado: "60–75 min",
    herramientas: ["Claude", "Google Docs"],
    detonante: "Un buen prompt no se usa una vez — se guarda y se reutiliza. Hoy vas a construir tu kit personal de prompts para el resto del año escolar.",
    pasos: [
      "Identifica 3 tareas académicas que repites seguido (resumir textos largos, preparar un examen, entender un tema difícil, escribir un ensayo).",
      "Para cada tarea diseña un prompt con estructura fija: contexto + instrucción + formato de respuesta esperado.",
      "Prueba cada prompt con contenido real de tus clases actuales. Ajusta hasta que funcione bien.",
      "Documenta la versión final de cada prompt con una nota de por qué cada parte importa.",
      "Responde: ¿cuál de los 3 te va a ahorrar más tiempo? ¿Por qué?"
    ],
    miniProducto: "3 plantillas de prompt documentadas + ejemplos de uso + respuesta a la pregunta de cierre. Este kit lo usarán de verdad el resto del año.",
    checklist: [
      "Diseñé 3 prompts con estructura clara (contexto + instrucción + formato)",
      "Probé cada uno con contenido real de mis clases",
      "Ajusté al menos uno después de la primera prueba",
      "Puedo explicar por qué cada parte del prompt importa"
    ],
    planB: "Diseñar las plantillas a mano pensando en qué necesitaría explicarle a alguien para que hiciera esa tarea exacta; probarlas con IA después."
  },
  {
    id: "B2",
    ruta: "creador",
    dimension: "decisiones",
    titulo: "Defensora o amenaza: elige tu caso",
    tiempoEstimado: "65–80 min",
    herramientas: ["Perplexity", "Claude"],
    detonante: "No es ética abstracta. Son casos reales con personas reales afectadas. Hoy vas a elegir uno, entenderlo a fondo y decidir qué piensas tú.",
    pasos: [
      "Elige uno de estos casos reales o busca el tuyo: algoritmo de contratación que discriminó por género (Amazon, 2018) / IA de salud que diagnosticó mejor que médicos (dermatología, Stanford) / sistema de vigilancia con reconocimiento facial en ciudades / IA que predijo reincidencia criminal (COMPAS, EE.UU.).",
      "Investiga con Perplexity: qué pasó, quién se benefició, quién fue afectado, qué se hizo después.",
      "Usa Claude para construir tu argumento: ¿debería haberse usado esta IA? ¿Bajo qué condiciones sí o no?",
      "Escribe tu postura en 250–350 palabras con al menos 2 fuentes citadas.",
      "Prepara 2 posibles contraargumentos y tu respuesta a cada uno."
    ],
    miniProducto: "Ficha del caso (qué pasó, quién, impacto) + argumento propio con fuentes + 2 contraargumentos respondidos.",
    checklist: [
      "Investigué el caso con fuentes reales",
      "Mi argumento tiene postura clara y evidencia",
      "Cité al menos 2 fuentes",
      "Preparé y respondí 2 contraargumentos"
    ],
    planB: "Investigar el caso con recursos disponibles offline y construir el argumento sin IA — el ejercicio de pensamiento crítico funciona igual."
  },
  {
    id: "C2",
    ruta: "creador",
    dimension: "creacion",
    titulo: "Contenido que suena a mí",
    tiempoEstimado: "75–90 min",
    herramientas: ["ElevenLabs", "CapCut", "Claude"],
    detonante: "La IA puede generar contenido genérico en segundos. Lo difícil — y lo que vale — es que se note que eres tú quien está detrás. Hoy produces algo que podrías publicar.",
    pasos: [
      "Elige un tema que te importe: una causa, una pasión, algo de tu comunidad, algo que quieras enseñar.",
      "Escribe el guión con Claude: pídele que escriba en primera persona con tu tono, dándole contexto de quién eres y qué quieres transmitir. Edítalo hasta que suene como tú.",
      "Genera la narración en ElevenLabs con la voz que más se acerque a tu estilo (free: hasta ~10 min de audio/mes).",
      "Monta el video en CapCut: narración de ElevenLabs + imágenes o video de fondo + texto en pantalla.",
      "Escribe una 'nota del autor' (150 palabras): qué decidiste tú y qué hizo la IA."
    ],
    miniProducto: "Video final (mínimo 60 segundos) + nota del autor. Algo que pueden publicar en Instagram, TikTok o YouTube.",
    checklist: [
      "El guión fue editado por mí hasta sonar como yo",
      "Usé ElevenLabs para la narración",
      "Monté el video completo en CapCut",
      "Escribí la nota del autor con honestidad"
    ],
    planB: "Escribir el guión completo y grabar la narración con su propia voz en el teléfono; montar el video cuando haya conexión."
  },
  {
    id: "D2",
    ruta: "creador",
    dimension: "trabajo",
    titulo: "Rediseña tu semana",
    tiempoEstimado: "60–75 min",
    herramientas: ["Gemini", "Google Docs"],
    detonante: "La IA no es solo para tareas grandes. Las ganancias de tiempo más reales vienen de automatizar las cosas pequeñas y repetitivas que haces todos los días.",
    pasos: [
      "Durante 3 días registra las tareas que te consumen más tiempo o que sientes que podrías hacer más rápido (copiar apuntes, buscar información, organizar pendientes, redactar mensajes similares).",
      "Elige 2 de esas tareas y diseña un flujo paso a paso donde la IA aparece en al menos 2 momentos del proceso.",
      "Implementa el flujo usando Gemini integrado con Google Docs / Drive / Gmail.",
      "Mide: ¿cuánto tardabas antes? ¿Cuánto tardas ahora? (aunque sea estimado).",
      "Documenta qué mejoró y qué no pudo hacer la IA."
    ],
    miniProducto: "Registro de 3 días de tareas + diagrama del flujo diseñado + comparación de tiempo antes/después + reflexión de cierre. Un flujo que pueden seguir usando.",
    checklist: [
      "Registré mis tareas reales durante al menos 3 días",
      "Diseñé un flujo con IA en mínimo 2 momentos",
      "Lo implementé y medí el tiempo",
      "Documenté qué mejoró y qué limitó la IA"
    ],
    planB: "Diseñar el flujo en papel identificando en qué pasos entraría la IA; implementarlo después con conexión."
  },
  {
    id: "E2",
    ruta: "creador",
    dimension: "sociedad",
    titulo: "Fábrica de desinformación (para entenderla)",
    tiempoEstimado: "65–80 min",
    herramientas: ["ChatGPT", "Canva AI", "ElevenLabs"],
    detonante: "La mejor forma de aprender a detectar una trampa es aprender a construirla. Hoy vas a hacer exactamente eso — con un propósito claro: entender para defenderte.",
    pasos: [
      "Inventa un evento falso que suene plausible (no uses personas reales ni eventos sensibles).",
      "Crea la noticia falsa: texto con ChatGPT, imagen con Canva AI, clip de audio con 'cita de experto' falsa en ElevenLabs.",
      "Revisa que sea creíble: ¿alguien podría creerla? ¿Por qué sí o por qué no?",
      "Escribe un kit de 5 señales concretas para detectar que esa noticia es falsa, basado exactamente en lo que usaste para crearla.",
      "Reflexión obligatoria: 'Hacer esto me hizo pensar en...'"
    ],
    miniProducto: "Noticia sintética completa (texto + imagen + audio) + kit de detección de 5 señales + reflexión ética. El kit de detección es una herramienta que pueden compartir.",
    checklist: [
      "La noticia usa al menos 3 formatos (texto, imagen, audio)",
      "El kit tiene 5 señales concretas basadas en el proceso de creación",
      "El evento es inventado y no usa personas reales",
      "Escribí la reflexión ética con honestidad"
    ],
    planB: "Crear la noticia solo con texto escrito a mano y describir la imagen e audio que hubiera generado; construir el kit igualmente."
  },
  {
    id: "A3",
    ruta: "innovador",
    dimension: "lenguaje",
    titulo: "Tutorial para alguien que quiero",
    tiempoEstimado: "90–120 min",
    herramientas: ["Claude", "ElevenLabs", "CapCut"],
    detonante: "Saber usar IA es valioso. Saber enseñarla es poderoso. Hoy vas a diseñar algo para alguien real — y vas a aprender más enseñando que estudiando.",
    pasos: [
      "Identifica a alguien real (familiar, vecino, docente, compañero de otro grado) que podría beneficiarse de usar IA pero no sabe cómo.",
      "Define para qué le serviría la IA a esa persona específica (3 casos de uso concretos de su vida diaria).",
      "Diseña el tutorial con Claude: pídele que escriba en lenguaje simple para esa persona, con ejemplos de su contexto específico.",
      "Graba el tutorial en video con CapCut o usa ElevenLabs para una versión de audio.",
      "Pruébalo con esa persona. Documenta qué entendió, qué no, y qué cambiaste en la versión final."
    ],
    miniProducto: "Tutorial en formato libre (video, audio o PDF) + registro de prueba con usuario real + versión iterada con cambios documentados.",
    checklist: [
      "El tutorial está diseñado para una persona real y específica",
      "Incluye al menos 3 casos de uso concretos de su vida",
      "Lo probé con esa persona y documenté su reacción",
      "Hice al menos un cambio basado en la prueba"
    ],
    planB: "Diseñar el tutorial completo en papel o documento offline; grabarlo o producirlo cuando haya conexión."
  },
  {
    id: "B3",
    ruta: "innovador",
    dimension: "decisiones",
    titulo: "Código de IA para mi cole",
    tiempoEstimado: "90–120 min",
    herramientas: ["Perplexity", "Claude"],
    detonante: "Tu colegio probablemente no tiene reglas claras sobre IA todavía. Alguien tiene que proponer las primeras. ¿Por qué no tú?",
    pasos: [
      "Investiga con Perplexity cómo 3 colegios o universidades del mundo están regulando el uso de IA (hay casos reales en EE.UU., Europa y América Latina).",
      "Identifica qué tienen en común y qué vacíos dejan esas políticas.",
      "Diseña el 'Código de IA' de tu colegio con Claude: qué se permite, qué no, en qué contextos, quién es responsable. Cada regla debe tener un argumento.",
      "El código debe ser específico y aplicable desde el lunes siguiente — sin frases vacías.",
      "Prepara una presentación de 5 min como si fuera para aprobación real ante directivos."
    ],
    miniProducto: "Documento de política (1–2 páginas) + presentación lista para defender. Algo que podrían entregar realmente a su colegio.",
    checklist: [
      "Investigué al menos 3 casos reales con fuentes",
      "Cada regla del código tiene un argumento concreto",
      "El código es aplicable (no frases genéricas)",
      "Tengo lista la presentación de 5 min"
    ],
    planB: "Investigar casos con recursos disponibles offline; redactar el código sin IA y comparar después con lo que sugeriría Claude."
  },
  {
    id: "C3",
    ruta: "innovador",
    dimension: "creacion",
    titulo: "Campaña que mueve algo",
    tiempoEstimado: "2–3 sesiones",
    herramientas: ["Claude", "ElevenLabs", "Canva AI", "CapCut"],
    detonante: "Una campaña no es un trabajo escolar. Es un mensaje dirigido a personas reales con el objetivo de que hagan o sientan algo. Hoy produces una de verdad.",
    pasos: [
      "Elige un problema o causa que te importe en tu comunidad, colegio o ciudad.",
      "Define: ¿a quién va dirigida?, ¿qué quieres que hagan o sientan?, ¿en qué plataformas la lanzarás?",
      "Escribe el brief creativo con Claude: mensaje central, tono, formatos, llamado a la acción.",
      "Produce las 3 piezas: visual con Canva AI, narración o spot de audio con ElevenLabs, video corto con CapCut.",
      "Lanza la campaña aunque sea a pequeña escala (historia de Instagram, grupo de WhatsApp, muro del colegio) y documenta el alcance o reacción."
    ],
    miniProducto: "Brief creativo + 3 piezas finales en distintos formatos + registro de lanzamiento con evidencia (capturas, métricas, reacciones). Una campaña real con audiencia real.",
    checklist: [
      "El brief define audiencia, mensaje y plataforma",
      "Produje exactamente 3 piezas en formatos distintos",
      "Lancé la campaña y tengo evidencia de ello",
      "Documenté qué funcionó y qué cambiaría"
    ],
    planB: "Diseñar el brief y el guión de todas las piezas offline; producirlas cuando haya conexión."
  },
  {
    id: "D3",
    ruta: "innovador",
    dimension: "trabajo",
    titulo: "Automatiza algo que importa",
    tiempoEstimado: "90–120 min",
    herramientas: ["Make.com", "Google Forms", "Google Sheets", "Gmail"],
    detonante: "Una automatización no es un demo que se cierra. Es un sistema que trabaja por ti mientras haces otra cosa. Hoy construyes uno real.",
    pasos: [
      "Elige tu reto repetitivo: Identifica una tarea aburrida que quieras automatizar (como enviar correos de bienvenida cuando alguien llena un formulario o registrar asistencias).",
      "Prepara la base de datos (Google Sheets & Forms): Crea un Formulario de Google rápido con preguntas (Nombre, Correo) y vincúlalo a una Hoja de Cálculo de Google Sheets. Agrega un par de filas de prueba para que haya datos reales.",
      "Crea tu escenario en Make.com: Crea una cuenta gratuita en Make.com, haz clic en 'Create a new scenario' y añade el primer módulo que será el disparador (Trigger): selecciona 'Google Sheets' y elige la opción 'Watch Rows' para vincularlo a tu hoja de cálculo.",
      "Conecta el receptor de correos (Gmail): Añade un segundo módulo de 'Gmail' a la derecha, conéctalo a tu cuenta y selecciona la acción 'Send an email'. Mapea de forma dinámica la columna del correo de Google Sheets en el destinatario de Gmail y escribe un asunto personalizado como '¡Hola {{Nombre}}, registro exitoso!'.",
      "Prueba tu flujo en vivo: Haz clic en 'Run Once' en Make, llena tu formulario con datos de prueba, y observa cómo los círculos de Make brillan en verde procesando y enviando el correo de inmediato. ¡Calcula cuántas horas ahorrarás al mes automatizando esto!"
    ],
    miniProducto: "Captura del escenario en Make.com funcionando + descripción del flujo paso a paso + prueba documentada + cálculo de tiempo ahorrado. Una automatización que sigue activa después de la clase.",
    checklist: [
      "Mi automatización resuelve un problema real",
      "Está implementada en Make.com y probada con datos reales",
      "Documenté el flujo completo",
      "Calculé el impacto en tiempo"
    ],
    planB: "Diseñar el flujo completo en papel con todos los pasos y conexiones; implementarlo cuando haya conexión."
  },
  {
    id: "E3",
    ruta: "innovador",
    dimension: "sociedad",
    titulo: "Carta desde el 2035",
    tiempoEstimado: "80–100 min",
    herramientas: ["NotebookLM", "ElevenLabs", "Canva AI"],
    detonante: "El futuro no está decidido. Lo construyen las decisiones que tomamos hoy. Hoy vas a escribir — y grabar — una carta desde el 2035 explicando qué decidiste tú.",
    pasos: [
      "Elige un área que te importe: educación, salud, trabajo, arte, medio ambiente, justicia.",
      "Sube 2–3 fuentes sobre tendencias reales de IA en esa área a NotebookLM. Genera el Audio Overview y escúchalo.",
      "Usa el chat del notebook para preguntar: '¿Cuáles son los mayores riesgos de la IA en esta área para 2035?' y '¿Cuáles son los mayores potenciales?'",
      "Construye dos escenarios (1 párrafo c/u con base en las fuentes): uno donde la IA fue bien usada y uno donde no.",
      "Escribe la carta desde tu yo del 2035 (300–400 palabras): qué decisiones tomaste hoy para que el buen escenario fuera posible.",
      "Graba la carta: narración con ElevenLabs + imagen de futuro generada con Canva AI."
    ],
    miniProducto: "Dos escenarios documentados con base en fuentes + carta narrada en audio (2–3 min) + imagen de futuro. Una pieza personal sobre su propio futuro.",
    checklist: [
      "Mis dos escenarios están basados en fuentes reales",
      "La carta es personal y específica sobre mis decisiones",
      "Grabé el audio con ElevenLabs",
      "Generé la imagen de futuro con IA"
    ],
    planB: "Construir los escenarios y escribir la carta con recursos offline; grabarla después con conexión."
  }
];
