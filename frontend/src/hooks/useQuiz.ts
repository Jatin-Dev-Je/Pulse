import { useCallback, useMemo, useState } from "react";
import type { QuizQuestion, QuizSettings } from "@/types/quiz";

const DEFAULT_SETTINGS: QuizSettings = {
  topic: "General",
  difficulty: "medium",
  questionCount: 5,
};

export function useQuiz() {
  const [settings, setSettings] = useState<QuizSettings>(DEFAULT_SETTINGS);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);

  const generateQuiz = useCallback(async () => {
    // Placeholder implementation
    const generated: QuizQuestion[] = Array.from({ length: settings.questionCount }, (_, index) => ({
      id: `${index}`,
      prompt: `Sample question ${index + 1} about ${settings.topic}`,
      answer: "Answer placeholder",
    }));

    setQuestions(generated);
    return generated;
  }, [settings]);

  const resetQuiz = useCallback(() => setQuestions([]), []);

  return {
    settings,
    questions,
    setSettings,
    generateQuiz,
    resetQuiz,
    hasQuestions: useMemo(() => questions.length > 0, [questions.length]),
  };
}
