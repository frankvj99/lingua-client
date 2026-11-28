import { apiClient } from "../lib/api-client";
import { PagedResult } from "../types/paging";
import { UserStreakDto, UserStreakRecordDto } from "../types/user-streak-record";

export function getCurrentStreak(): Promise<UserStreakDto> {
  return apiClient.get<UserStreakDto>("/api/userstreaks/current");
}

// Newest first (sorted by the server).
export function getStreakHistory(page: number, pageSize: number): Promise<PagedResult<UserStreakRecordDto>> {
  return apiClient.get<PagedResult<UserStreakRecordDto>>(
    `/api/userstreaks/history?page=${page}&pageSize=${pageSize}`
  );
}
