import { apiGet, apiPost, apiPut, apiDelete, ApiResponse } from './api';

// Types
export interface Assignment {
  id: number;
  title: string;
  description: string;
  courseId: number;
  course?: Course;
  instructorId: number;
  instructor?: User;
  dueDate: string;
  maxPoints: number;
  type: 'programming' | 'written' | 'lab' | 'project' | 'quiz' | 'exam';
  instructions: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Course {
  id: number;
  title: string;
  code: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  role: 'student' | 'admin' | 'faculty';
  firstName: string;
  lastName: string;
}

export interface Submission {
  id: number;
  assignmentId: number;
  studentId: number;
  student?: User;
  content: string;
  attachments?: string[];
  score?: number;
  feedback?: string;
  submittedAt: string;
  gradedAt?: string;
  status: 'draft' | 'submitted' | 'graded' | 'late';
}

// Assignment Service
export const assignmentService = {
  // Get all assignments
  getAllAssignments: async (): Promise<ApiResponse<Assignment[]>> => {
    try {
      const response = await apiGet<Assignment[]>('/assignments');
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch assignments' };
    }
  },

  // Get assignment by ID
  getAssignmentById: async (assignmentId: number): Promise<ApiResponse<Assignment>> => {
    try {
      const response = await apiGet<Assignment>(`/assignments/${assignmentId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch assignment' };
    }
  },

  // Get assignments by course
  getAssignmentsByCourse: async (courseId: number): Promise<ApiResponse<Assignment[]>> => {
    try {
      const response = await apiGet<Assignment[]>(`/assignments/course/${courseId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch course assignments' };
    }
  },

  // Create new assignment (instructor only)
  createAssignment: async (assignmentData: Partial<Assignment>): Promise<ApiResponse<Assignment>> => {
    try {
      const response = await apiPost<Assignment>('/assignments', assignmentData);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to create assignment' };
    }
  },

  // Update assignment (instructor only)
  updateAssignment: async (assignmentId: number, assignmentData: Partial<Assignment>): Promise<ApiResponse<Assignment>> => {
    try {
      const response = await apiPut<Assignment>(`/assignments/${assignmentId}`, assignmentData);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to update assignment' };
    }
  },

  // Delete assignment (instructor only)
  deleteAssignment: async (assignmentId: number): Promise<ApiResponse<void>> => {
    try {
      const response = await apiDelete<void>(`/assignments/${assignmentId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to delete assignment' };
    }
  },

  // Submit assignment
  submitAssignment: async (assignmentId: number, submissionData: Partial<Submission>): Promise<ApiResponse<Submission>> => {
    try {
      const response = await apiPost<Submission>(`/assignments/${assignmentId}/submit`, submissionData);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to submit assignment' };
    }
  },

  // Get submissions for assignment
  getAssignmentSubmissions: async (assignmentId: number): Promise<ApiResponse<Submission[]>> => {
    try {
      const response = await apiGet<Submission[]>(`/assignments/${assignmentId}/submissions`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch assignment submissions' };
    }
  },

  // Grade submission
  gradeSubmission: async (submissionId: number, gradeData: { score: number; feedback?: string }): Promise<ApiResponse<Submission>> => {
    try {
      const response = await apiPut<Submission>(`/assignments/submissions/${submissionId}/grade`, gradeData);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to grade submission' };
    }
  },

  // Get student submissions
  getStudentSubmissions: async (): Promise<ApiResponse<Submission[]>> => {
    try {
      const response = await apiGet<Submission[]>('/assignments/submissions/student');
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch student submissions' };
    }
  },

  // Get submission by ID
  getSubmissionById: async (submissionId: number): Promise<ApiResponse<Submission>> => {
    try {
      const response = await apiGet<Submission>(`/assignments/submissions/${submissionId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch submission' };
    }
  }
};

export default assignmentService;
