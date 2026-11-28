"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getRandomReadingExerciseByLevelAndType,
  getReadingQuiz,
  postUserReadingExercise,
  postUserReadingExerciseAndProvideFeedback,
  provideFeedbackOnIncorrectAnswers,
} from "../lib/reading-api-client";
import { getCurrentUserProfile } from "../lib/user-api-client";
import { QuizData, ReadingDifficultyLevel, ReadingFeedbackDto, ReadingPromptType, ReadingQuestion } from "../types/reading";

function formatScore(numberCorrectlyAnswered?: number, numberOfQuestions?: number): string {
  if (!numberOfQuestions) return "division by zero error";
  return `${Math.round(((numberCorrectlyAnswered ?? 0) / numberOfQuestions) * 100)}`;
}

const primaryButton =
  "bg-navy-800 text-white text-sm px-4 py-2 rounded-md hover:bg-navy-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-navy-800";

interface ReadingExerciseProps {
  level?: ReadingDifficultyLevel;
  promptType?: ReadingPromptType;
}

export default function ReadingExercise({ level, promptType }: ReadingExerciseProps = {}) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number | null>>({});
  const [feedback, setFeedback] = useState<string | null>(null);
  const [postFeedback, setPostFeedback] = useState<ReadingFeedbackDto | null>(null);
  // The quiz as graded by the API. The answer key never comes down with the quiz itself,
  // so the Correct/Incorrect badges come from here.
  const [graded, setGraded] = useState<QuizData | null>(null);
  const [pending, setPending] = useState<"submit" | "feedback" | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Whether this user may use the AI feedback buttons (decided by the API). Same query
  // key as the profile page, so it's fetched once and shared.
  const { data: profile } = useQuery({
    queryKey: ["userProfile"],
    queryFn: getCurrentUserProfile,
  });
  const canUseLlm = profile?.canUseLlmFeatures === true;

  // Only the chosen answers matter to the API; it grades them against the database.
  const buildFeedbackPayload = (): ReadingFeedbackDto => {
    if (!quizData) throw new Error("Quiz data not loaded");

    const allQuestions: ReadingQuestion[] = quizData.readingQuestions.map((question) => ({
      ...question,
      readingQuestionAnswers: question.readingQuestionAnswers.map((answer) => ({
        ...answer,
        isAnswerChosen: answer.id === selectedAnswers[question.id],
      })),
    }));

    return { readingExercise: { ...quizData, readingQuestions: allQuestions } };
  };

  const startRequest = (kind: "submit" | "feedback") => {
    setFeedback(null);
    setPostFeedback(null);
    setGraded(null);
    setSubmitError(null);
    setPending(kind);
  };

  const handleError = (err: unknown) => {
    setSubmitError((err as Error)?.message || "Something went wrong. Please try again.");
  };

  // Grades and saves the answers, without AI feedback. Available to everyone.
  const handleSubmit = async () => {
    startRequest("submit");
    try {
      const response = await postUserReadingExercise(buildFeedbackPayload());
      setPostFeedback(response);
      setGraded(response.readingExercise);
    } catch (err) {
      handleError(err);
    } finally {
      setPending(null);
    }
  };

  // AI feedback without saving. Only for users with AI access.
  const handleGetFeedback = async () => {
    startRequest("feedback");
    try {
      const response = await provideFeedbackOnIncorrectAnswers(buildFeedbackPayload());
      setFeedback(response.feedback);
      setGraded(response.readingExercise);
    } catch (err) {
      handleError(err);
    } finally {
      setPending(null);
    }
  };

  // Grades, saves and gets AI feedback. Only for users with AI access.
  const handlePostAndFeedback = async () => {
    startRequest("feedback");
    try {
      const response = await postUserReadingExerciseAndProvideFeedback(buildFeedbackPayload());
      setPostFeedback(response.feedback);
      setGraded(response.feedback.readingExercise);
    } catch (err) {
      handleError(err);
    } finally {
      setPending(null);
    }
  };

  const { data: quizData, isLoading, isError, error } = useQuery({
    queryKey: ["readingQuiz", level, promptType],
    queryFn: () =>
      level !== undefined && promptType !== undefined
        ? getRandomReadingExerciseByLevelAndType(level, promptType)
        : getReadingQuiz(),
    // This endpoint returns a random passage each call, so a background
    // refetch (e.g. on window focus) would silently swap the passage/questions
    // out from under the user's in-progress answers.
    refetchOnWindowFocus: false,
    // Don't keep the passage cached after leaving the page, so every visit
    // fetches a new exercise.
    gcTime: 0,
  });

  if (isLoading) return <p className="p-4 text-slate-500 text-sm">Loading...</p>;
  if (isError) return <p className="p-4 text-red-600 text-sm">{(error as Error).message || "Something went wrong"}</p>;
  if (!quizData) return null;

  const aiFeedback = feedback ?? postFeedback?.aiFeedback ?? null;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 space-y-8">

      {/* Passage */}
      <div className="bg-white border border-slate-200 rounded-lg p-5">
        <h2 className="text-xl font-semibold text-slate-900 mb-2">Reading Passage</h2>
        <p className="whitespace-pre-line text-slate-700">{quizData.passageText}</p>
      </div>

      <h3 className="text-lg font-semibold text-slate-900">Questions</h3>

      {/* Questions */}
      <div className="space-y-3">
        {quizData.readingQuestions.map((question, qIndex) => {
          const gradedQuestion = graded?.readingQuestions.find((q) => q.id === question.id);
          const chosenAnswer = gradedQuestion?.readingQuestionAnswers.find((a) => a.isAnswerChosen);
          const isUserCorrect = chosenAnswer?.isCorrect === true;

          return (
            <div key={question.id} className="bg-white border border-slate-200 rounded-lg p-5 space-y-3">
              <div className="flex items-center gap-2">
                <h4 className="font-medium text-slate-900">
                  <strong>{qIndex + 1}) </strong>
                  {question.text}
                </h4>
                {gradedQuestion && (
                  <span className={`text-xs rounded-full px-2 py-0.5 ${isUserCorrect ? "bg-mint-100 text-mint-800" : "bg-red-100 text-red-700"}`}>
                    {isUserCorrect ? "Correct" : "Incorrect"}
                  </span>
                )}
              </div>
              <div className="space-y-2">
                {question.readingQuestionAnswers.map((answer) => (
                  <label key={answer.id} className="flex items-center gap-2 cursor-pointer text-sm text-slate-700">
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={answer.id}
                      checked={selectedAnswers[question.id] === answer.id}
                      onChange={() => setSelectedAnswers((prev) => ({ ...prev, [question.id]: answer.id }))}
                      className="accent-navy-800"
                    />
                    <span>{answer.text}</span>
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Buttons */}
      <div className="space-y-2 pt-4">
        <div className="flex flex-wrap justify-center gap-3">
          <button onClick={handleSubmit} disabled={pending !== null} className={primaryButton}>
            {pending === "submit" ? "Submitting..." : "Submit answers without feedback"}
          </button>
          <button
            onClick={handleGetFeedback}
            disabled={!canUseLlm || pending !== null}
            title={canUseLlm ? undefined : "AI feedback is coming soon."}
            className={primaryButton}
          >
            Get feedback
          </button>
          <button
            onClick={handlePostAndFeedback}
            disabled={!canUseLlm || pending !== null}
            title={canUseLlm ? undefined : "AI feedback is coming soon."}
            className={primaryButton}
          >
            Submit and get feedback
          </button>
          <button onClick={() => window.location.reload()} className="bg-white text-navy-800 border border-navy-800 text-sm px-4 py-2 rounded-md hover:bg-navy-50 cursor-pointer">
            Reload page
          </button>
        </div>
        {profile && !canUseLlm && (
          <p className="text-center text-xs text-slate-500">AI feedback isn&apos;t available yet. It&apos;s coming soon.</p>
        )}
      </div>

      {submitError && (
        <p className="text-sm text-red-600 text-center">{submitError}</p>
      )}

      {postFeedback && (
        <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-1 text-sm text-slate-700">
          <p><strong>Number of Tries: </strong>{postFeedback.numberOfTries}</p>
          <p><strong>Can try again? </strong>{postFeedback.userCanTryAgain ? "true" : "false"}</p>
          <p><strong>Number Correct: </strong>{postFeedback.numberCorrectlyAnswered}</p>
          <p><strong>Score: </strong>{formatScore(postFeedback.numberCorrectlyAnswered, postFeedback.numberOfQuestions)}</p>
        </div>
      )}

      {(pending === "feedback" || aiFeedback) && (
        <div className="bg-mint-50 border border-mint-200 rounded-lg p-5">
          <h3 className="text-lg font-semibold text-mint-900 mb-2">Feedback</h3>
          <p className="whitespace-pre-line text-mint-800">
            {pending === "feedback" ? "Loading..." : aiFeedback}
          </p>
        </div>
      )}

    </div>
  );
}
