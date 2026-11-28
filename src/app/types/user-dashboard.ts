import type { PagedResult } from "./paging";
import type { ReadingDifficultyLevel } from "./reading";
import type { WritingLength, WritingMode } from "./writing";

export interface UserReadingExerciseDto {
  id: number;
  userId: number;
  userName: string;
  userEmail: string;
  readingPassageId: number;
  readingPassagePreviewText: string;
  numberOfQuestions: number;
  numberCorrectlyAnswered: number;
  numberOfTries: number;
  userCanTryAgain: boolean;
  completedOn: string | null;
}

export interface UserWritingExerciseDto {
  id: number;
  userId: number;
  userName: string;
  userEmail: string;
  title: string;
  level: ReadingDifficultyLevel;
  length: WritingLength;
  mode: WritingMode;
  originalText: string;
  initialFeedback: string | null;
  revisedText: string | null;
  finalFeedback: string | null;
  aiRewrite: string | null;
  numberOfTries: number;
  submittedOn: string;
  revisedOn: string | null;
  completedOn: string | null;
}

export interface UserDashboardDto {
  userId: number;
  userName: string;
  email: string;
  brainBalance: number;
  // Page 1 of each list, at a page size chosen by the API; totalCount covers the whole list.
  userReadingExercises: PagedResult<UserReadingExerciseDto>;
  userWritingExercises: PagedResult<UserWritingExerciseDto>;
}
