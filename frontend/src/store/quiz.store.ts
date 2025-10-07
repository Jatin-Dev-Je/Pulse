import type { QuizQuestion, QuizSettings } from "@/types/quiz";

export type QuizStoreState = {
  settings: QuizSettings;
  questions: QuizQuestion[];
};

const state: QuizStoreState = {
  settings: {
    topic: "General",
    difficulty: "medium",
    questionCount: 5,
  },
  questions: [],
};

export function getQuizState() {
  return state;
}

export function setQuizSettings(settings: QuizSettings) {
  state.settings = settings;
}

export function setQuizQuestions(questions: QuizQuestion[]) {
  state.questions = questions;
}

export function resetQuizState() {
  state.questions = [];
}
