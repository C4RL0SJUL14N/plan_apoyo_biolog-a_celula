import { jsPDF } from "jspdf";

import {
  ChoiceQuestion,
  ModuleContent,
  OpenQuestion,
  StudentProfile,
  icfesQuestions,
  modules,
  workshopQuestions
} from "@/lib/content";

const pageWidth = 210;
const pageHeight = 297;
const margin = 18;
const contentWidth = pageWidth - margin * 2;

const createDoc = () => {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  doc.setTextColor(23, 32, 42);
  return doc;
};

const ensureSpace = (doc: jsPDF, y: number, needed = 12) => {
  if (y + needed <= pageHeight - margin) {
    return y;
  }

  doc.addPage();
  return margin;
};

const loadImageDataUrl = async (src: string) => {
  const response = await fetch(src);
  const blob = await response.blob();

  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error(`No fue posible leer la imagen ${src}`));
    reader.readAsDataURL(blob);
  });
};

const loadImageAsset = async (src: string) => {
  const dataUrl = await loadImageDataUrl(src);

  return await new Promise<{ dataUrl: string; width: number; height: number }>(
    (resolve, reject) => {
      const image = new Image();
      image.onload = () =>
        resolve({
          dataUrl,
          width: image.naturalWidth,
          height: image.naturalHeight
        });
      image.onerror = () => reject(new Error(`No fue posible cargar la imagen ${src}`));
      image.src = dataUrl;
    }
  );
};

const moduleImageMap: Record<string, string> = {
  microscopio: "/images/modulo-microscopio.png",
  evolucion: "/images/modulo-historia-microscopio.png",
  "teoria-celular": "/images/modulo-teoria-celular.png",
  celula: "/images/modulo-celula.png",
  "tipos-celula": "/images/modulo-tipos-celula.png"
};

const addWrappedText = (
  doc: jsPDF,
  text: string,
  y: number,
  options?: { fontSize?: number; color?: [number, number, number]; gap?: number }
) => {
  const fontSize = options?.fontSize ?? 11;
  const gap = options?.gap ?? 5.5;
  const color = options?.color ?? [23, 32, 42];
  const lines = doc.splitTextToSize(text, contentWidth);

  y = ensureSpace(doc, y, lines.length * gap + 4);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(fontSize);
  doc.setTextColor(color[0], color[1], color[2]);
  doc.text(lines, margin, y);

  return y + lines.length * gap;
};

const addSectionTitle = (doc: jsPDF, title: string, y: number) => {
  y = ensureSpace(doc, y, 12);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.setTextColor(255, 122, 24);
  doc.text(title, margin, y);
  doc.setDrawColor(255, 122, 24);
  doc.setLineWidth(0.8);
  doc.line(margin, y + 2, pageWidth - margin, y + 2);
  doc.setFont("helvetica", "normal");
  return y + 9;
};

const addBulletList = (doc: jsPDF, items: string[], y: number) => {
  let currentY = y;
  items.forEach((item) => {
    currentY = addWrappedText(doc, `• ${item}`, currentY, { fontSize: 11 });
    currentY += 1.5;
  });
  return currentY;
};

const addOptionWithCheckbox = (
  doc: jsPDF,
  label: string,
  option: string,
  y: number,
  options?: { fontSize?: number; color?: [number, number, number] }
) => {
  const fontSize = options?.fontSize ?? 10.5;
  const color = options?.color ?? [23, 32, 42];
  const checkboxSize = 4;
  const checkboxGap = 3;
  const prefix = `${label}.`;
  const prefixWidth = doc.getTextWidth(`${prefix} `);
  const textStartX = margin + prefixWidth + checkboxSize + checkboxGap + 1;
  const textWidth = pageWidth - margin - textStartX;
  const lines = doc.splitTextToSize(option, textWidth);
  const gap = fontSize <= 10.5 ? 5 : 5.4;

  y = ensureSpace(doc, y, lines.length * gap + 4);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(fontSize);
  doc.setTextColor(color[0], color[1], color[2]);
  doc.text(prefix, margin, y);
  doc.text(lines, textStartX, y);

  const textHeight = lines.length * gap;
  const boxX = margin + prefixWidth + 1;
  const boxY = y - fontSize * 0.35;
  doc.rect(boxX, boxY, checkboxSize, checkboxSize);

  return y + textHeight;
};

const studentLabel = (profile: StudentProfile) =>
  `${profile.nombreCompleto} | ${profile.grado}`;

const addDocumentHeroHeader = async (
  doc: jsPDF,
  options: {
    title: string;
    subtitle?: string;
    metaLines: string[];
    imageSrc: string;
    imageSide?: "left" | "right";
  },
  y: number
) => {
  const boxHeight = 44;
  const boxWidth = contentWidth;
  const imageAreaWidth = 66;
  const imageSide = options.imageSide ?? "right";
  const image = await loadImageAsset(options.imageSrc);
  const ratio = image.width / image.height;
  let imageWidth = imageAreaWidth;
  let imageHeight = imageWidth / ratio;

  if (imageHeight > boxHeight - 1.5) {
    imageHeight = boxHeight - 1.5;
    imageWidth = imageHeight * ratio;
  }

  y = ensureSpace(doc, y, boxHeight + 4);
  doc.roundedRect(margin, y, boxWidth, boxHeight, 4, 4);

  const textStartX =
    imageSide === "left" ? margin + imageAreaWidth + 8 : margin + 6;
  const textWrapWidth =
    imageSide === "left"
      ? pageWidth - margin - textStartX
      : 98;
  const imageX =
    imageSide === "left"
      ? margin + (imageAreaWidth - imageWidth) / 2 + 2
      : margin + boxWidth - imageAreaWidth + (imageAreaWidth - imageWidth) / 2 - 3;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(23, 32, 42);
  const titleLines = doc.splitTextToSize(options.title, textWrapWidth);
  doc.text(titleLines, textStartX, y + 12);

  let currentTextY = y + 12 + titleLines.length * 5;

  if (options.subtitle) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11.5);
    doc.setTextColor(75, 93, 104);
    const subtitleLines = doc.splitTextToSize(options.subtitle, textWrapWidth);
    doc.text(subtitleLines, textStartX, currentTextY + 1.5);
    currentTextY += subtitleLines.length * 5;
  }

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(23, 32, 42);
  const metaLines = doc.splitTextToSize(options.metaLines.join(" | "), textWrapWidth);
  doc.text(metaLines, textStartX, currentTextY + 3.5);

  const imageY = y + (boxHeight - imageHeight) / 2;
  doc.addImage(image.dataUrl, "PNG", imageX, imageY, imageWidth, imageHeight);

  return y + boxHeight + 8;
};

const addPlanHeroHeader = async (doc: jsPDF, profile: StudentProfile, y: number) =>
  addDocumentHeroHeader(
    doc,
    {
      title: "Plan de apoyo interactivo",
      subtitle: "Biología - grado octavo",
      metaLines: [`Estudiante: ${studentLabel(profile)}`],
      imageSrc: "/images/hero-microscopio.png",
      imageSide: "right"
    },
    y
  );

const getModuleHeaderBlockHeight = async (doc: jsPDF, module: ModuleContent) => {
  const src = moduleImageMap[module.id];
  const imageBoxWidth = 64;
  const textX = margin + imageBoxWidth + 12;
  const textWidth = pageWidth - margin - textX;
  const objectiveLines = doc.splitTextToSize(`Objetivo: ${module.objective}`, textWidth);
  const glossaryLines = doc.splitTextToSize(
    `Glosario: ${module.glossary
      .map((item) => `${item.term}: ${item.definition}`)
      .join(" | ")}`,
    textWidth
  );

  if (!src) {
    return objectiveLines.length * 5.5 + glossaryLines.length * 5.2 + 6;
  }

  const image = await loadImageAsset(src);
  const ratio = image.width / image.height;
  let imageWidth = imageBoxWidth;
  let imageHeight = imageWidth / ratio;

  if (imageHeight > 41) {
    imageHeight = 41;
    imageWidth = imageHeight * ratio;
  }

  return Math.max(imageHeight, objectiveLines.length * 5.5 + glossaryLines.length * 5.2 + 6);
};

const addModuleHeaderBlock = async (
  doc: jsPDF,
  module: ModuleContent,
  y: number
) => {
  const src = moduleImageMap[module.id];
  if (!src) {
    y = addWrappedText(doc, `Objetivo: ${module.objective}`, y);
    y += 2;
    y = addWrappedText(
      doc,
      `Glosario: ${module.glossary
        .map((item) => `${item.term}: ${item.definition}`)
        .join(" | ")}`,
      y,
      { color: [34, 184, 207] }
    );
    return y + 4;
  }

  const image = await loadImageAsset(src);
  const imageBoxWidth = 64;
  const textX = margin + imageBoxWidth + 12;
  const textWidth = pageWidth - margin - textX;
  const ratio = image.width / image.height;

  const objectiveLines = doc.splitTextToSize(`Objetivo: ${module.objective}`, textWidth);
  const glossaryLines = doc.splitTextToSize(
    `Glosario: ${module.glossary
      .map((item) => `${item.term}: ${item.definition}`)
      .join(" | ")}`,
    textWidth
  );

  const textHeight = objectiveLines.length * 5.5 + glossaryLines.length * 5.2 + 6;
  const blockHeight = Math.max(41, textHeight);
  const innerTopBottom = 0.5;
  const innerLeftRight = 1;
  const maxImageHeight = blockHeight - innerTopBottom * 2;
  const maxImageWidth = imageBoxWidth - innerLeftRight * 2;
  let imageWidth = maxImageWidth;
  let imageHeight = imageWidth / ratio;

  if (imageHeight > maxImageHeight) {
    imageHeight = maxImageHeight;
    imageWidth = imageHeight * ratio;
  }

  y = ensureSpace(doc, y, blockHeight + 4);
  const imageFrameHeight = imageHeight + innerTopBottom * 2;
  doc.roundedRect(margin, y, imageBoxWidth, imageFrameHeight, 3, 3);
  doc.addImage(
    image.dataUrl,
    "PNG",
    margin + (imageBoxWidth - imageWidth) / 2,
    y + innerTopBottom,
    imageWidth,
    imageHeight
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(23, 32, 42);
  doc.text(objectiveLines, textX, y + 5.5);
  doc.setTextColor(34, 184, 207);
  doc.text(glossaryLines, textX, y + 5.5 + objectiveLines.length * 5.5 + 3);
  doc.setTextColor(23, 32, 42);

  return y + blockHeight + 3;
};

const addChallengeBlock = (
  doc: jsPDF,
  module: ModuleContent,
  y: number
) => {
  y = addWrappedText(doc, "Reto breve:", y, {
    fontSize: 11.5,
    color: [240, 101, 149]
  });
  y = addWrappedText(doc, module.challenge.question, y, {
    fontSize: 10.8
  });
  y += 1.5;

  module.challenge.options.forEach((option, index) => {
    const label = String.fromCharCode(65 + index);
    y = addOptionWithCheckbox(doc, label, option, y, {
      fontSize: 10.5
    });
  });

  return y + 3;
};

const addOpenQuestionGuide = (
  doc: jsPDF,
  question: OpenQuestion,
  index: number,
  y: number
) => {
  const openQuestionGuides: Record<
    string,
    { expected: string; why: string }
  > = {
    t1: {
      expected:
        "Debe explicar que el microscopio es un instrumento que permite observar estructuras muy pequeñas que no se ven a simple vista.",
      why:
        "Es correcta porque identifica la función principal del microscopio en el estudio de células y microorganismos."
    },
    t2: {
      expected:
        "Debe nombrar partes como ocular, objetivos, platina, luz o tornillo de enfoque y asociar cada una con una función sencilla.",
      why:
        "Es correcta si relaciona cada parte con su papel en la observación de la muestra."
    },
    t3: {
      expected:
        "Debe indicar que el microscopio fue importante porque permitió observar células, tejidos y microorganismos antes invisibles.",
      why:
        "Es correcta porque conecta el instrumento con el avance del conocimiento biológico."
    },
    t4: {
      expected:
        "Puede mencionar avances como el microscopio compuesto, el microscopio electrónico o tecnologías actuales.",
      why:
        "Es correcta si explica que esos avances permitieron observar estructuras cada vez más pequeñas con mayor detalle."
    },
    t5: {
      expected:
        "Debe señalar que Hooke observó corcho y describió pequeñas cavidades a las que llamó células.",
      why:
        "Es correcta porque reconoce un hecho clave en la historia del concepto de célula."
    },
    t6: {
      expected:
        "Debe expresar que todos los seres vivos están formados por células, que la célula es la unidad básica de la vida y que toda célula proviene de otra célula.",
      why:
        "Es correcta si conserva esas tres ideas centrales de la teoría celular."
    },
    t7: {
      expected:
        "Puede dar como ejemplo una bacteria o protozoo como unicelular y un ser humano o una planta como pluricelular.",
      why:
        "Es correcta porque diferencia organismos de una sola célula y organismos de muchas células."
    },
    t8: {
      expected:
        "Debe explicar que la célula es la unidad básica porque es la estructura más pequeña que realiza funciones vitales.",
      why:
        "Es correcta si relaciona la célula con la organización y funcionamiento de los seres vivos."
    },
    t9: {
      expected:
        "Debe mencionar partes como membrana celular, citoplasma, material genético o núcleo y dar una función sencilla de cada una.",
      why:
        "Es correcta si cada parte aparece asociada con una función básica y comprensible."
    },
    t10: {
      expected:
        "Debe comparar que la procariota no tiene núcleo definido y la eucariota sí, además de señalar mayor complejidad en la eucariota.",
      why:
        "Es correcta si muestra esa diferencia esencial entre ambos tipos de célula."
    },
    t11: {
      expected:
        "Debe indicar que la célula vegetal tiene pared celular y, si se menciona, cloroplastos, mientras la animal no.",
      why:
        "Es correcta porque usa una diferencia escolar clara entre célula vegetal y animal."
    },
    t12: {
      expected:
        "Debe explicar que el microscopio permitió observar células y reunir evidencias que apoyaron la teoría celular.",
      why:
        "Es correcta si conecta la herramienta con el origen y sustento de la teoría celular."
    },
    t13: {
      expected:
        "Debe señalar que los avances modernos siguen siendo importantes porque permiten observar estructuras más pequeñas y con mayor detalle.",
      why:
        "Es correcta si relaciona el perfeccionamiento tecnológico con la ampliación del conocimiento científico."
    }
  };
  const guide = openQuestionGuides[question.id];

  y = addSectionTitle(doc, `Taller abierto ${index + 1}`, y);
  y = addWrappedText(doc, question.prompt, y);
  y = addWrappedText(doc, `Respuesta correcta esperada: ${guide?.expected ?? "Respuesta breve, correcta y justificada con base en el contenido del módulo."}`, y, {
    color: [92, 148, 13]
  });
  y = addWrappedText(doc, `Por qué es correcta: ${guide?.why ?? "Porque debe apoyarse en las ideas principales explicadas en el módulo."}`, y, {
    color: [34, 184, 207]
  });
  return y + 4;
};

export const downloadPlanPdf = async (profile: StudentProfile) => {
  const doc = createDoc();
  let y = margin;

  y = await addPlanHeroHeader(doc, profile, y);

  for (const [index, module] of modules.entries()) {
    if (index > 0) {
      doc.addPage();
      y = margin;
    }

    const headerHeight = await getModuleHeaderBlockHeight(doc, module);
    y = ensureSpace(doc, y, 12 + headerHeight + 4);
    y = addSectionTitle(doc, module.title, y);
    y = await addModuleHeaderBlock(doc, module, y);
    y = addBulletList(doc, module.blocks, y);
    y = addWrappedText(doc, `Ejemplo cotidiano: ${module.example}`, y, {
      color: [92, 148, 13]
    });
    y += 2;
    y = addChallengeBlock(doc, module, y);
    y += 4;
  }

  doc.save("plan-de-apoyo-biologia.pdf");
};

export const downloadWorkshopPdf = async (
  profile: StudentProfile,
  questions: OpenQuestion[]
) => {
  const doc = createDoc();
  let y = margin;

  y = await addDocumentHeroHeader(
    doc,
    {
      title: "Taller de plan de apoyo",
      subtitle: "Tema: célula, teoría celular y microscopio",
      metaLines: [
        `Estudiante: ${studentLabel(profile)}`,
        "Instrucciones: responde con ideas claras y cortas."
      ],
      imageSrc: "/images/modulo-celula.png",
      imageSide: "left"
    },
    y
  );
  y += 4;

  questions.forEach((question, index) => {
    if (index === 3 || index === 7) {
      doc.addPage();
      y = margin;
    }
    y = addSectionTitle(doc, `Pregunta ${index + 1}`, y);
    y = addWrappedText(doc, question.prompt, y);
    y += 3;
    y = ensureSpace(doc, y, 30);
    doc.setDrawColor(180, 185, 190);
    for (let line = 0; line < 4; line += 1) {
      doc.line(margin, y + line * 8, pageWidth - margin, y + line * 8);
    }
    y += 34;
  });

  doc.save("taller-plan-apoyo-biologia.pdf");
};

export const downloadIcfesPdf = async (
  profile: StudentProfile,
  questions: ChoiceQuestion[]
) => {
  const doc = createDoc();
  let y = margin;

  y = await addDocumentHeroHeader(
    doc,
    {
      title: "Preguntas tipo ICFES",
      subtitle: "Biología - grado octavo",
      metaLines: [
        `Estudiante: ${studentLabel(profile)}`,
        "Marca una sola respuesta en cada pregunta."
      ],
      imageSrc: "/images/modulo-icfes.png",
      imageSide: "left"
    },
    y
  );
  y += 4;

  questions.forEach((question, index) => {
    y = addSectionTitle(doc, `Pregunta ${index + 1}`, y);
    y = addWrappedText(doc, question.prompt, y);
    question.options.forEach((option, optionIndex) => {
      const label = String.fromCharCode(65 + optionIndex);
      y = addOptionWithCheckbox(doc, label, option, y);
    });
    y += 4;
  });

  doc.save("icfes-biologia-estudiante.pdf");
};

export const downloadQuizPdf = async (
  profile: StudentProfile,
  questions: ChoiceQuestion[]
) => {
  const doc = createDoc();
  let y = margin;

  y = await addDocumentHeroHeader(
    doc,
    {
      title: "Quiz final imprimible",
      subtitle: "Biología - grado octavo",
      metaLines: [
        `Estudiante: ${studentLabel(profile)}`,
        "Selecciona una sola respuesta en cada pregunta"
      ],
      imageSrc: "/images/modulo-icfes.png",
      imageSide: "left"
    },
    y
  );
  y += 4;

  questions.forEach((question, index) => {
    y = addSectionTitle(doc, `Pregunta ${index + 1}`, y);
    y = addWrappedText(doc, question.prompt, y);
    question.options.forEach((option, optionIndex) => {
      const label = String.fromCharCode(65 + optionIndex);
      y = addOptionWithCheckbox(doc, label, option, y);
    });
    y += 4;
  });

  doc.save("quiz-final-biologia.pdf");
};

export const downloadGuidePdf = async () => {
  const doc = createDoc();
  let y = margin;

  y = await addDocumentHeroHeader(
    doc,
    {
      title: "Guía docente | Respuestas y retroalimentación",
      subtitle: "Retos breves, taller abierto y preguntas tipo ICFES",
      metaLines: ["Uso docente", "Incluye respuestas correctas y orientaciones"],
      imageSrc: "/images/modulo-historia-microscopio.png",
      imageSide: "left"
    },
    y
  );

  y = addSectionTitle(doc, "Retos breves por módulo", y);
  y += 1;

  modules.forEach((module, index) => {
    if (index === 3) {
      doc.addPage();
      y = margin;
    }
    y = addSectionTitle(doc, `Módulo ${index + 1}: ${module.shortTitle}`, y);
    y = addWrappedText(doc, module.challenge.question, y);
    y = addWrappedText(
      doc,
      `Respuesta correcta: ${String.fromCharCode(65 + module.challenge.correctIndex)}. ${module.challenge.options[module.challenge.correctIndex]}`,
      y,
      { color: [92, 148, 13] }
    );
    y = addWrappedText(doc, `Orientación: ${module.challenge.feedback}`, y);
    y += 4;
  });

  doc.addPage();
  y = margin;
  y = addSectionTitle(doc, "Taller abierto | Orientaciones", y);
  y += 1;

  workshopQuestions.forEach((question, index) => {
    y = addOpenQuestionGuide(doc, question, index, y);
  });

  doc.addPage();
  y = margin;
  y = addSectionTitle(doc, "Preguntas tipo ICFES", y);
  y += 1;

  icfesQuestions.forEach((question, index) => {
    y = addSectionTitle(doc, `Pregunta ${index + 1}`, y);
    y = addWrappedText(doc, question.prompt, y);
    y = addWrappedText(
      doc,
      `Respuesta correcta: ${String.fromCharCode(65 + question.answer)}. ${question.options[question.answer]}`,
      y,
      { color: [92, 148, 13] }
    );
    y = addWrappedText(doc, `Explicación: ${question.explanationCorrect}`, y);
    y += 1.5;
    question.options.forEach((option, optionIndex) => {
      const label = String.fromCharCode(65 + optionIndex);
      y = addOptionWithCheckbox(doc, label, option, y, {
        fontSize: 10.2,
        color: [75, 93, 104]
      });
    });
    y += 4;
  });

  doc.save("guia-docente-biologia.pdf");
};

export const downloadCertificatePdf = async (
  profile: StudentProfile,
  completedAt: string
) => {
  const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "landscape" });
  const width = 297;
  const height = 210;
  const background = await loadImageAsset("/images/hero-microscopio.png");

  doc.setFillColor(255, 248, 232);
  doc.rect(0, 0, width, height, "F");
  doc.setDrawColor(255, 122, 24);
  doc.setLineWidth(2);
  doc.roundedRect(10, 10, width - 20, height - 20, 6, 6);

  doc.setFillColor(34, 184, 207);
  doc.circle(32, 28, 14, "F");
  doc.setFillColor(240, 101, 149);
  doc.circle(width - 32, height - 28, 12, "F");

  doc.setFont("helvetica", "bold");
  doc.setTextColor(23, 32, 42);
  doc.setFontSize(28);
  doc.text("Certificado de plan de apoyo", width / 2, 48, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(15);
  doc.text("Se certifica que", width / 2, 69, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.text(profile.nombreCompleto, width / 2, 88, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(15);
  doc.text(`del grado ${profile.grado}`, width / 2, 101, { align: "center" });
  doc.text(
    "completó el recorrido interactivo sobre la célula, la teoría celular y el microscopio.",
    width / 2,
    117,
    { align: "center" }
  );

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Biología | Plan de apoyo en línea", width / 2, 136, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(13);
  doc.text(`Fecha de finalización: ${completedAt}`, width / 2, 153, {
    align: "center"
  });

  doc.setDrawColor(23, 32, 42);
  doc.line(width / 2 - 38, 176, width / 2 + 38, 176);
  doc.setFontSize(11);
  doc.text("Constancia de realización digital", width / 2, 184, {
    align: "center"
  });
  doc.addImage(background.dataUrl, "PNG", 18, 146, 82, 46);

  doc.save("certificado-plan-apoyo-biologia.pdf");
};

export const completionDateLabel = (isoDate: string) =>
  new Intl.DateTimeFormat("es-CO", {
    dateStyle: "long"
  }).format(new Date(isoDate));
