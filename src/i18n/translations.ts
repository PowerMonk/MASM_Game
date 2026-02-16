export type Language = "es" | "en";

export const translations: Record<Language, Record<string, string>> = {
  es: {
    "nav.title": "8086 Interactive Trainer - Domina la Arquitectura del 8086",

    "home.heading": "Bienvenido, estudiante",
    "home.subtitle":
      "Aprende como funcionan los registros de proposito general del Intel 8086 a traves de lecciones interactivas y practica guiada. Elige donde comenzar.",
    "home.classroom": "Aula",
    "home.classroom.desc":
      "Explora los registros y las instrucciones fundamentales del 8086 con explicaciones claras y ejemplos simples.",
    "home.practice": "Laboratorio de Practica",
    "home.practice.desc":
      "Aplica lo aprendido resolviendo ejercicios interactivos paso a paso.",

    "classroom.title": "Aula",
    "classroom.filter.all": "Todos",
    "classroom.filter.registers": "Registros",
    "classroom.filter.instructions": "Instrucciones",
    "classroom.practice.btn": "Practicar este tema",
    "classroom.select.title": "Selecciona un tema",
    "classroom.select.desc":
      "Elige un tema de la barra lateral para ver su contenido.",
    "classroom.internal": "Que sucede internamente",
    "classroom.example": "Ejemplo",

    "practice.title": "Laboratorio de Practica",
    "practice.choose": "Elige una instruccion para practicar",
    "practice.choose.desc":
      "Selecciona una de las instrucciones del 8086 para comenzar los ejercicios.",
    "practice.exercise": "Ejercicio",
    "practice.of": "de",
    "practice.check": "Verificar",
    "practice.next": "Siguiente",
    "practice.finish": "Finalizar",
    "practice.correct": "Correcto.",
    "practice.incorrect": "Incorrecto. Intenta de nuevo.",
    "practice.log.title": "Registro de Ejecucion",
    "practice.log.empty": "Aun no se han ejecutado instrucciones.",
    "practice.token.goal": "Objetivo",
    "practice.token.instruction":
      "Organiza los tokens para formar la instruccion correcta:",
    "practice.token.your": "Tu instruccion:",
    "practice.token.clear": "Limpiar",
    "practice.token.empty": "Haz clic en los tokens de arriba",
    "practice.predict.placeholder": "Escribe tu respuesta (ej: 0007h)",
    "practice.back": "Volver a elegir instruccion",
    "practice.completed": "Has completado todos los ejercicios de",
    "practice.tryAnother": "Intentar otra instruccion",
    "practice.goHome": "Volver al inicio",

    "topic.ax": "AX - Acumulador",
    "topic.bx": "BX - Registro Base",
    "topic.cx": "CX - Registro Contador",
    "topic.dx": "DX - Registro de Datos",
    "topic.mov": "MOV - Mover Datos",
    "topic.add": "ADD - Suma",
    "topic.sub": "SUB - Resta",
    "topic.inc": "INC - Incremento",
    "topic.dec": "DEC - Decremento",
  },
  en: {
    "nav.title": "8086 Interactive Trainer - Master the 8086 Architecture",

    "home.heading": "Welcome, student",
    "home.subtitle":
      "Learn how the Intel 8086 general-purpose registers work through interactive lessons and hands-on practice. Choose where to begin.",
    "home.classroom": "Classroom",
    "home.classroom.desc":
      "Explore the fundamental registers and instructions of the 8086 with clear explanations and simple examples.",
    "home.practice": "Practice Lab",
    "home.practice.desc":
      "Apply what you have learned by solving interactive exercises step by step.",

    "classroom.title": "Classroom",
    "classroom.filter.all": "All",
    "classroom.filter.registers": "Registers",
    "classroom.filter.instructions": "Instructions",
    "classroom.practice.btn": "Practice this topic",
    "classroom.select.title": "Select a topic",
    "classroom.select.desc":
      "Choose a topic from the sidebar to view its content.",
    "classroom.internal": "What happens internally",
    "classroom.example": "Example",

    "practice.title": "Practice Lab",
    "practice.choose": "Choose an instruction to practice",
    "practice.choose.desc":
      "Select one of the 8086 instructions to start the exercises.",
    "practice.exercise": "Exercise",
    "practice.of": "of",
    "practice.check": "Check",
    "practice.next": "Next",
    "practice.finish": "Finish",
    "practice.correct": "Correct.",
    "practice.incorrect": "Incorrect. Try again.",
    "practice.log.title": "Execution Log",
    "practice.log.empty": "No instructions have been executed yet.",
    "practice.token.goal": "Goal",
    "practice.token.instruction":
      "Arrange the tokens to form the correct instruction:",
    "practice.token.your": "Your instruction:",
    "practice.token.clear": "Clear",
    "practice.token.empty": "Click on the tokens above",
    "practice.predict.placeholder": "Type your answer (e.g. 0007h)",
    "practice.back": "Back to instruction selection",
    "practice.completed": "You have completed all exercises for",
    "practice.tryAnother": "Try another instruction",
    "practice.goHome": "Go to home",

    "topic.ax": "AX - Accumulator",
    "topic.bx": "BX - Base Register",
    "topic.cx": "CX - Counter Register",
    "topic.dx": "DX - Data Register",
    "topic.mov": "MOV - Move Data",
    "topic.add": "ADD - Addition",
    "topic.sub": "SUB - Subtraction",
    "topic.inc": "INC - Increment",
    "topic.dec": "DEC - Decrement",
  },
};

export function t(key: string, lang: Language): string {
  return translations[lang]?.[key] ?? key;
}

export function getCurrentLang(): Language {
  if (typeof window !== "undefined") {
    return (localStorage.getItem("lang") as Language) || "es";
  }
  return "es";
}

export function setLang(lang: Language): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("lang", lang);
  }
}
