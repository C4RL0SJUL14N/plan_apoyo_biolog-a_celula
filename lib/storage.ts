import { ChoiceQuestion, StudentProfile, modules } from "@/lib/content";

export type ProgressState = {
  moduleAnswers: Record<string, number>;
  workshopReady: boolean;
  icfesAnswers: Record<string, number>;
  quizAnswers: Record<string, number>;
  completedAt?: string;
};

export const PROFILE_KEY = "bio-plan-profile";
export const PROGRESS_KEY = "bio-plan-progress";

export const emptyProgress = (): ProgressState => ({
  moduleAnswers: {},
  workshopReady: false,
  icfesAnswers: {},
  quizAnswers: {}
});

export const loadProfile = (): StudentProfile | null => {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(PROFILE_KEY);
  return raw ? (JSON.parse(raw) as StudentProfile) : null;
};

export const saveProfile = (profile: StudentProfile) => {
  window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
};

export const loadProgress = (): ProgressState => {
  if (typeof window === "undefined") {
    return emptyProgress();
  }

  const raw = window.localStorage.getItem(PROGRESS_KEY);
  return raw ? ({ ...emptyProgress(), ...JSON.parse(raw) } as ProgressState) : emptyProgress();
};

export const saveProgress = (progress: ProgressState) => {
  window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
};

export const isModuleComplete = (moduleId: string, progress: ProgressState) =>
  progress.moduleAnswers[moduleId] !== undefined;

export const areModulesComplete = (progress: ProgressState) =>
  modules.every((module) => isModuleComplete(module.id, progress));

export const areQuestionsComplete = (
  questions: ChoiceQuestion[],
  answers: Record<string, number>
) => questions.every((question) => answers[question.id] !== undefined);
