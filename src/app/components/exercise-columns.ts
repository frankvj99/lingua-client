import { ColumnDef } from "@tanstack/react-table";
import { UserReadingExerciseDto, UserWritingExerciseDto } from "../types/user-dashboard";

// Columns shared by the dashboard summaries and the full history pages.
export const readingExerciseColumns: ColumnDef<UserReadingExerciseDto>[] = [
  {
    accessorKey: "readingPassagePreviewText",
    header: "Passage",
  },
  {
    accessorKey: "numberOfQuestions",
    header: "Questions",
  },
  {
    accessorKey: "numberCorrectlyAnswered",
    header: "Correct",
  },
  {
    accessorKey: "numberOfTries",
    header: "Tries",
  },
  {
    accessorKey: "userCanTryAgain",
    header: "Can Retry",
    cell: (info) => (info.getValue() ? "Yes" : "No"),
  },
  {
    accessorKey: "completedOn",
    header: "Completed On",
    cell: (info) => {
      const value = info.getValue<string | null>();
      return value ? new Date(value).toLocaleDateString() : "—";
    },
  },
];

export const writingExerciseColumns: ColumnDef<UserWritingExerciseDto>[] = [
  {
    accessorKey: "originalText",
    header: "Original Text",
  },
  {
    accessorKey: "initialFeedback",
    header: "Initial Feedback",
    cell: (info) => info.getValue<string | null>() ?? "—",
  },
  {
    accessorKey: "revisedText",
    header: "Revised Text",
    cell: (info) => info.getValue<string | null>() ?? "—",
  },
  {
    accessorKey: "finalFeedback",
    header: "Final Feedback",
    cell: (info) => info.getValue<string | null>() ?? "—",
  },
  {
    accessorKey: "aiRewrite",
    header: "AI Rewrite",
    cell: (info) => info.getValue<string | null>() ?? "—",
  },
  {
    accessorKey: "numberOfTries",
    header: "Tries",
  },
  {
    accessorKey: "submittedOn",
    header: "Submitted On",
    cell: (info) => {
      const value = info.getValue<string>();
      return new Date(value).toLocaleDateString();
    },
  },
  {
    accessorKey: "revisedOn",
    header: "Revised On",
    cell: (info) => {
      const value = info.getValue<string | null>();
      return value ? new Date(value).toLocaleDateString() : "—";
    },
  },
  {
    accessorKey: "completedOn",
    header: "Completed On",
    cell: (info) => {
      const value = info.getValue<string | null>();
      return value ? new Date(value).toLocaleDateString() : "—";
    },
  },
];
