/**
 * Literacia de prompts · Nuevo formulario del Trabajo final (versión simple).
 *
 * CÓMO USARLO (una sola vez):
 * 1. Entrá a https://script.google.com y tocá "Nuevo proyecto".
 * 2. Borrá lo que aparece, pegá TODO este archivo y guardá.
 * 3. Cambiá tu correo en la línea CONTACTO.
 * 4. Elegí la función "crearTrabajoFinalSimple" y tocá "Ejecutar". Aceptá los permisos.
 * 5. En "Registro de ejecución" aparece el enlace nuevo. Pasáselo a Claude.
 *
 * Las respuestas van a la MISMA hoja de la tesina, en una pestaña nueva.
 * El formulario viejo del trabajo final podés borrarlo o dejarlo: ya no se usa.
 */

const CONTACTO = "tu-correo@ejemplo.com"; // ← cambiá por tu correo
const ID_HOJA = "15Lbg7To63qSrnNK9Q7vI2QkR-igTB65_kjjzMWghFgI"; // hoja "Literacia de prompts · Respuestas (tesina)"

function crearTrabajoFinalSimple() {
  const f = FormApp.create("Literacia de prompts · Trabajo final");
  f.setDescription("Pegá el enlace a tu documento y contanos cómo te fue. Lleva unos 5 minutos.");
  f.setCollectEmail(false);
  f.setProgressBar(true);
  f.setConfirmationMessage("¡Gracias por llegar hasta acá! Tu trabajo quedó registrado. Terminaste el curso.");

  f.addSectionHeaderItem().setTitle("Antes de empezar").setHelpText(
    "Este curso forma parte de una investigación para una tesina de la Licenciatura en Tecnología Educativa " +
    "(UTN FRBA), a cargo de Carolina Armella.\n\n" +
    "• Participar es voluntario y podés hacer el curso sin participar.\n" +
    "• No pedimos tu nombre: usás un código personal.\n" +
    "• Las respuestas se analizan de forma anónima.\n" +
    "• Podés pedir que se borren tus respuestas escribiendo a " + CONTACTO + ".");
  f.addMultipleChoiceItem()
    .setTitle("¿Aceptás que tus respuestas se usen, de forma anónima, en la investigación?")
    .setChoiceValues(["Sí, acepto participar", "No, solo quiero hacer el curso"]).setRequired(true);
  f.addTextItem().setTitle("Tu código personal")
    .setHelpText("Tus iniciales + el día de tu nacimiento. Ejemplo: CA07. El mismo que usaste en los módulos.")
    .setRequired(true);

  f.addPageBreakItem().setTitle("Tu trabajo");
  f.addMultipleChoiceItem().setTitle("¿Qué herramienta usaste?")
    .setChoiceValues(["NotebookLM", "ChatGPT", "Claude", "Perplexity", "Gemini"]).showOtherOption(true).setRequired(true);
  f.addTextItem().setTitle("Materia, curso y tema").setRequired(true);
  f.addTextItem().setTitle("Enlace a tu documento")
    .setHelpText("Con la actividad, tus prompts, al menos 3 capturas del refinamiento con tus decisiones, una conclusión breve y, si usaste, las fuentes. " +
      "Compartilo con el acceso «cualquier persona con el enlace puede ver».")
    .setRequired(true);
  f.addParagraphTextItem().setTitle("Pegá acá también tu conclusión").setRequired(true);

  f.addPageBreakItem().setTitle("Cierre").setHelpText("¡Ya casi! Unas preguntas sobre tu recorrido.");
  f.addMultipleChoiceItem().setTitle("Ahora, cuando pensás en IA y docencia, ¿qué palabra aparece primero?")
    .setChoiceValues(["Curiosidad", "Temor", "Oportunidad", "Cansancio", "Duda", "Entusiasmo"]).showOtherOption(true).setRequired(true);
  f.addScaleItem().setTitle("ANTES del curso, ¿qué tan capaz te sentías de escribir un buen prompt para tu tarea docente?")
    .setBounds(1, 5).setLabels("Nada capaz", "Muy capaz").setRequired(true);
  f.addScaleItem().setTitle("AHORA, ¿qué tan capaz te sentís?")
    .setBounds(1, 5).setLabels("Nada capaz", "Muy capaz").setRequired(true);
  f.addParagraphTextItem().setTitle("¿Qué te llevás del curso?").setRequired(true);
  f.addParagraphTextItem().setTitle("Comentario libre").setHelpText("Sugerencias, dudas, agradecimientos.");
  f.addTextItem()
    .setTitle("¿Te gustaría participar de una entrevista breve para la investigación? Dejanos tu correo (opcional)")
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().build());

  f.setDestination(FormApp.DestinationType.SPREADSHEET, ID_HOJA);
  Logger.log("Trabajo final (nuevo): " + f.getPublishedUrl());
  Logger.log("Para editarlo: " + f.getEditUrl());
}
