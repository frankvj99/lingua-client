export interface ReadingQuestion {
  id: number;
  text: string;
  lastDisplayed: string;
  readingPassageId: number;
  readingQuestionAnswers: ReadingAnswer[];  
}

export interface ReadingAnswer {
  id: number;
  text: string;
  // The answer key isn't sent with the quiz; it's only present on graded results
  // returned by the API after a submission.
  isCorrect?: boolean;
  isAnswerChosen?: boolean;
  lastDisplayed: string;
  readingQuestionId: number;
}

export interface QuizData {
  passageId: number;
  passageText: string;
  passageLastDisplayed: string;
  readingQuestions: ReadingQuestion[];
}

export interface ReadingFeedbackDto {
  readingExercise: QuizData;
  aiFeedback?: string;
  numberOfQuestions?: number;
  numberCorrectlyAnswered?: number;
  numberOfTries?: number;
  userCanTryAgain?: boolean;
}

export enum ReadingDifficultyLevel {
  NoneAssigned = 0,
  Middle = 1, // Roughly grades 5-8
  High = 2, // Roughly grades 9-12
  UndergraduateCollege = 3, // Any undergraduate college
}

export enum ReadingPromptType {
  None = 0,
  Comprehensive = 1,
  Specific = 2,
  WithTopicAndLevel = 3,
  ShortWithTopicAndLevel = 4 
}
