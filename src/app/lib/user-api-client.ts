import { apiClient } from "../lib/api-client";
import { PagedResult } from "../types/paging";
import { UserDashboardDto, UserReadingExerciseDto, UserWritingExerciseDto } from "../types/user-dashboard";
import { UserProfileDto } from "../types/user-profile";

export function getCurrentUserDashboard(): Promise<UserDashboardDto> {
  return apiClient.get<UserDashboardDto>(
    "/api/users/GetCurrentUserDashboard"
  );
}

// Most recently completed first (sorted by the server).
export function getMyReadingExercises(page: number, pageSize: number): Promise<PagedResult<UserReadingExerciseDto>> {
  return apiClient.get<PagedResult<UserReadingExerciseDto>>(
    `/api/users/me/reading-exercises?page=${page}&pageSize=${pageSize}`
  );
}

// Most recently submitted first (sorted by the server).
export function getMyWritingExercises(page: number, pageSize: number): Promise<PagedResult<UserWritingExerciseDto>> {
  return apiClient.get<PagedResult<UserWritingExerciseDto>>(
    `/api/users/me/writing-exercises?page=${page}&pageSize=${pageSize}`
  );
}

export function getCurrentUserProfile(): Promise<UserProfileDto> {
  return apiClient.get<UserProfileDto>(
    "/api/users/me"
  );
}

export function updateCurrentUserProfile(data: UserProfileDto): Promise<UserProfileDto> {
  return apiClient.patch<UserProfileDto>(
    "/api/users/me/profile",
    data
  );
}
