"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import {
  ChoiceQuestion,
  StudentProfile,
  finalQuiz,
  icfesQuestions,
  modules,
  studentGrades,
  workshopQuestions
} from "@/lib/content";
import {
  completionDateLabel,
  downloadCertificatePdf,
  downloadGuidePdf,
  downloadIcfesPdf,
  downloadPlanPdf,
  downloadQuizPdf,
  downloadWorkshopPdf
} from "@/lib/pdf";
import {
  ProgressState,
  areModulesComplete,
  areQuestionsComplete,
  emptyProgress
} from "@/lib/storage";

const sectionAnimation = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45 }
};

const cardClass =
  "soft-card grain relative overflow-hidden rounded-[28px] p-6 md:p-8";
const TEACHER_GUIDE_PASSWORD = "DocenteJDG2026";

function SpritePanel({
  src,
  alt,
  className = "",
  imageClassName = "",
  priority = false,
  contain = true,
  innerClassName = ""
}: {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  contain?: boolean;
  innerClassName?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-black/10 bg-gradient-to-br from-[#fffaf2] via-white to-[#eefaff] ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,122,24,0.08),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(34,184,207,0.08),transparent_28%)]" />
      <div className={`absolute inset-0 ${innerClassName}`} />
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        priority={priority}
        quality={100}
        className={`${contain ? "object-contain p-5 md:p-7" : "object-cover"} ${imageClassName}`}
      />
    </div>
  );
}

function ChoiceBlock({
  question,
  answer,
  onAnswer,
  accent
}: {
  question: ChoiceQuestion;
  answer?: number;
  onAnswer: (index: number) => void;
  accent: string;
}) {
  const isAnswered = answer !== undefined;
  const isCorrect = answer === question.answer;

  return (
    <div className="rounded-[24px] border border-black/10 bg-white/75 p-5">
      <p className="text-base font-bold text-slate-900">{question.prompt}</p>
      <div className="mt-4 grid gap-3">
        {question.options.map((option, index) => {
          const active = answer === index;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onAnswer(index)}
              className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                active
                  ? `${accent} border-transparent text-white shadow-lg`
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <span className="mr-2 font-bold">{String.fromCharCode(65 + index)}.</span>
              {option}
            </button>
          );
        })}
      </div>
      {isAnswered ? (
        <div
          className={`mt-4 rounded-2xl px-4 py-3 text-sm ${
            isCorrect
              ? "bg-lime-100 text-lime-900"
              : "bg-rose-100 text-rose-900"
          }`}
        >
          <p className="font-bold">{isCorrect ? "Respuesta correcta" : "Respuesta incorrecta"}</p>
          <p className="mt-1">
            {isCorrect ? question.explanationCorrect : question.explanationIncorrect}
          </p>
        </div>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [draftName, setDraftName] = useState("");
  const [draftGrade, setDraftGrade] = useState(studentGrades[0]);
  const [progress, setProgress] = useState<ProgressState>(emptyProgress);

  const moduleCount = modules.length;
  const completedModules = useMemo(
    () => modules.filter((module) => progress.moduleAnswers[module.id] !== undefined).length,
    [progress.moduleAnswers]
  );
  const icfesCompleted = areQuestionsComplete(icfesQuestions, progress.icfesAnswers);
  const quizCompleted = areQuestionsComplete(finalQuiz, progress.quizAnswers);
  const appCompleted =
    areModulesComplete(progress) && progress.workshopReady && icfesCompleted && quizCompleted;

  useEffect(() => {
    if (!appCompleted || progress.completedAt) {
      return;
    }

    setProgress((current) => ({
      ...current,
      completedAt: new Date().toISOString()
    }));
  }, [appCompleted, progress.completedAt]);

  const progressPercent = Math.round(
    ((completedModules +
      (progress.workshopReady ? 1 : 0) +
      Object.keys(progress.icfesAnswers).length / icfesQuestions.length +
      Object.keys(progress.quizAnswers).length / finalQuiz.length) /
      (moduleCount + 2)) *
      100
  );

  const handleProfileSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanName = draftName.trim();
    if (!cleanName) {
      return;
    }

    const now = new Date().toISOString();
    const nextProfile: StudentProfile = {
      nombreCompleto: cleanName,
      grado: draftGrade,
      fechaInicio: profile?.fechaInicio ?? now
    };
    setProfile(nextProfile);
  };

  const handleChallengeAnswer = (moduleId: string, answerIndex: number) => {
    setProgress((current) => ({
      ...current,
      moduleAnswers: {
        ...current.moduleAnswers,
        [moduleId]: answerIndex
      }
    }));
  };

  const handleIcfesAnswer = (questionId: string, answerIndex: number) => {
    setProgress((current) => ({
      ...current,
      icfesAnswers: {
        ...current.icfesAnswers,
        [questionId]: answerIndex
      }
    }));
  };

  const handleQuizAnswer = (questionId: string, answerIndex: number) => {
    setProgress((current) => ({
      ...current,
      quizAnswers: {
        ...current.quizAnswers,
        [questionId]: answerIndex
      }
    }));
  };

  const handleGuideDownload = () => {
    const enteredPassword = window.prompt(
      "Ingresa la contraseña para descargar la guía docente:"
    );

    if (enteredPassword === null) {
      return;
    }

    if (enteredPassword !== TEACHER_GUIDE_PASSWORD) {
      window.alert("Contraseña incorrecta. No se pudo descargar la guía docente.");
      return;
    }

    downloadGuidePdf();
  };

  return (
    <main className="pb-20">
      <section className="mx-auto max-w-7xl px-4 pt-6 md:px-6 md:pt-8">
        <div className="soft-card grain relative overflow-hidden rounded-[36px] px-6 py-8 md:px-10 md:py-12">
          <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-orange-400 via-cyan-400 to-pink-400" />
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <span className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-xs font-bold tracking-[0.18em] text-white uppercase">
                Plan de apoyo interactivo
              </span>
              <h1 className="heading-font mt-5 max-w-3xl text-4xl leading-none font-black text-slate-950 md:text-6xl">
                Biología con historia, retos y una meta final que sí provoca terminar.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
                Recorre el mundo del microscopio, la teoría celular y los tipos de célula con una
                experiencia pensada para estudiantes de octavo en Colombia. Al completar todo,
                podrás descargar tu certificado digital.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm font-bold text-slate-800">
                <span className="rounded-full bg-orange-100 px-4 py-2">Contenido guiado</span>
                <span className="rounded-full bg-cyan-100 px-4 py-2">Preguntas tipo ICFES</span>
                <span className="rounded-full bg-lime-100 px-4 py-2">Taller imprimible</span>
                <span className="rounded-full bg-pink-100 px-4 py-2">Certificado final</span>
              </div>
            </div>
            <div className="space-y-4">
              <SpritePanel
                src="/images/hero-microscopio.png"
                alt="Estudiantes explorando biología con un microscopio"
                className="aspect-[16/10] shadow-2xl"
                imageClassName="scale-[0.93] object-center"
                innerClassName="inset-x-[4%] inset-y-[7%]"
                priority
              />
              <div className="rounded-[30px] bg-slate-950 p-6 text-white shadow-2xl">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-300">
                  Tu progreso
                </p>
                <div className="mt-5 rounded-[24px] bg-white/10 p-5">
                  <div className="flex items-center justify-between text-sm">
                    <span>Avance general</span>
                    <span className="font-bold">{`${progressPercent}%`}</span>
                  </div>
                  <div className="mt-3 h-4 overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-400 via-cyan-400 to-pink-400 transition-all duration-700"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="mt-5 grid gap-3 text-sm text-white/85">
                    <div className="flex items-center justify-between rounded-2xl bg-white/8 px-4 py-3">
                      <span>Módulos completados</span>
                      <strong>
                        {completedModules}/{moduleCount}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl bg-white/8 px-4 py-3">
                      <span>Taller listo</span>
                      <strong>{progress.workshopReady ? "Sí" : "Pendiente"}</strong>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl bg-white/8 px-4 py-3">
                      <span>ICFES interactivo</span>
                      <strong>{Object.keys(progress.icfesAnswers).length}/10</strong>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl bg-white/8 px-4 py-3">
                      <span>Quiz final</span>
                      <strong>{Object.keys(progress.quizAnswers).length}/6</strong>
                    </div>
                  </div>
                </div>
              <p className="mt-4 text-sm leading-6 text-white/70">
                {profile
                  ? `Sesión de ${profile.nombreCompleto} (${profile.grado})`
                  : "Ingresa tus datos para iniciar el recorrido."}
              </p>
              <div className="mt-4 rounded-[22px] bg-amber-100/12 px-4 py-4 text-sm leading-6 text-amber-50">
                Esta actividad no guarda avance al salir o recargar.
                Se usa así para asegurar un desarrollo continuo, evitar respuestas fragmentadas y mantener la evidencia de trabajo dentro de una sola sesión.
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-8 grid max-w-7xl gap-8 px-4 md:px-6 xl:grid-cols-[0.75fr_1.25fr]">
        <motion.aside {...sectionAnimation} className={`${cardClass} h-fit`}>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">
            Ruta del módulo
          </p>
          <div className="mt-5 space-y-4">
            {modules.map((module, index) => {
              const done = progress.moduleAnswers[module.id] !== undefined;
              return (
                <a
                  key={module.id}
                  href={`#${module.id}`}
                  className="flex items-start gap-4 rounded-[24px] border border-black/10 bg-white/80 px-4 py-4 transition hover:-translate-y-0.5"
                >
                  <div
                    className={`mt-0.5 flex size-9 items-center justify-center rounded-full text-sm font-black ${
                      done ? "bg-lime-500 text-white" : "bg-slate-900 text-white"
                    }`}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{module.shortTitle}</p>
                    <p className="mt-1 text-sm text-slate-600">{done ? "Completado" : "Pendiente"}</p>
                  </div>
                </a>
              );
            })}
            <a
              href="#taller"
              className="flex items-start gap-4 rounded-[24px] border border-black/10 bg-white/80 px-4 py-4"
            >
              <div className="flex size-9 items-center justify-center rounded-full bg-cyan-500 text-sm font-black text-white">
                6
              </div>
              <div>
                <p className="font-bold text-slate-900">Taller, ICFES y cierre</p>
                <p className="mt-1 text-sm text-slate-600">Actividades finales</p>
              </div>
            </a>
          </div>
          <div className="mt-6 rounded-[24px] bg-slate-900 p-5 text-white">
            <p className="heading-font text-2xl font-black">Descargables</p>
            <div className="mt-4 grid gap-3 text-sm">
              <button
                type="button"
                disabled={!profile}
                onClick={() => profile && downloadPlanPdf(profile)}
                className="rounded-2xl bg-white px-4 py-3 font-bold text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Plan imprimible
              </button>
              <button
                type="button"
                disabled={!profile}
                onClick={() => profile && downloadWorkshopPdf(profile, workshopQuestions)}
                className="rounded-2xl bg-white/12 px-4 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Taller imprimible
              </button>
              <button
                type="button"
                disabled={!profile}
                onClick={() => profile && downloadIcfesPdf(profile, icfesQuestions)}
                className="rounded-2xl bg-white/12 px-4 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                ICFES imprimible
              </button>
              <button
                type="button"
                disabled={!profile}
                onClick={() => profile && downloadQuizPdf(profile, finalQuiz)}
                className="rounded-2xl bg-white/12 px-4 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Quiz imprimible
              </button>
              <button
                type="button"
                onClick={handleGuideDownload}
                className="rounded-2xl bg-white/12 px-4 py-3 font-bold text-white"
              >
                Guía docente
              </button>
            </div>
          </div>
        </motion.aside>

        <div className="space-y-8">
          {modules.map((module, index) => {
            const currentAnswer = progress.moduleAnswers[module.id];
            const unlocked = index === 0 || progress.moduleAnswers[modules[index - 1].id] !== undefined;

            return (
              <motion.section
                key={module.id}
                id={module.id}
                {...sectionAnimation}
                className={`${cardClass} ${!unlocked ? "opacity-70" : ""}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">
                      {module.title}
                    </p>
                    <h2 className="heading-font mt-3 text-3xl font-black text-slate-950 md:text-4xl">
                      {module.shortTitle}
                    </h2>
                  </div>
                  <span
                    className={`rounded-full px-4 py-2 text-sm font-bold ${
                      currentAnswer !== undefined
                        ? "bg-lime-100 text-lime-900"
                        : "bg-orange-100 text-orange-900"
                    }`}
                  >
                    {currentAnswer !== undefined ? "Módulo completado" : "Reto pendiente"}
                  </span>
                </div>

                <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">
                  {module.objective}
                </p>

                <div className="mt-6 grid gap-4">
                  {module.blocks.map((block) => (
                    <div
                      key={block}
                      className="rounded-[24px] border border-black/10 bg-white/85 px-5 py-4 text-base leading-7 text-slate-700"
                    >
                      {block}
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr]">
                  <SpritePanel
                    src={
                      module.id === "microscopio"
                        ? "/images/modulo-microscopio.png"
                        : module.id === "evolucion"
                          ? "/images/modulo-historia-microscopio.png"
                          : module.id === "teoria-celular"
                            ? "/images/modulo-teoria-celular.png"
                          : module.id === "celula"
                            ? "/images/modulo-celula.png"
                            : module.id === "tipos-celula"
                              ? "/images/modulo-tipos-celula.png"
                              : "/images/hero-microscopio.png"
                    }
                    alt={`Imagen ilustrativa del módulo ${module.shortTitle}`}
                    className="aspect-[16/10]"
                    imageClassName={
                      module.id === "microscopio"
                        ? "scale-[0.82] object-center"
                        : module.id === "evolucion"
                          ? "scale-[0.92] object-center"
                          : module.id === "teoria-celular"
                            ? "scale-[0.9] object-center"
                            : module.id === "celula"
                              ? "scale-[0.9] object-center"
                              : module.id === "tipos-celula"
                                ? "scale-[0.86] object-center"
                                : "scale-[0.94] object-center"
                    }
                    innerClassName={
                      module.id === "microscopio"
                        ? "inset-x-[7%] inset-y-[8%]"
                        : module.id === "evolucion"
                          ? "inset-x-[4%] inset-y-[8%]"
                          : module.id === "teoria-celular"
                            ? "inset-x-[5%] inset-y-[7%]"
                            : module.id === "celula"
                              ? "inset-x-[6%] inset-y-[8%]"
                              : module.id === "tipos-celula"
                                ? "inset-x-[5%] inset-y-[8%]"
                                : "inset-x-[4%] inset-y-[6%]"
                    }
                  />
                  <div className="grid gap-5">
                  <div className="rounded-[24px] bg-cyan-50 p-5">
                    <p className="text-sm font-bold uppercase tracking-[0.16em] text-cyan-700">
                      Ejemplo cotidiano
                    </p>
                    <p className="mt-3 leading-7 text-slate-700">{module.example}</p>
                  </div>
                  <div className="rounded-[24px] bg-orange-50 p-5">
                    <p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-700">
                      Glosario guiado
                    </p>
                    <div className="mt-3 space-y-3">
                      {module.glossary.map((item) => (
                        <div key={item.term}>
                          <p className="font-bold text-slate-900">{item.term}</p>
                          <p className="text-sm leading-6 text-slate-700">{item.definition}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  </div>
                </div>

                <div className="mt-6 rounded-[28px] bg-slate-950 p-6 text-white">
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">
                    Reto breve
                  </p>
                  <p className="mt-3 text-lg font-bold">{module.challenge.question}</p>
                  <div className="mt-4 grid gap-3">
                    {module.challenge.options.map((option, optionIndex) => {
                      const selected = currentAnswer === optionIndex;
                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={!unlocked}
                          onClick={() => handleChallengeAnswer(module.id, optionIndex)}
                          className={`rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${
                            selected
                              ? optionIndex === module.challenge.correctIndex
                                ? "bg-lime-500 text-white"
                                : "bg-rose-500 text-white"
                              : "bg-white/10 text-white hover:bg-white/16"
                          } disabled:cursor-not-allowed disabled:opacity-60`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  {currentAnswer !== undefined ? (
                    <div
                      className={`mt-4 rounded-2xl px-4 py-3 text-sm ${
                        currentAnswer === module.challenge.correctIndex
                          ? "bg-lime-100 text-lime-900"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      <p className="font-bold">
                        {currentAnswer === module.challenge.correctIndex
                          ? "Excelente"
                          : "Buen intento"}
                      </p>
                      <p className="mt-1">{module.challenge.feedback}</p>
                    </div>
                  ) : null}
                </div>
              </motion.section>
            );
          })}

          <section id="taller" className={cardClass}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">
                  Modulo 6
                </p>
                <h2 className="heading-font mt-3 text-3xl font-black text-slate-950 md:text-4xl">
                  Taller, preguntas tipo ICFES y quiz final
                </h2>
              </div>
              <span className="rounded-full bg-pink-100 px-4 py-2 text-sm font-bold text-pink-900">
                Cierre del recorrido
              </span>
            </div>

            <div className="mt-6">
              <SpritePanel
                src="/images/modulo-icfes.png"
                alt="Estudiante resolviendo una actividad interactiva de biología"
                className="aspect-[16/10]"
                imageClassName="scale-[0.78] md:scale-[0.74] object-center"
                innerClassName="inset-x-[6%] inset-y-[10%]"
              />
            </div>

            <div className="mt-6 rounded-[26px] bg-cyan-50 p-6">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-700">
                Quiz final
              </p>
              <p className="mt-2 max-w-3xl text-base leading-7 text-slate-700">
                Cierra primero el recorrido con una comprobación rápida de ideas clave.
              </p>
              <div className="mt-6 grid gap-5">
                {finalQuiz.map((question) => (
                  <ChoiceBlock
                    key={question.id}
                    question={question}
                    answer={progress.quizAnswers[question.id]}
                    onAnswer={(index) => handleQuizAnswer(question.id, index)}
                    accent="bg-gradient-to-r from-cyan-500 to-teal-500"
                  />
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-[26px] bg-white/85 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">
                    Taller de plan de apoyo
                  </p>
                  <p className="mt-2 max-w-3xl text-base leading-7 text-slate-700">
                    Este taller imprimible recorre todos los temas del módulo con preguntas
                    abiertas de respuesta corta o media. Es ideal para clase, cuaderno o trabajo
                    en casa.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setProgress((current) => ({ ...current, workshopReady: !current.workshopReady }))
                  }
                  className={`rounded-2xl px-4 py-3 text-sm font-bold ${
                    progress.workshopReady
                      ? "bg-lime-500 text-white"
                      : "bg-slate-900 text-white"
                  }`}
                >
                  {progress.workshopReady ? "Taller revisado" : "Marcar taller como listo"}
                </button>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {workshopQuestions.map((question, index) => (
                  <div
                    key={question.id}
                    className="rounded-2xl border border-black/10 bg-slate-50 px-4 py-4"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                      Pregunta {index + 1}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{question.prompt}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-[26px] bg-slate-950 p-6 text-white">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">
                ICFES interactivo
              </p>
              <p className="mt-2 max-w-3xl text-base leading-7 text-white/80">
                Responde dentro de la app y recibe retroalimentación inmediata con explicación de la
                respuesta correcta o incorrecta.
              </p>
              <div className="mt-6 grid gap-5">
                {icfesQuestions.map((question) => (
                  <ChoiceBlock
                    key={question.id}
                    question={question}
                    answer={progress.icfesAnswers[question.id]}
                    onAnswer={(index) => handleIcfesAnswer(question.id, index)}
                    accent="bg-gradient-to-r from-orange-500 to-pink-500"
                  />
                ))}
              </div>
            </div>
          </section>

          <section className={`${cardClass} bg-slate-950 text-white`}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">
                  Certificado final
                </p>
                <h2 className="heading-font mt-3 text-3xl font-black md:text-4xl">
                  Tu constancia digital se desbloquea al completar toda la ruta.
                </h2>
              </div>
              <span
                className={`rounded-full px-4 py-2 text-sm font-bold ${
                  appCompleted ? "bg-lime-500 text-white" : "bg-white/10 text-white"
                }`}
              >
                {appCompleted ? "Listo para descargar" : "Bloqueado"}
              </span>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[28px] bg-white/8 p-6">
                <p className="text-lg font-bold">Requisitos</p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-white/80">
                  <li>• Completar los 5 módulos temáticos.</li>
                  <li>• Marcar el taller como revisado o resuelto.</li>
                  <li>• Responder las 10 preguntas tipo ICFES.</li>
                  <li>• Responder el quiz final.</li>
                </ul>
              </div>
              <div className="rounded-[28px] bg-gradient-to-br from-orange-400 via-pink-400 to-cyan-400 p-[1px]">
                <div className="h-full rounded-[28px] bg-[#131922] p-6">
                  <p className="text-sm uppercase tracking-[0.2em] text-white/60">Certificado</p>
                  <p className="mt-3 text-2xl font-black">{profile?.nombreCompleto ?? "Tu nombre aparecerá aquí"}</p>
                  <p className="mt-2 text-white/75">
                    {profile ? `Grado ${profile.grado}` : "Completa el ingreso inicial para continuar."}
                  </p>
                  <p className="mt-5 text-sm leading-6 text-white/80">
                    {appCompleted && progress.completedAt
                      ? `Finalizado el ${completionDateLabel(progress.completedAt)}`
                      : "Cuando cierres toda la experiencia, podrás descargar una constancia digital en PDF."}
                  </p>
                  <button
                    type="button"
                    disabled={!profile || !appCompleted || !progress.completedAt}
                    onClick={() =>
                      profile &&
                      progress.completedAt &&
                      downloadCertificatePdf(profile, completionDateLabel(progress.completedAt))
                    }
                    className="mt-6 rounded-2xl bg-white px-5 py-3 text-sm font-black text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Descargar certificado
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      {!profile ? (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-md">
          <div className="flex min-h-full items-start justify-center py-6 md:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="soft-card w-full max-w-xl rounded-[34px] p-6 md:p-9"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">
              Antes de empezar
            </p>
            <h2 className="heading-font mt-3 text-2xl font-black text-slate-950 md:text-3xl">
              Ingresa tus datos para activar tu recorrido.
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-700 md:text-base md:leading-7">
              Tu nombre completo y grado se usarán solo durante esta sesión para registrar el
              recorrido y generar el certificado final si completas toda la actividad.
            </p>
            <div className="mt-4 rounded-[24px] border border-amber-200 bg-amber-50 px-4 py-4 text-sm leading-6 text-amber-900">
              Advertencia: esta app funciona como actividad de sesión única.
              Si el estudiante cierra, recarga o abandona la página, el proceso se reinicia desde cero.
              Esto ayuda a que el plan de apoyo se desarrolle de forma continua, con acompañamiento y sin conservar respuestas incompletas entre intentos.
            </div>
            <form className="mt-6 space-y-4" onSubmit={handleProfileSubmit}>
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-800">Nombre completo</span>
                <input
                  required
                  value={draftName}
                  onChange={(event) => setDraftName(event.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none ring-0 transition focus:border-orange-400"
                  placeholder="Escribe tu nombre y apellidos"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-800">Grado</span>
                <select
                  value={draftGrade}
                  onChange={(event) => setDraftGrade(event.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-orange-400"
                >
                  {studentGrades.map((grade) => (
                    <option key={grade} value={grade}>
                      {grade}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="w-full rounded-2xl bg-slate-950 px-4 py-3.5 text-sm font-black text-white"
              >
                Empezar recorrido
              </button>
            </form>
          </motion.div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
