export interface QuizQuestion {
  id: string;
  prompt: string;
  answer: string;
  choices?: string[];
  explanation?: string;
}

export interface QuizSettings {
  topic: string;
  difficulty: "easy" | "medium" | "hard";
  questionCount: number;
}

export interface GenerateQuizPayload extends QuizSettings {
  context?: string;
}
