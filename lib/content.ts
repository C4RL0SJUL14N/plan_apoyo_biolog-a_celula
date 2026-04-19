export type StudentProfile = {
  nombreCompleto: string;
  grado: string;
  fechaInicio: string;
};

export type ModuleContent = {
  id: string;
  title: string;
  shortTitle: string;
  objective: string;
  blocks: string[];
  example: string;
  glossary: Array<{ term: string; definition: string }>;
  challenge: {
    question: string;
    options: string[];
    correctIndex: number;
    feedback: string;
  };
};

export type OpenQuestion = {
  id: string;
  prompt: string;
};

export type ChoiceQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explanationCorrect: string;
  explanationIncorrect: string;
};

export const studentGrades = [
  "8A",
  "8B",
  "8C",
  "8D",
  "Octavo",
  "Otro grado"
];

export const modules: ModuleContent[] = [
  {
    id: "microscopio",
    title: "Módulo 1. El microscopio",
    shortTitle: "Microscopio",
    objective:
      "Reconocer qué es el microscopio, para qué sirve y por qué fue una herramienta decisiva para el estudio de la vida.",
    blocks: [
      "El microscopio es un instrumento que permite observar objetos demasiado pequeños para verse con claridad a simple vista. En biología escolar, nos ayuda a estudiar células, tejidos y microorganismos.",
      "Cuando usamos un microscopio, no solo vemos más grande. También podemos notar detalles que antes parecían invisibles, como la forma de una célula o la organización de un tejido vegetal.",
      "En un microscopio escolar suelen destacarse el ocular, los objetivos, la platina, la fuente de luz y el tornillo de enfoque. Cada parte trabaja para que la imagen llegue clara y aumentada a nuestros ojos.",
      "Gracias al microscopio, la biología dejó de basarse solo en lo que se observa externamente y empezó a estudiar estructuras internas, lo que abrió la puerta al conocimiento celular."
    ],
    example:
      "Es parecido a usar el zoom de una cámara, pero con mucha más precisión: no solo acercas la imagen, sino que descubres detalles que cambian tu comprensión del objeto.",
    glossary: [
      {
        term: "Aumento",
        definition: "Capacidad de ver un objeto más grande de lo que se observa a simple vista."
      },
      {
        term: "Ocular",
        definition: "Parte del microscopio por donde el observador mira la imagen."
      },
      {
        term: "Enfoque",
        definition: "Ajuste que permite ver una imagen con nitidez."
      }
    ],
    challenge: {
      question:
        "El microscopio permitió observar estructuras diminutas que no podían verse a simple vista. Gracias a este instrumento, los científicos ampliaron el conocimiento sobre la organización interna de los seres vivos.\n\n¿Cuál fue el principal aporte del microscopio al desarrollo de la biología?",
      options: [
        "Hacer visibles células y microorganismos para analizarlos científicamente.",
        "Observar con mayor detalle órganos completos visibles a simple vista.",
        "Identificar únicamente el color externo de tejidos y organismos pequeños.",
        "Aumentar el tamaño real de los seres vivos para estudiarlos mejor."
      ],
      correctIndex: 0,
      feedback:
        "Correcto: el principal aporte del microscopio fue hacer visibles células y microorganismos, permitiendo su análisis científico."
    }
  },
  {
    id: "evolucion",
    title: "Módulo 2. Evolución del microscopio",
    shortTitle: "Evolución",
    objective:
      "Recorrer los avances del microscopio desde los primeros lentes hasta tecnologías actuales como la microscopía electrónica avanzada y la cryo-EM.",
    blocks: [
      "Los primeros pasos comenzaron con lentes de aumento simples. Aunque eran rudimentarios, demostraron que una lente podía revelar detalles nuevos del mundo cercano.",
      "Luego aparecieron los microscopios compuestos, que combinaban más de una lente. Esto permitió observar mejor tejidos, insectos y materiales biológicos con una ampliación más útil para la ciencia.",
      "Robert Hooke observó cortes de corcho y usó la palabra 'célula' para describir pequeñas cavidades. Anton van Leeuwenhoek observó microorganismos en agua y otras muestras, mostrando que existía vida invisible para el ojo humano.",
      "Con el tiempo mejoró la calidad de las lentes, la iluminación y la precisión del enfoque. Así surgieron microscopios ópticos más potentes y confiables para laboratorios y escuelas.",
      "En el siglo XX aparecieron los microscopios electrónicos, que usan haces de electrones en lugar de luz. Esto permitió observar estructuras muchísimo más pequeñas, con más detalle.",
      "Hoy existen tecnologías muy avanzadas, como la microscopía electrónica de alta resolución y la cryo-EM, que permiten estudiar estructuras biológicas complejas con gran precisión. Para nivel escolar, lo importante es entender que cada avance permitió ver mejor y comprender más la vida."
    ],
    example:
      "Así como los celulares han pasado de hacer llamadas a grabar video en alta calidad, el microscopio ha evolucionado para mostrar detalles cada vez más finos del mundo biológico.",
    glossary: [
      {
        term: "Microscopio compuesto",
        definition: "Microscopio que usa más de una lente para aumentar una imagen."
      },
      {
        term: "Microorganismo",
        definition: "Ser vivo tan pequeño que solo puede verse con ayuda de instrumentos como el microscopio."
      },
      {
        term: "Cryo-EM",
        definition: "Técnica moderna que permite estudiar estructuras biológicas congeladas con gran detalle."
      }
    ],
    challenge: {
      question:
        "A lo largo de la historia, el microscopio ha presentado mejoras en aumento, resolución y precisión de imagen. Estos cambios permitieron ampliar el conocimiento científico sobre estructuras cada vez más pequeñas.\n¿Qué idea resume mejor la evolución del microscopio?",
      options: [
        "Los cambios del microscopio se limitaron al aspecto externo del instrumento.",
        "Los microscopios modernos reemplazaron totalmente la teoría celular.",
        "Cada avance permitió observar estructuras más pequeñas y con mayor detalle.",
        "La evolución del microscopio solo tuvo utilidad en la física."
      ],
      correctIndex: 2,
      feedback:
        "Muy bien: la evolución del microscopio permitió observar estructuras cada vez más pequeñas con mayor detalle y precisión."
    }
  },
  {
    id: "teoria-celular",
    title: "Módulo 3. Teoría celular y sus postulados",
    shortTitle: "Teoría celular",
    objective:
      "Comprender la teoría celular y relacionar sus postulados con el estudio de todos los seres vivos.",
    blocks: [
      "La teoría celular es una de las bases más importantes de la biología. Explica que la célula está presente en todos los seres vivos y que es esencial para entender la vida.",
      "El primer postulado afirma que todos los seres vivos están formados por una o más células. Esto incluye desde una bacteria hasta una planta o un ser humano.",
      "El segundo postulado dice que la célula es la unidad básica de estructura y función. Esto significa que en ella ocurren procesos necesarios para la vida.",
      "El tercer postulado establece que toda célula proviene de otra célula. Las células no aparecen de la nada: se originan a partir de células preexistentes.",
      "La teoría celular fue posible porque el microscopio permitió reunir observaciones y evidencias. Sin ver células y tejidos, habría sido imposible formular estos postulados con seguridad."
    ],
    example:
      "Así como una casa está formada por ladrillos, los seres vivos están formados por células. La diferencia es que las células están vivas y cumplen funciones.",
    glossary: [
      {
        term: "Postulado",
        definition: "Idea central aceptada en una teoría científica."
      },
      {
        term: "Unidad básica",
        definition: "Elemento más pequeño que conserva las funciones esenciales de un sistema."
      },
      {
        term: "Preexistente",
        definition: "Que existía antes y da origen a algo nuevo."
      }
    ],
    challenge: {
      question:
        "Cuando una persona sufre una herida en la piel, después de algunos días el tejido comienza a repararse mediante la formación de nuevas células que reemplazan a las dañadas.\n\n¿Cuál postulado de la teoría celular explica mejor este proceso?",
      options: [
        "Las plantas poseen células con cloroplastos para fabricar alimento.",
        "Toda célula proviene de otra célula preexistente.",
        "El microscopio utiliza varias lentes para aumentar imágenes.",
        "Los seres vivos intercambian materia y energía con el medio."
      ],
      correctIndex: 1,
      feedback:
        "Correcto: la cicatrización se explica porque nuevas células se forman a partir de otras células preexistentes."
    }
  },
  {
    id: "celula",
    title: "Módulo 4. La célula",
    shortTitle: "La célula",
    objective:
      "Definir qué es la célula y reconocer sus partes básicas y su importancia como unidad de la vida.",
    blocks: [
      "La célula es la unidad más pequeña que puede considerarse viva. Aunque muchas son microscópicas, realizan funciones como nutrirse, responder al ambiente y reproducirse.",
      "En términos escolares, una célula tiene partes básicas como la membrana celular, que la delimita; el citoplasma, donde ocurren muchos procesos; y el material genético, que contiene información hereditaria.",
      "En las células eucariotas, el material genético se encuentra dentro de un núcleo definido. En las procariotas, ese material no está encerrado en un núcleo.",
      "Comprender la célula ayuda a explicar cómo crecen los organismos, cómo se reparan y por qué algunas enfermedades afectan tejidos y órganos."
    ],
    example:
      "Puede pensarse como una pequeña fábrica: tiene límites, recursos, instrucciones y actividades que deben coordinarse para que siga funcionando.",
    glossary: [
      {
        term: "Membrana celular",
        definition: "Capa que rodea la célula y regula el intercambio de sustancias."
      },
      {
        term: "Citoplasma",
        definition: "Medio interno donde se encuentran estructuras y ocurren procesos celulares."
      },
      {
        term: "Material genético",
        definition: "Información hereditaria que orienta el funcionamiento de la célula."
      }
    ],
    challenge: {
      question:
        "La célula necesita una estructura que la delimite y que además regule el paso de sustancias entre el medio interno y el externo, permitiendo mantener condiciones adecuadas para su funcionamiento.\n\n¿Qué parte celular cumple esta función?",
      options: ["Citoplasma.", "Material genético.", "Membrana celular.", "Ribosoma."],
      correctIndex: 2,
      feedback:
        "Exacto: la membrana celular delimita la célula y regula el intercambio de sustancias con el exterior."
    }
  },
  {
    id: "tipos-celula",
    title: "Módulo 5. Tipos de célula",
    shortTitle: "Tipos de célula",
    objective:
      "Comparar células procariotas y eucariotas, y reconocer ejemplos y características generales de cada grupo.",
    blocks: [
      "Las células procariotas son más simples y no tienen un núcleo definido. Su material genético se encuentra en una región del citoplasma. Las bacterias son ejemplos de organismos procariotas.",
      "Las células eucariotas tienen un núcleo definido y una organización interna más compleja. Los animales, plantas, hongos y protistas están formados por células eucariotas.",
      "Dentro de las eucariotas, la célula animal y la vegetal comparten muchas características, pero la vegetal tiene pared celular y cloroplastos, mientras la animal no.",
      "Diferenciar estos tipos celulares ayuda a clasificar organismos y a entender mejor la diversidad de la vida."
    ],
    example:
      "Es como comparar una habitación sencilla con una casa de varios cuartos: ambas sirven, pero una tiene una organización interna mucho más compleja.",
    glossary: [
      {
        term: "Procariota",
        definition: "Célula sin núcleo definido."
      },
      {
        term: "Eucariota",
        definition: "Célula con núcleo definido y mayor complejidad interna."
      },
      {
        term: "Cloroplasto",
        definition: "Estructura presente en células vegetales relacionada con la fotosíntesis."
      }
    ],
    challenge: {
      question:
        "Al comparar células procariotas y eucariotas, los científicos identifican diferencias relacionadas con la organización interna y la ubicación del material genético.\n¿Cuál característica distingue a una célula eucariota de una procariota?",
      options: [
        "Carece completamente de material genético.",
        "Solo se encuentra en organismos unicelulares.",
        "Tiene una pared celular más gruesa.",
        "Posee un núcleo definido que rodea el material genético."
      ],
      correctIndex: 3,
      feedback:
        "Muy bien: una célula eucariota se distingue por tener un núcleo definido que rodea el material genético."
    }
  }
];

export const workshopQuestions: OpenQuestion[] = [
  { id: "t1", prompt: "Explica con tus palabras qué es un microscopio y para qué sirve." },
  {
    id: "t2",
    prompt: "Menciona dos partes del microscopio escolar y escribe la función general de cada una."
  },
  {
    id: "t3",
    prompt: "¿Por qué el microscopio fue importante para el desarrollo de la biología?"
  },
  {
    id: "t4",
    prompt: "Describe un avance importante en la evolución del microscopio y explica por qué fue útil."
  },
  {
    id: "t5",
    prompt: "¿Qué observó Robert Hooke y por qué ese hecho fue importante en la historia de la célula?"
  },
  {
    id: "t6",
    prompt: "Escribe los tres postulados de la teoría celular usando frases cortas."
  },
  {
    id: "t7",
    prompt: "Da un ejemplo de un ser vivo unicelular y otro de un ser vivo pluricelular."
  },
  {
    id: "t8",
    prompt: "¿Por qué se dice que la célula es la unidad básica de la vida?"
  },
  {
    id: "t9",
    prompt: "Nombra tres partes básicas de una célula y explica una función sencilla de cada una."
  },
  {
    id: "t10",
    prompt: "Compara en una o dos ideas una célula procariota y una eucariota."
  },
  {
    id: "t11",
    prompt: "¿Qué diferencia básica existe entre una célula animal y una vegetal?"
  },
  {
    id: "t12",
    prompt: "Explica cómo se relacionan el microscopio y la teoría celular."
  },
  {
    id: "t13",
    prompt: "¿Por qué los avances actuales del microscopio siguen siendo importantes para la ciencia?"
  }
];

export const icfesQuestions: ChoiceQuestion[] = [
  {
    id: "i1",
    prompt:
      "En una clase de ciencias, la docente explica que la invención del microscopio permitió estudiar estructuras que no podían verse a simple vista. Para comprobarlo, los estudiantes observan una lámina de tejido vegetal y distinguen pequeñas unidades repetidas que forman parte del organismo.\n¿Cuál situación evidencia mejor el aporte del microscopio al desarrollo de la biología?",
    options: [
      "La observación de células organizadas en un tejido vegetal.",
      "La medición de la temperatura de una planta expuesta al sol.",
      "La clasificación de los planetas según su distancia al Sol.",
      "La fabricación de recipientes de vidrio para laboratorio."
    ],
    answer: 0,
    explanationCorrect:
      "Correcta. El microscopio hizo posible observar células en tejidos vegetales, evidenciando estructuras invisibles a simple vista.",
    explanationIncorrect:
      "Incorrecta. El aporte del microscopio se relaciona con observar estructuras diminutas, como células y microorganismos."
  },
  {
    id: "i2",
    prompt:
      "Durante una actividad de laboratorio, los estudiantes observan muestras de piel humana, hojas de planta y agua de estanque. Aunque provienen de organismos diferentes, en todas identifican estructuras celulares.\n\nA partir de esta observación, ¿qué postulado de la teoría celular se relaciona mejor con la situación descrita?",
    options: [
      "La célula contiene únicamente material hereditario.",
      "Toda célula proviene de otra célula preexistente.",
      "Todos los seres vivos están formados por una o más células.",
      "Las células animales y vegetales tienen exactamente la misma forma."
    ],
    answer: 2,
    explanationCorrect:
      "Correcta. La presencia de estructuras celulares en diferentes organismos apoya el postulado de que todos los seres vivos están formados por una o más células.",
    explanationIncorrect:
      "Incorrecta. La situación describe que distintos seres vivos presentan células, lo que apoya ese postulado de la teoría celular."
  },
  {
    id: "i3",
    prompt:
      "En una práctica de microbiología, los estudiantes comparan células de bacterias con células de animales y plantas. Observan que las bacterias poseen membrana celular y material genético, pero este no se encuentra encerrado en un núcleo.\n\nSegún esta información, ¿por qué las bacterias se clasifican como organismos procariotas?",
    options: [
      "Porque sus células no tienen citoplasma organizado.",
      "Porque sus células carecen de núcleo definido.",
      "Porque sus células solo pueden vivir en ambientes extremos.",
      "Porque sus células no contienen información genética."
    ],
    answer: 1,
    explanationCorrect:
      "Correcta. Las bacterias son procariotas porque su material genético no está encerrado dentro de un núcleo definido.",
    explanationIncorrect:
      "Incorrecta. La clave en la descripción es la ausencia de un núcleo definido."
  },
  {
    id: "i4",
    prompt:
      "En el laboratorio, un grupo de estudiantes observa al microscopio una célula de hoja y una célula tomada del interior de la mejilla humana. Ambas presentan membrana celular, citoplasma y material genético, pero una de ellas muestra una estructura rígida externa que le da soporte.\n\n¿Cuál característica permite diferenciar la célula vegetal de la célula animal en esta situación?",
    options: [
      "La célula animal posee membrana celular y la vegetal no.",
      "La célula vegetal presenta pared celular y la animal carece de ella.",
      "La célula vegetal contiene citoplasma y la animal no.",
      "La célula animal posee núcleo definido y la vegetal no."
    ],
    answer: 1,
    explanationCorrect:
      "Correcta. La pared celular es una estructura característica de la célula vegetal y no aparece en la célula animal.",
    explanationIncorrect:
      "Incorrecta. La diferencia clave descrita es la presencia de una pared celular rígida en la célula vegetal."
  },
  {
    id: "i5",
    prompt:
      "Un estudiante se corta la piel de la mano y, después de algunos días, observa que la herida comienza a cerrarse porque se forman nuevas células que reemplazan a las dañadas.\n\n¿Con qué postulado de la teoría celular se explica mejor esta situación?",
    options: [
      "La célula es la unidad básica estructural de los seres vivos.",
      "Todas las células tienen exactamente el mismo tamaño.",
      "Toda célula proviene de otra célula preexistente.",
      "Las células solo se forman cuando hay heridas."
    ],
    answer: 2,
    explanationCorrect:
      "Correcta. La reparación del tejido ocurre porque nuevas células se originan a partir de otras ya existentes.",
    explanationIncorrect:
      "Incorrecta. La cicatrización se relaciona con la formación de nuevas células desde células preexistentes."
  },
  {
    id: "i6",
    prompt:
      "A lo largo de la historia, los microscopios han mejorado en aumento, nitidez y resolución. Gracias a ello, los científicos han podido observar desde células completas hasta estructuras internas cada vez más pequeñas.\n\n¿Cuál fue la principal importancia de estas mejoras en el microscopio para la biología?",
    options: [
      "Permitieron observar estructuras cada vez más pequeñas con mayor detalle.",
      "Lograron que todas las células cambiaran su forma natural.",
      "Reemplazaron completamente el trabajo experimental en laboratorio.",
      "Hicieron innecesario estudiar tejidos y organismos vivos."
    ],
    answer: 0,
    explanationCorrect:
      "Correcta. Las mejoras en el microscopio hicieron posible observar estructuras biológicas más pequeñas con mayor nitidez.",
    explanationIncorrect:
      "Incorrecta. La importancia principal fue aumentar la capacidad de observación detallada, no reemplazar el trabajo científico."
  },
  {
    id: "i7",
    prompt:
      "En una práctica de laboratorio, los estudiantes observan una célula y detectan que el material genético se encuentra dentro de una estructura rodeada por membrana llamada núcleo.\n\nSegún esta característica, ¿cómo se clasifica con mayor probabilidad esa célula?",
    options: [
      "Como célula bacteriana procariota.",
      "Como célula eucariota.",
      "Como célula sin información genética.",
      "Como célula exclusivamente vegetal."
    ],
    answer: 1,
    explanationCorrect:
      "Correcta. La presencia de un núcleo definido indica que se trata de una célula eucariota.",
    explanationIncorrect:
      "Incorrecta. La característica decisiva es la presencia de un núcleo rodeado por membrana."
  },
  {
    id: "i8",
    prompt:
      "En un laboratorio escolar, una estudiante coloca una célula en una solución con diferente concentración de sustancias y observa que algunas moléculas entran y otras salen de la célula de manera controlada.\n¿Qué estructura celular explica mejor esta situación?",
    options: [
      "El núcleo, porque dirige todas las actividades celulares.",
      "El citoplasma, porque llena el interior de la célula.",
      "La membrana celular, porque regula el intercambio con el medio externo.",
      "La pared celular, porque produce sustancias de transporte."
    ],
    answer: 2,
    explanationCorrect:
      "Correcta. La membrana celular controla la entrada y salida de sustancias entre la célula y el medio.",
    explanationIncorrect:
      "Incorrecta. La estructura que regula el intercambio con el medio es la membrana celular."
  },
  {
    id: "i9",
    prompt:
      "Durante los siglos XVII al XIX, distintos científicos utilizaron el microscopio para observar corcho, tejidos animales y microorganismos. Estas observaciones permitieron reconocer que los seres vivos estaban formados por unidades pequeñas y organizadas.\n\nSegún esta información, ¿cuál fue la relación principal entre el microscopio y la teoría celular?",
    options: [
      "El microscopio permitió obtener evidencias que apoyaron la teoría celular.",
      "El microscopio reemplazó la necesidad de estudiar seres vivos.",
      "El microscopio demostró que las células solo existen en plantas.",
      "El microscopio fue útil únicamente para observar objetos no vivos."
    ],
    answer: 0,
    explanationCorrect:
      "Correcta. Las observaciones obtenidas con microscopio aportaron evidencias para formular y sostener la teoría celular.",
    explanationIncorrect:
      "Incorrecta. La relación principal fue que el microscopio aportó evidencias sobre células y tejidos."
  },
  {
    id: "i10",
    prompt:
      "En la actualidad, tecnologías como la microscopía electrónica y la cryo-EM permiten observar estructuras celulares y moléculas con un nivel de detalle mucho mayor que los microscopios antiguos. Estos avances amplían el conocimiento científico sobre el funcionamiento de los seres vivos.\n\n¿Qué idea resume mejor la importancia de estas tecnologías?",
    options: [
      "Los microscopios modernos solo se utilizan en hospitales.",
      "Las células cambiaron su estructura gracias a estas máquinas.",
      "La ciencia continúa perfeccionando herramientas para observar estructuras con mayor detalle.",
      "Los nuevos microscopios reemplazaron por completo todas las demás técnicas de estudio."
    ],
    answer: 2,
    explanationCorrect:
      "Correcta. Estas tecnologías muestran cómo la ciencia perfecciona continuamente sus herramientas para observar estructuras con más detalle.",
    explanationIncorrect:
      "Incorrecta. La importancia central es el perfeccionamiento de herramientas para observar con mayor detalle."
  }
];

export const finalQuiz: ChoiceQuestion[] = [
  {
    id: "q1",
    prompt: "¿Qué instrumento permitió observar por primera vez estructuras celulares con más detalle?",
    options: ["Telescopio", "Microscopio", "Termómetro", "Barómetro"],
    answer: 1,
    explanationCorrect:
      "Muy bien. El microscopio abrió la posibilidad de estudiar la célula.",
    explanationIncorrect:
      "La respuesta esperada es microscopio, porque fue la herramienta clave para observar células."
  },
  {
    id: "q2",
    prompt: "¿Cuál es una idea central de la teoría celular?",
    options: [
      "Las células solo se encuentran en plantas",
      "La célula es la unidad básica de la vida",
      "El núcleo está en todas las procariotas",
      "La luz crea nuevas células"
    ],
    answer: 1,
    explanationCorrect:
      "Correcto. La teoría celular explica que la célula es la unidad básica de la vida.",
    explanationIncorrect:
      "Recuerda que la teoría celular establece que la célula es la unidad básica de la vida."
  },
  {
    id: "q3",
    prompt: "Una bacteria es un ejemplo de organismo",
    options: ["pluricelular", "vegetal", "procariota", "eucariota animal"],
    answer: 2,
    explanationCorrect:
      "Exacto. Las bacterias son organismos procariotas.",
    explanationIncorrect:
      "La respuesta correcta es procariota."
  },
  {
    id: "q4",
    prompt: "¿Qué parte celular delimita el interior de la célula?",
    options: ["Membrana celular", "Cloroplasto", "Núcleo", "Pared de laboratorio"],
    answer: 0,
    explanationCorrect:
      "Correcto. La membrana celular separa el interior de la célula del exterior.",
    explanationIncorrect:
      "La membrana celular es la estructura que delimita la célula."
  },
  {
    id: "q5",
    prompt: "¿Qué diferencia básica tiene una célula eucariota?",
    options: [
      "No posee material genético",
      "Tiene núcleo definido",
      "Solo existe en bacterias",
      "No tiene citoplasma"
    ],
    answer: 1,
    explanationCorrect:
      "Muy bien. Las eucariotas se distinguen por tener núcleo definido.",
    explanationIncorrect:
      "Recuerda: la célula eucariota tiene núcleo definido."
  },
  {
    id: "q6",
    prompt: "¿Por qué siguen siendo importantes los avances modernos del microscopio?",
    options: [
      "Porque hacen más grande a los seres vivos",
      "Porque permiten observar estructuras con mayor precisión",
      "Porque cambian la teoría celular",
      "Porque eliminan la necesidad de estudiar"
    ],
    answer: 1,
    explanationCorrect:
      "Excelente. Los avances modernos permiten observar estructuras con mayor precisión.",
    explanationIncorrect:
      "La idea correcta es que permiten observar con más detalle y precisión."
  }
];
