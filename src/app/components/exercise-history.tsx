"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { getMyReadingExercises, getMyWritingExercises } from "../lib/user-api-client";
import { readingExerciseColumns, writingExerciseColumns } from "./exercise-columns";
import PagedDataTable from "./paged-data-table";

// Writing rows hold several long-text columns and get tall, so they use a smaller page.
// The size is always sent explicitly, so the server's default page size doesn't apply here.
const READING_PAGE_SIZE = 20;
const WRITING_PAGE_SIZE = 10;

function HistoryLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
      <Link href="/dashboard" className="text-sm text-navy-800 hover:underline">
        ← Back to dashboard
      </Link>
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      {children}
    </div>
  );
}

export function ReadingExerciseHistory() {
  return (
    <HistoryLayout title="Reading Exercises">
      <PagedDataTable
        queryKey="myReadingExercises"
        fetchPage={getMyReadingExercises}
        pageSize={READING_PAGE_SIZE}
        columns={readingExerciseColumns}
        caption="Most recently completed first"
      />
    </HistoryLayout>
  );
}

export function WritingExerciseHistory() {
  return (
    <HistoryLayout title="Writing Exercises">
      <PagedDataTable
        queryKey="myWritingExercises"
        fetchPage={getMyWritingExercises}
        pageSize={WRITING_PAGE_SIZE}
        columns={writingExerciseColumns}
        caption="Most recently submitted first"
      />
    </HistoryLayout>
  );
}
