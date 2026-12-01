/**
 * Literacia de prompts · Crea los 4 formularios del curso y una hoja de respuestas.
 *
 * CÓMO USARLO (una sola vez):
 * 1. Entrá a https://script.google.com con tu cuenta de Google y tocá "Nuevo proyecto".
 * 2. Borrá lo que aparece, pegá TODO este archivo y guardá (ícono del disquete).
 * 3. Completá tu correo de contacto en la línea CONTACTO de abajo.
 * 4. Arriba, elegí la función "crearTodo" y tocá "Ejecutar". Aceptá los permisos que pida.
 * 5. Al terminar, abrí "Registro de ejecución": ahí aparecen los 4 enlaces.
 *    También quedan en la pestaña "Enlaces" de la hoja de cálculo que se crea en tu Drive.
 */

const CONTACTO = "tu-correo@ejemplo.com"; // ← cambiá por tu correo

const TEXTO_CONSENTIMIENTO =
  "Este curso forma parte de una investigación para una tesina de la Licenciatura en Tecnología Educativa " +
  "(UTN FRBA), a cargo de Carolina Armella. Queremos conocer cómo los docentes escriben y mejoran sus prompts, " +
  "y qué piensan de la IA en su tarea.\n\n" +
  "• Participar es voluntario y podés hacer el curso sin participar.\n" +
  "• No pedimos tu nombre: usás un código personal.\n" +
  "• Las respuestas se analizan de forma anónima y se citan sin datos que te identifiquen.\n" +
  "• Podés pedir que se borren tus respuestas escribiendo a " + CONTACTO + ".\n\n" +
  "Importante: no pegues nombres ni datos personales de estudiantes, colegas o instituciones.";

const AYUDA_CODIGO =
  "Tus iniciales + el día de tu nacimiento. Ejemplo: Carolina Armella, nacida un día 7 → CA07. " +
  "Usá siempre el mismo código en los tres módulos.";

const PALABRAS = ["Curiosidad", "Temor", "Oportunidad", "Cansancio", "Duda", "Entusiasmo"];

function crearTodo() {
  const hoja = SpreadsheetApp.create("Literacia de prompts · Respuestas (tesina)");
  const f1 = crearModulo1();
  const f2 = crearModulo2();
  const f3 = crearModulo3();
  const f4 = crearTrabajoFinal();
  const enlaces = [];
  [["Módulo 1", f1], ["Módulo 2", f2], ["Módulo 3", f3], ["Trabajo final", f4]].forEach(([nombre, form]) => {
    form.setDestination(FormApp.DestinationType.SPREADSHEET, hoja.getId());
    enlaces.push([nombre, form.getPublishedUrl(), form.getEditUrl()]);
  });
  const pest = hoja.insertSheet("Enlaces");
  pest.appendRow(["Formulario", "Enlace para el sitio", "Enlace para editar"]);
  enlaces.forEach((e) => pest.appendRow(e));
  enlaces.forEach((e) => Logger.log(e[0] + ": " + e[1]));
  Logger.log("Hoja de respuestas: " + hoja.getUrl());
}

/* ---------- Piezas comunes ---------- */
function base(titulo, descripcion, esQuiz) {
  const form = FormApp.create(titulo);
  form.setDescription(descripcion);
  form.setCollectEmail(false);
  form.setProgressBar(true);
  if (esQuiz) form.setIsQuiz(true);
  form.setConfirmationMessage("¡Gracias! Tus respuestas quedaron registradas. Podés seguir con el módulo siguiente.");
  form.addSectionHeaderItem().setTitle("Antes de empezar").setHelpText(TEXTO_CONSENTIMIENTO);
  form.addMultipleChoiceItem()
    .setTitle("¿Aceptás que tus respuestas se usen, de forma anónima, en la investigación?")
    .setChoiceValues(["Sí, acepto participar", "No, solo quiero hacer el curso"])
    .setRequired(true);
  form.addTextItem().setTitle("Tu código personal").setHelpText(AYUDA_CODIGO).setRequired(true);
  return form;
}
function seccion(form, titulo, ayuda) {
  const s = form.addPageBreakItem().setTitle(titulo);
  if (ayuda) s.setHelpText(ayuda);
}
function abierta(form, titulo, ayuda, requerida) {
  const it = form.addParagraphTextItem().setTitle(titulo);
  if (ayuda) it.setHelpText(ayuda);
  it.setRequired(!!requerida);
  return it;
}
function corta(form, titulo, ayuda, requerida) {
  const it = form.addTextItem().setTitle(titulo);
  if (ayuda) it.setHelpText(ayuda);
  it.setRequired(!!requerida);
  return it;
}
function opcion(form, titulo, opciones, otra, requerida) {
  const it = form.addMultipleChoiceItem().setTitle(titulo).setChoiceValues(opciones);
  if (otra) it.showOtherOption(true);
  it.setRequired(!!requerida);
  return it;
}
function varias(form, titulo, opciones, otra, requerida) {
  const it = form.addCheckboxItem().setTitle(titulo).setChoiceValues(opciones);
  if (otra) it.showOtherOption(true);
  it.setRequired(!!requerida);
  return it;
}
function escala(form, titulo, izq, der) {
  return form.addScaleItem().setTitle(titulo).setBounds(1, 5).setLabels(izq, der).setRequired(true);
}

/* ---------- Módulo 1 ---------- */
function crearModulo1() {
  const f = base("Literacia de prompts · Módulo 1",
    "Perfil y cuestionario abierto: ¿qué es la literacia de prompts? Lleva unos 20 minutos.", false);

  seccion(f, "Tu perfil", "Nos ayuda a conocer quiénes hacen el curso.");
  corta(f, "Provincia", "", true);
  corta(f, "Localidad", "", true);
  opcion(f, "Tu rol", ["Docente de aula", "Directivo/a", "Docente de nivel superior o universitario", "Estudiante de profesorado"], true, true);
  varias(f, "¿En qué nivel o niveles enseñás?", ["Inicial", "Primario", "Secundario", "Superior", "Universitario"], true, true);
  corta(f, "Área o materia", "", true);
  opcion(f, "Años de docencia", ["Menos de 2", "De 2 a 5", "De 6 a 10", "De 11 a 20", "Más de 20"], false, true);
  opcion(f, "¿Con qué frecuencia usás IA generativa?", ["Nunca", "Alguna vez", "Una vez por semana", "Varias veces por semana", "Todos los días"], false, true);
  varias(f, "¿Qué IA usás?", ["ChatGPT", "Gemini", "Claude", "Copilot", "Perplexity", "NotebookLM", "Ninguna"], true, true);
  opcion(f, "Cuando pensás en IA y docencia, ¿qué palabra aparece primero?", PALABRAS, true, true);
  escala(f, "Hoy, ¿qué tan capaz te sentís de escribir un buen prompt para tu tarea docente?", "Nada capaz", "Muy capaz");

  seccion(f, "Tu experiencia con la IA en el aula",
    "Si todavía no usaste IA con tus estudiantes, podés dejar esta parte en blanco. Recordá: sin nombres ni datos de estudiantes.");
  abierta(f, "¿En qué actividad incluiste la IA? Contalo brevemente.", "Materia, curso, qué hicieron los estudiantes o qué preparaste vos.", false);
  abierta(f, "¿Cuál fue el prompt que usaste?", "Pegá el prompt tal como lo escribiste, aunque sea corto.", false);
  abierta(f, "¿Cómo resultó? ¿Qué cambiarías hoy?", "", false);

  seccion(f, "Cuestionario abierto", "Respondé con tus palabras. No buscamos definiciones de manual, sino tu mirada.");
  abierta(f, "1. ¿Qué es la literacia de prompts?", "", true);
  abierta(f, "2. ¿Para qué te sirve en tu práctica? Contá un ejemplo concreto de tu aula.", "", true);
  abierta(f, "3. ¿En qué se diferencia de la ingeniería de prompts?", "", true);
  abierta(f, "4. ¿Qué posibilidades y qué límites ves en el uso de la IA en tu tarea docente?", "", true);
  abierta(f, "5. ¿Qué te preocupa o qué temor te genera la IA en tu tarea docente?", "", true);
  abierta(f, "6. ¿Alguna vez la IA te dio una respuesta equivocada, inventada o que te incomodó? Contalo.",
    "Si no te pasó, dejalo en blanco.", false);
  return f;
}

/* ---------- Módulo 2 ---------- */
const PROMPT_POBRE = "«Te pido que realices una actividad sobre los seres bióticos y abióticos para estudiantes de 7.º.»";

const PROMPT_COMPLETO =
  "«Soy docente de Ciencias Naturales de 7.º grado. Tengo 22 estudiantes y algunos tienen dificultades de lectura. " +
  "Actuá como especialista en didáctica de las ciencias naturales. Quiero que distingan seres bióticos y abióticos " +
  "observando su entorno cercano y que expliquen cómo se relacionan. Diseñá una actividad de 60 minutos: salida al " +
  "patio en grupos de 4, registro en una tabla de dos columnas y puesta en común. Presentala como una misión de " +
  "\"detectives del ecosistema\", con una ficha ilustrada. Usá un lenguaje sencillo e incluí una pregunta de cierre " +
  "para saber si comprendieron la relación. Después te voy a pedir que la adaptes para quienes tienen dificultades de lectura.»";

const FRAGMENTOS = [
  "«7.º grado, 22 estudiantes, algunos con dificultades de lectura»",
  "«Que distingan seres bióticos y abióticos… y expliquen cómo se relacionan»",
  "«60 minutos, salida al patio, grupos de 4, tabla de dos columnas»",
  "«Misión de \"detectives del ecosistema\", ficha ilustrada»",
  "«Pregunta de cierre para saber si comprendieron»",
  "«Después te voy a pedir que la adaptes»"
];

const DEVOLUCION_HERRAMIENTAS =
  "¡Gracias! Tus respuestas quedaron registradas.\n\n" +
  "Sobre la última pregunta: no hay una IA «mejor». Perplexity sirve para buscar con fuentes citadas, ChatGPT para " +
  "idear y dialogar, Claude para trabajar documentos largos y redactar, y NotebookLM para trabajar sobre tus propias " +
  "fuentes. Las herramientas cambian; el criterio docente permanece.\n\nYa podés seguir con el Módulo 3.";

function crearModulo2() {
  const f = base("Literacia de prompts · Módulo 2",
    "Cuatro desafíos: diagnosticar un prompt, desarmarlo, construir el tuyo y elegir herramienta. Lleva unos 40 minutos.", false);
  f.setConfirmationMessage(DEVOLUCION_HERRAMIENTAS);

  seccion(f, "Desafío A · Diagnosticar", "Leé este prompt:\n\n" + PROMPT_POBRE);
  abierta(f, "¿Qué información le da este prompt a la IA y qué le falta saber para que la actividad sirva en tu aula?", "", true);
  abierta(f, "¿Encontrás alguna decisión pedagógica en este prompt? ¿Cuál? Si no hay ninguna, ¿quién termina tomando esas decisiones?", "", true);
  abierta(f, "¿Qué creés que va a devolver la IA con este pedido? ¿Por qué?", "", true);

  seccion(f, "Desafío B · Desarmar", "El mismo pedido, reescrito con CRETA+R:\n\n" + PROMPT_COMPLETO);
  f.addGridItem()
    .setTitle("Clasificá cada fragmento del prompt")
    .setHelpText("Elegí una opción por fila.")
    .setRows(FRAGMENTOS)
    .setColumns(["Contexto", "Decisión pedagógica", "Decisión creativa"])
    .setRequired(true);
  abierta(f, "¿Qué decisión de este prompt no tomarías vos? ¿Qué agregarías para tu grupo real?", "", true);

  seccion(f, "Desafío C · Construir",
    "Escribí un prompt con CRETA+R para una actividad que integre Inglés con tu materia. " +
    "Si enseñás Inglés, integralo con otra materia del mismo curso. Probalo y mejoralo.\n\n" +
    "Recordá: sin nombres ni datos de estudiantes.");
  opcion(f, "¿Qué herramienta usaste?", ["NotebookLM", "ChatGPT", "Claude", "Perplexity"], true, true);
  corta(f, "¿Qué actividad quisiste diseñar?", "Materias, curso y tema. Ejemplo: Inglés y Geografía, 1.er año, el clima.", true);
  abierta(f, "Tu prompt inicial", "Copialo tal como lo escribiste la primera vez.", true);
  abierta(f, "¿Qué respondió la IA?", "Pegá la respuesta o resumila.", true);
  abierta(f, "Tu prompt mejorado", "La versión final, con CRETA+R.", true);
  abierta(f, "¿Qué respondió la IA esta vez?", "Pegá la respuesta, resumila o compartí un enlace.", true);
  abierta(f, "Versiones intermedias (opcional)", "Si hiciste más intentos, pegá cada versión y contá qué cambiaste y por qué.", false);
  abierta(f, "En tu prompt mejorado, señalá una decisión de contexto, una pedagógica y una creativa",
    "Copiá el fragmento y decí de qué tipo es.", true);
  abierta(f, "¿Hubo un momento en que no estuviste de acuerdo con la IA? ¿Qué hiciste?", "", true);
  abierta(f, "¿Verificaste algo? ¿La IA se equivocó, inventó datos o mostró algún sesgo?", "", true);
  abierta(f, "¿Qué decidiste no delegar en la IA y por qué?", "", true);

  seccion(f, "Desafío D · Elegir");
  abierta(f, "¿Qué es mejor para tu tarea docente: ChatGPT, Claude o Perplexity? Justificá tu respuesta.", "", true);
  abierta(f, "¿Para qué usarías cada una en tu materia? Contalo desde tu experiencia.", "", true);
  abierta(f, "Opcional: probá tu prompt del Desafío C en dos herramientas. ¿Qué diferencias encontraste? ¿Con cuál te quedás y por qué?", "", false);
  return f;
}

/* ---------- Módulo 3 ---------- */
const PREGUNTAS = [
  ["¿Qué es la literacia de prompts?",
    ["La capacidad de formular, interpretar y refinar instrucciones a la IA generativa de manera crítica, contextualizada y pedagógicamente fundamentada",
     "Una técnica para que la IA responda más rápido",
     "Saber usar todas las herramientas de IA disponibles",
     "Programar chatbots para el aula"], 0,
    "Es una práctica situada, iterativa y reflexiva, no una fórmula fija (Moura y Carvalho, 2023)."],
  ["¿Cuál es el foco de la ingeniería de prompts?",
    ["El desempeño y la precisión del sistema", "El criterio pedagógico del docente", "La ciudadanía digital", "La evaluación formativa"], 0,
    "La ingeniería de prompts viene de las ciencias de la computación; la literacia pone el foco en el usuario y su criterio."],
  ["En el modelo CRETA+R, ¿qué significa la «A»?",
    ["Ajustar: qué falta o qué sobra", "Analizar el resultado", "Audiencia del mensaje", "Automatizar la tarea"], 0,
    "C Contexto · R Rol · E Ejemplos · T Tarea · A Ajustar · +R Refinar."],
  ["¿Qué distingue a un prompt matriz?",
    ["Es una versión estructurada que se puede reutilizar cambiando el tema, el curso o la duración",
     "Es el primer pedido que se le hace a la IA", "Es el prompt más largo posible", "Es un prompt escrito en inglés"], 0,
    "El prompt matriz conserva la estructura y permite adaptarlo a otras situaciones."],
  ["Una respuesta de la IA suena convincente. ¿Qué conviene revisar con especial cuidado?",
    ["Citas, autores, fechas, estadísticas y bibliografía", "Solo la ortografía", "Nada, si la redacción es fluida", "Únicamente la extensión"], 0,
    "La fluidez de la respuesta no es garantía de verdad: hay que contrastar antes de usar."],
  ["¿Qué NO debería incluirse en un prompt?",
    ["Nombres y datos personales de estudiantes", "El nivel y la materia", "El objetivo de la actividad", "La duración de la clase"], 0,
    "Los datos personales no se suben a una IA: se describe el grupo sin identificar a nadie."],
  ["Un borrador de rúbrica dice «demuestra buen dominio del tema». ¿Cuál es el problema?",
    ["Es un descriptor vago: no indica qué evidencia observable debe mostrar el estudiante", "Es demasiado largo", "Usa un nivel de logro de más", "No tiene problemas"], 0,
    "El trabajo docente es convertir expresiones ambiguas en indicadores observables y medibles."],
  ["¿Qué podemos delegar en la IA?",
    ["La producción de borradores y alternativas, pero no el criterio", "Todas las decisiones de evaluación", "La validación final de los materiales", "La elección de los objetivos de aprendizaje"], 0,
    "Podemos delegar producción. No deberíamos delegar criterio: generar no es validar."]
];

function crearModulo3() {
  const f = base("Literacia de prompts · Módulo 3",
    "Tu rúbrica con IA, qué pensás de la evaluación hoy y un cuestionario conceptual. Lleva unos 30 minutos.", true);

  seccion(f, "Tu rúbrica", "Recordá: sin nombres ni datos de estudiantes.");
  abierta(f, "La Plantilla Maestra, completada", "Pegá el prompt que usaste.", true);
  abierta(f, "La rúbrica que generó la IA", "Pegala o compartí un enlace.", true);
  corta(f, "Un descriptor vago del borrador", "Copialo tal como lo escribió la IA.", true);
  abierta(f, "Ese descriptor, reescrito por vos", "Convertilo en un indicador observable y medible.", true);
  abierta(f, "¿Qué usarías tal cual, qué cambiaste y por qué?", "", true);

  seccion(f, "Evaluar hoy");
  abierta(f, "¿Qué te preocupa de la IA en la evaluación de tus estudiantes?", "", true);
  abierta(f, "¿Cambió tu forma de pensar la evaluación después de este módulo? ¿En qué?", "", true);

  seccion(f, "Cuestionario final", "Ocho preguntas sobre los tres módulos. Al enviar, vas a ver las respuestas correctas.");
  PREGUNTAS.forEach(([titulo, opciones, correcta, explicacion]) => {
    const it = f.addMultipleChoiceItem().setTitle(titulo).setRequired(true).setPoints(1);
    const orden = opciones.map((o, i) => ({ o, i })).sort(() => Math.random() - 0.5);
    it.setChoices(orden.map(({ o, i }) => it.createChoice(o, i === correcta)));
    it.setFeedbackForCorrect(FormApp.createFeedback().setText("¡Bien! " + explicacion).build());
    it.setFeedbackForIncorrect(FormApp.createFeedback().setText(explicacion).build());
  });

  return f;
}

/* ---------- Trabajo final ---------- */
function crearTrabajoFinal() {
  const f = base("Literacia de prompts · Trabajo final",
    "Tu actividad paso a paso: proponé una actividad para tu materia y mostrá cómo llegaste al resultado con la IA. Cierra el curso.", false);
  f.setConfirmationMessage("¡Gracias por llegar hasta acá! Tu trabajo quedó registrado. Terminaste el curso.");

  seccion(f, "Tu actividad", "Recordá: sin nombres ni datos de estudiantes en los prompts ni en las capturas.");
  opcion(f, "¿Qué herramienta usaste?", ["NotebookLM", "ChatGPT", "Claude", "Perplexity", "Gemini"], true, true);
  corta(f, "Materia, curso y tema", "", true);
  abierta(f, "Describí brevemente la actividad que propusiste", "¿Qué tienen que hacer los estudiantes y qué querés que aprendan?", true);

  for (let n = 1; n <= 5; n++) {
    const req = n <= 3;
    seccion(f, "Interacción " + n + (req ? "" : " (opcional)"),
      n === 1 ? "Mostrá al menos tres interacciones, o todas las que necesitaste para llegar al resultado." : "");
    abierta(f, "Interacción " + n + " · Lo que le escribiste a la IA", "Pegá tu prompt tal cual.", req);
    abierta(f, "Interacción " + n + " · Qué te respondió", "Resumí la respuesta en pocas líneas.", req);
    abierta(f, "Interacción " + n + " · Qué decidiste a partir de esa respuesta y por qué",
      "¿Qué aceptaste, qué corregiste, qué le pediste cambiar?", req);
  }

  seccion(f, "Capturas y resultado");
  corta(f, "Enlace a tus capturas",
    "Subí las capturas a una carpeta de Google Drive, un documento o un Padlet, y pegá el enlace con acceso para ver.", true);
  abierta(f, "El resultado final", "Pegá la actividad final tal como la usarías, o un enlace.", true);
  abierta(f, "Mirando todo el recorrido: ¿qué decisiones fueron tuyas y cuáles dejaste en manos de la IA?", "", true);
  abierta(f, "¿En qué se diferencia este prompt de los que escribías antes del curso?", "", true);

  seccion(f, "Cierre", "¡Ya casi! Unas preguntas para conocer tu recorrido.");
  opcion(f, "Ahora, cuando pensás en IA y docencia, ¿qué palabra aparece primero?", PALABRAS, true, true);
  escala(f, "ANTES del curso, ¿qué tan capaz te sentías de escribir un buen prompt para tu tarea docente?", "Nada capaz", "Muy capaz");
  escala(f, "AHORA, ¿qué tan capaz te sentís?", "Nada capaz", "Muy capaz");
  abierta(f, "¿Qué te llevás del curso?", "", true);
  abierta(f, "Comentario libre", "Lo que quieras contarnos: sugerencias, dudas, agradecimientos.", false);
  const mail = f.addTextItem()
    .setTitle("¿Te gustaría participar de una entrevista breve para la investigación? Dejanos tu correo (opcional)")
    .setHelpText("Solo se usa para contactarte por la entrevista. Se guarda aparte de tus respuestas al analizarlas.");
  mail.setValidation(FormApp.createTextValidation().requireTextIsEmail().build());
  return f;
}
