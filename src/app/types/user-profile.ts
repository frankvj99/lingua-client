export enum RoleEnum {
  BasicUser = 1,
  Learner = 2,
  Instructor = 3,
  Admin = 4,
}

export enum UserEducationLevel {
  NotRecorded = 0,
  GradesKThru4 = 1,
  Grades5Thru8 = 2,
  Grades9Thru12 = 3,
  UndergraduateCollege = 4,
  BachelorDegree = 5,
  AdvancedDegree = 6,
}

export interface UserProfileDto {
  id: number;
  name: string;
  email: string;
  picture: string | null;
  gradeLevel: UserEducationLevel;
  profileComplete: boolean;
  roles: RoleEnum[];
  // Whether this user may use features that call the AI (writing feedback, reading feedback).
  // Decided by the API, so the client doesn't need to know which roles are allowed.
  canUseLlmFeatures: boolean;
  lastLoginAt: string | null;
}
