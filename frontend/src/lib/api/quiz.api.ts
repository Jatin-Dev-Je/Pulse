import { request } from "@/lib/axios";
import { API_ENDPOINTS } from "@/lib/constants";
import type { GenerateQuizPayload, QuizQuestion } from "@/types/quiz";

export async function generateQuiz(payload: GenerateQuizPayload) {
  return request<QuizQuestion[]>({
    url: `${API_ENDPOINTS.quiz}/generate`,
    method: "POST",
    data: payload,
  });
}
