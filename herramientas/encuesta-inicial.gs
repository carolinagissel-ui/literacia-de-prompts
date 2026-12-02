/**
 * Literacia de prompts · Encuesta inicial: la IA en la educación.
 *
 * CÓMO USARLO (una sola vez):
 * 1. Entrá a https://script.google.com y tocá "Nuevo proyecto".
 * 2. Borrá lo que aparece, pegá TODO este archivo y guardá.
 * 3. Cambiá tu correo en la línea CONTACTO.
 * 4. Elegí la función "crearEncuestaInicial" y tocá "Ejecutar". Aceptá los permisos.
 * 5. En "Registro de ejecución" aparece el enlace. Pasáselo a Claude.
 *
 * Las respuestas van a la MISMA hoja de la tesina, en una pestaña nueva.
 */

const CONTACTO = "tu-correo@ejemplo.com"; // ← cambiá por tu correo
const ID_HOJA = "15Lbg7To63qSrnNK9Q7vI2QkR-igTB65_kjjzMWghFgI";

const ACUERDO = ["Totalmente en desacuerdo", "En desacuerdo", "Ni de acuerdo ni en desacuerdo", "De acuerdo", "Totalmente de acuerdo"];

function crearEncuestaInicial() {
  const f = FormApp.create("Literacia de prompts · Encuesta inicial: la IA en la educación");
  f.setDescription("Antes de empezar el curso, queremos conocer qué pensás sobre la inteligencia artificial en la educación. " +
    "Son 10 preguntas y lleva unos 5 minutos. No hay respuestas correctas.");
  f.setCollectEmail(false);
  f.setProgressBar(true);
  f.setConfirmationMessage("¡Gracias! Ya podés empezar el Módulo 1.");

  f.addSectionHeaderItem().setTitle("Antes de empezar").setHelpText(
    "Esta encuesta forma parte de una investigación para una tesina de la Licenciatura en Tecnología Educativa " +
    "(UTN FRBA), a cargo de Carolina Armella.\n\n" +
    "• Participar es voluntario.\n" +
    "• No pedimos tu nombre: usás un código personal.\n" +
    "• Las respuestas se analizan de forma anónima.\n" +
    "• Podés pedir que se borren tus respuestas escribiendo a " + CONTACTO + ".");
  f.addMultipleChoiceItem()
    .setTitle("¿Aceptás que tus respuestas se usen, de forma anónima, en la investigación?")
    .setChoiceValues(["Sí, acepto participar", "No, solo quiero hacer el curso"]).setRequired(true);
  f.addTextItem().setTitle("Tu código personal")
    .setHelpText("Tus iniciales + el día de tu nacimiento. Ejemplo: Carolina Armella, nacida un día 7 → CA07. Usá el mismo en todo el curso.")
    .setRequired(true);

  // ---------- 1 a 3: mirada general y uso ----------
  f.addPageBreakItem().setTitle("La IA y tu mirada");

  f.addScaleItem()
    .setTitle("1. En general, ¿cómo valorás la llegada de la IA generativa a la educación?")
    .setBounds(1, 5).setLabels("Muy negativa", "Muy positiva").setRequired(true);

  f.addGridItem()
    .setTitle("2. ¿Qué tan de acuerdo estás con cada afirmación?")
    .setRows([
      "La IA puede mejorar la enseñanza en mi materia.",
      "La IA pone en riesgo el desarrollo del pensamiento crítico de los estudiantes.",
      "Mis estudiantes ya usan IA para resolver tareas escolares.",
      "La IA va a transformar el rol docente en los próximos años.",
      "La escuela tiene que enseñar a usar la IA de manera crítica."
    ])
    .setColumns(ACUERDO).setRequired(true);

  f.addCheckboxItem()
    .setTitle("3. ¿Para qué usás la IA en tu trabajo docente?")
    .setHelpText("Marcá todas las que correspondan.")
    .setChoiceValues(["Planificar clases o secuencias", "Crear materiales o actividades", "Diseñar evaluaciones o rúbricas",
      "Corregir o dar devoluciones", "Buscar información", "Tareas administrativas", "Comunicación con familias", "Todavía no la uso"])
    .showOtherOption(true).setRequired(true);

  // ---------- 4 a 7: institución, Estado y formación ----------
  f.addPageBreakItem().setTitle("Tu institución y las políticas educativas");

  f.addMultipleChoiceItem()
    .setTitle("4. ¿Tu institución tiene acuerdos o normas sobre el uso de la IA?")
    .setChoiceValues(["Sí, escritos", "Sí, pero informales o de palabra", "No", "No sé"]).setRequired(true);

  f.addMultipleChoiceItem()
    .setTitle("5. ¿Conocés políticas, normativas o lineamientos del Estado (nacional o provincial) sobre IA en educación?")
    .setChoiceValues(["Sí, y los conozco bien", "Sí, pero solo de oídas", "No conozco ninguno", "No sé si existen"]).setRequired(true);

  f.addGridItem()
    .setTitle("6. ¿Cuánto acompañamiento del Estado sentís que recibís en cada aspecto?")
    .setRows(["Formación docente en IA", "Recursos y materiales didácticos", "Conectividad y equipamiento", "Lineamientos claros sobre su uso"])
    .setColumns(["Nada", "Poco", "Suficiente", "Mucho", "No sé"]).setRequired(true);

  f.addCheckboxItem()
    .setTitle("7. En los últimos dos años, ¿hiciste alguna formación sobre IA?")
    .setHelpText("Marcá todas las que correspondan.")
    .setChoiceValues(["No", "Sí, ofrecida por el Estado (nacional o provincial)", "Sí, ofrecida por mi institución",
      "Sí, por mi cuenta y paga", "Sí, por mi cuenta y gratuita (cursos, videos, tutoriales)"])
    .showOtherOption(true).setRequired(true);

  // ---------- 8 a 10: necesidades, preocupaciones y voz ----------
  f.addPageBreakItem().setTitle("Lo que necesitás y lo que te preocupa");

  f.addCheckboxItem()
    .setTitle("8. ¿Qué necesitarías para integrar la IA con criterio en tu práctica? (elegí hasta 3)")
    .setChoiceValues(["Formación práctica", "Tiempo institucional para explorar", "Ejemplos de mi área o nivel",
      "Lineamientos claros", "Equipamiento y conectividad", "Trabajo con colegas", "Reconocimiento en puntaje o carrera"])
    .setValidation(FormApp.createCheckboxValidation().requireSelectAtMost(3).build())
    .showOtherOption(true).setRequired(true);

  f.addCheckboxItem()
    .setTitle("9. ¿Qué te preocupa más del uso de la IA en la educación? (elegí hasta 3)")
    .setChoiceValues(["La privacidad de los datos", "La copia y el plagio", "Los sesgos", "La información falsa o inventada",
      "La dependencia y el menor esfuerzo de los estudiantes", "La desigualdad en el acceso", "El reemplazo de la tarea docente"])
    .setValidation(FormApp.createCheckboxValidation().requireSelectAtMost(3).build())
    .showOtherOption(true).setRequired(true);

  f.addParagraphTextItem()
    .setTitle("10. Si pudieras decirles algo a quienes diseñan las políticas educativas sobre IA, ¿qué les dirías?")
    .setRequired(true);

  f.setDestination(FormApp.DestinationType.SPREADSHEET, ID_HOJA);
  Logger.log("Encuesta inicial: " + f.getPublishedUrl());
  Logger.log("Para editarla: " + f.getEditUrl());
}
