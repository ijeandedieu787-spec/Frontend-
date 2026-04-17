// Export all services for easy importing
export { default as api, apiGet, apiPost, apiPut, apiDelete } from './api';
export { default as authService } from './authService';
export { default as courseService } from './courseService';
export { default as assignmentService } from './assignmentService';
export { default as userService } from './userService';
export { default as messageService } from './messageService';

// Export types from api
export type { ApiResponse } from './api';

// Export types from authService
export type {
  LoginCredentials,
  RegisterData,
  User,
  AuthResponse
} from './authService';

// Export types from courseService
export type {
  Course,
  Enrollment
} from './courseService';

// Export types from assignmentService
export type {
  Assignment,
  Submission
} from './assignmentService';

// Export types from userService
export type {
  UserProfile,
  UpdateProfileData
} from './userService';

// Export types from messageService
export type {
  Message,
  Conversation
} from './messageService';
