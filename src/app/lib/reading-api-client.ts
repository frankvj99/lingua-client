import { apiClient } from "../lib/api-client";
import {
  QuizData,
  ReadingDifficultyLevel,
  ReadingFeedbackDto,
  ReadingPromptType,
} from "../types/reading";

export function getReadingQuiz(): Promise<QuizData> {
  return apiClient.get<QuizData>(
    // "/api/reading/random-exercise" // With ROUTE_MAP
    "/api/Reading/GetRandomReadingExercise"
  );
}

export function getRandomReadingExerciseByLevelAndType(
  level: ReadingDifficultyLevel,
  promptType: ReadingPromptType
): Promise<QuizData> {
  const params = new URLSearchParams({
    level: level.toString(),
    promptType: promptType.toString(),
  });
  return apiClient.get<QuizData>(
    `/api/Reading/GetRandomReadingExercise/ByLevelAndType?${params.toString()}`
  );
}

// Grades and saves the answers (no AI feedback). Returns the graded quiz, with isCorrect filled in.
export function postUserReadingExercise(
  data: ReadingFeedbackDto
): Promise<ReadingFeedbackDto> {
  return apiClient.post<ReadingFeedbackDto>(
    "/api/Reading/PostUserReadingExercise",
    data
  );
}

export function postUserReadingExerciseAndProvideFeedback(
  data: ReadingFeedbackDto
): Promise<{ feedback: ReadingFeedbackDto }> {
  return apiClient.post<{ feedback: ReadingFeedbackDto }>(
    "/api/Reading/PostUserReadingExerciseAndProvideFeedback",
    data
  );
}

// Grades the answers without saving them and returns AI feedback plus the graded quiz.
export function provideFeedbackOnIncorrectAnswers(
  data: ReadingFeedbackDto
): Promise<{ feedback: string; readingExercise: QuizData }> {
  return apiClient.post<{ feedback: string; readingExercise: QuizData }>(
    // "/api/reading/feedback", // With ROUTE_MAP
    "/api/Reading/ProvideFeedbackOnIncorrectAnswers",
    data
  );
}
