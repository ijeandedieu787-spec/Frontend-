import { apiGet, apiPost, apiPut, apiDelete, ApiResponse } from './api';

// Types
export interface Course {
  id: number;
  title: string;
  description: string;
  instructorId: number;
  instructor?: User;
  code: string;
  department: string;
  credits: number;
  scheduleDays: string[];
  scheduleTime: string;
  scheduleRoom: string;
  isActive: boolean;
  currentEnrolled?: number;
  maxStudents?: number;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  role: 'student' | 'admin' | 'faculty';
  firstName: string;
  lastName: string;
}

export interface Enrollment {
  id: number;
  courseId: number;
  studentId: number;
  course?: Course;
  student?: User;
  enrolledAt: string;
  grade?: string;
}

// Course Service
export const courseService = {
  // Get all courses
  getAllCourses: async (): Promise<ApiResponse<Course[]>> => {
    try {
      const response = await apiGet<Course[]>('/courses');
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch courses' };
    }
  },

  // Get course by ID
  getCourseById: async (courseId: number): Promise<ApiResponse<Course>> => {
    try {
      const response = await apiGet<Course>(`/courses/${courseId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch course' };
    }
  },

  // Create new course (instructor/admin only)
  createCourse: async (courseData: Partial<Course>): Promise<ApiResponse<Course>> => {
    try {
      const response = await apiPost<Course>('/courses', courseData);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to create course' };
    }
  },

  // Update course (instructor/admin only)
  updateCourse: async (courseId: number, courseData: Partial<Course>): Promise<ApiResponse<Course>> => {
    try {
      const response = await apiPut<Course>(`/courses/${courseId}`, courseData);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to update course' };
    }
  },

  // Delete course (admin only)
  deleteCourse: async (courseId: number): Promise<ApiResponse<void>> => {
    try {
      const response = await apiDelete<void>(`/courses/${courseId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to delete course' };
    }
  },

  // Enroll in course
  enrollInCourse: async (courseId: number): Promise<ApiResponse<Enrollment>> => {
    try {
      const response = await apiPost<Enrollment>(`/courses/${courseId}/enroll`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to enroll in course' };
    }
  },

  // Unenroll from course
  unenrollFromCourse: async (courseId: number): Promise<ApiResponse<void>> => {
    try {
      const response = await apiDelete<void>(`/courses/${courseId}/enroll`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to unenroll from course' };
    }
  },

  // Get enrolled courses for current user
  getEnrolledCourses: async (): Promise<ApiResponse<Course[]>> => {
    try {
      const response = await apiGet<Course[]>('/courses/enrolled');
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch enrolled courses' };
    }
  },

  // Get instructor courses
  getInstructorCourses: async (): Promise<ApiResponse<Course[]>> => {
    try {
      const response = await apiGet<Course[]>('/courses/instructor');
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch instructor courses' };
    }
  },

  // Get course enrollments
  getCourseEnrollments: async (courseId: number): Promise<ApiResponse<Enrollment[]>> => {
    try {
      const response = await apiGet<Enrollment[]>(`/courses/${courseId}/enrollments`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch course enrollments' };
    }
  }
};

export default courseService;
