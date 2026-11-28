"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getCurrentUserDashboard } from "../lib/user-api-client";
import { getCurrentStreak } from "../lib/user-streak-api-client";
import CollapsiblePanel from "./collapsible-panel";
import DataTable from "./data-table";
import { readingExerciseColumns, writingExerciseColumns } from "./exercise-columns";

// The dashboard only receives the first page of each list (its size is set by the API). Link to the full, paged
// history when there are more than that.
function SeeAllLink({ href, shown, totalCount }: { href: string; shown: number; totalCount: number }) {
  if (totalCount <= shown) return null;
  return (
    <div className="text-right">
      <Link href={href} className="text-sm text-navy-800 hover:underline">
        See all ({totalCount})
      </Link>
    </div>
  );
}

export default function UserDashboard() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["userDashboard"],
    queryFn: getCurrentUserDashboard,
  });

  const { data: streak } = useQuery({
    queryKey: ["currentStreak"],
    queryFn: getCurrentStreak,
  });

  if (isLoading) return <p className="p-4 text-slate-500 text-sm">Loading...</p>;
  if (isError) return <p className="p-4 text-red-600 text-sm">{(error as Error).message || "Something went wrong"}</p>;
  if (!data) return null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-6">
      <div className="clear-both overflow-hidden">
        <div className="float-right flex items-center gap-1.5">
          <span role="img" aria-label="brain" title="Brain" className="text-3xl leading-none select-none">
            🧠
          </span>
          <span className="text-lg font-semibold text-red-600 tabular-nums" title="Brain Balance">
            {data.brainBalance}
          </span>
        </div>
        <h2 className="text-xl font-semibold text-slate-900">{data.userName}&apos;s Dashboard</h2>      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-5 flex items-center justify-around text-center">
        <div>
          <p className="text-2xl font-semibold text-navy-800 tabular-nums">{streak?.currentStreak ?? 0}</p>
          <p className="text-xs text-slate-500">Current Streak</p>
        </div>
        <div className="w-px self-stretch bg-slate-200" />
        <div>
          <p className="text-2xl font-semibold text-navy-800 tabular-nums">{streak?.longestStreak ?? 0}</p>
          <p className="text-xs text-slate-500">Longest Streak</p>
        </div>
      </div>

      <CollapsiblePanel title="Reading Exercises">
        <div className="space-y-3">
          <DataTable
            columns={readingExerciseColumns}
            data={data.userReadingExercises.items}
            caption="Most recently completed first"
          />
          <SeeAllLink
            href="/dashboard/reading-exercises"
            shown={data.userReadingExercises.items.length}
            totalCount={data.userReadingExercises.totalCount}
          />
        </div>
      </CollapsiblePanel>

      <CollapsiblePanel title="Writing Exercises">
        <div className="space-y-3">
          <DataTable
            columns={writingExerciseColumns}
            data={data.userWritingExercises.items}
            caption="Most recently submitted first"
          />
          <SeeAllLink
            href="/dashboard/writing-exercises"
            shown={data.userWritingExercises.items.length}
            totalCount={data.userWritingExercises.totalCount}
          />
        </div>
      </CollapsiblePanel>
    </div>
  );
}
