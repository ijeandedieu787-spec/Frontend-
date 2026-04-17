import { apiGet, apiPut, apiDelete, ApiResponse } from './api';
import api from './api';

// Types
export interface User {
  id: number;
  username: string;
  email: string;
  role: 'student' | 'admin' | 'faculty';
  firstName: string;
  lastName: string;
  department?: string;
  year?: number;
  bio?: string;
  profile?: UserProfile;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: number;
  userId: number;
  bio?: string;
  avatar?: string;
  phone?: string;
  address?: string;
  dateOfBirth?: string;
  emergencyContact?: string;
  education?: string;
  experience?: string;
  skills?: string[];
}

export interface UpdateProfileData {
  firstName?: string;
  lastName?: string;
  email?: string;
  bio?: string;
  phone?: string;
  address?: string;
  dateOfBirth?: string;
  emergencyContact?: string;
  education?: string;
  experience?: string;
  skills?: string[];
}

// User Service
export const userService = {
  // Get user by ID
  getUserById: async (userId: number): Promise<ApiResponse<User>> => {
    try {
      const response = await apiGet<User>(`/users/${userId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch user' };
    }
  },

  // Get current user profile
  getCurrentUserProfile: async (): Promise<ApiResponse<User>> => {
    try {
      const response = await apiGet<User>('/users/profile');
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch user profile' };
    }
  },

  // Update user profile
  updateProfile: async (profileData: UpdateProfileData): Promise<ApiResponse<User>> => {
    try {
      const response = await apiPut<User>('/users/profile', profileData);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to update profile' };
    }
  },

  // Update user avatar
  updateAvatar: async (avatarFile: File): Promise<ApiResponse<{ avatar: string }>> => {
    try {
      const formData = new FormData();
      formData.append('avatar', avatarFile);
      
      const response = await api.put('/users/avatar', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to update avatar' };
    }
  },

  // Get all users (admin only)
  getAllUsers: async (): Promise<ApiResponse<User[]>> => {
    try {
      const response = await apiGet<User[]>('/users');
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch users' };
    }
  },

  // Get users by role (admin/instructor only)
  getUsersByRole: async (role: 'student' | 'admin' | 'faculty'): Promise<ApiResponse<User[]>> => {
    try {
      const response = await apiGet<User[]>(`/users/role/${role}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to fetch users by role' };
    }
  },

  // Update user role (admin only)
  updateUserRole: async (userId: number, role: 'student' | 'admin' | 'faculty'): Promise<ApiResponse<User>> => {
    try {
      const response = await apiPut<User>(`/users/${userId}/role`, { role });
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to update user role' };
    }
  },

  // Delete user (admin only)
  deleteUser: async (userId: number): Promise<ApiResponse<void>> => {
    try {
      const response = await apiDelete<void>(`/users/${userId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to delete user' };
    }
  },

  // Search users
  searchUsers: async (query: string): Promise<ApiResponse<User[]>> => {
    try {
      const response = await apiGet<User[]>(`/users/search?q=${encodeURIComponent(query)}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to search users' };
    }
  },

  // Change password
  changePassword: async (passwordData: { currentPassword: string; newPassword: string }): Promise<ApiResponse<void>> => {
    try {
      const response = await apiPut<void>('/users/change-password', passwordData);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to change password' };
    }
  }
};

export default userService;
