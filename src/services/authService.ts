import { apiPost, apiGet } from './api';

// Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: 'student' | 'faculty' | 'school' | 'company';
  phone?: string;
  
  // Student specific
  studentId?: string;
  department?: string;
  yearOfStudy?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
  };
  emergencyContact?: {
    name?: string;
    relationship?: string;
    phone?: string;
    email?: string;
  };
  
  // Faculty specific
  rank?: string;
  specialization?: string;
  officeLocation?: string;
  education?: Array<{
    degree: string;
    institution: string;
    field: string;
    year: number;
  }>;
  researchInterests?: string[];
  
  // School specific
  schoolName?: string;
  schoolType?: string;
  accreditation?: string;
  website?: string;
  principal?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  
  // Company specific
  companyName?: string;
  industry?: string;
  companySize?: string;
  description?: string;
  hrContact?: {
    name?: string;
    title?: string;
    email?: string;
    phone?: string;
  };
}

export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: 'student' | 'faculty' | 'school' | 'company' | 'admin';
  profilePicture?: string;
  bio?: string;
  isEmailVerified: boolean;
  isProfileComplete: boolean;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  profile?: any; // Role-specific profile data
  token: string;
}

// Authentication Service
export const authService = {
  // Login user
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
      const response = await apiPost<AuthResponse>('/auth/login', credentials);
      
      // Store token and user data on successful login
      if (response.data.success && response.data.data) {
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
        return response.data.data;
      } else {
        throw new Error(response.data.error || 'Login failed');
      }
    } catch (error: any) {
      throw error.response?.data || { error: 'Login failed' };
    }
  },

  // Register user
  register: async (userData: RegisterData): Promise<AuthResponse> => {
    try {
      const response = await apiPost<AuthResponse>('/auth/register', userData);
      
      // Store token and user data on successful registration
      if (response.data.success && response.data.data) {
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
        return response.data.data;
      } else {
        throw new Error(response.data.error || 'Registration failed');
      }
    } catch (error: any) {
      throw error.response?.data || { error: 'Registration failed' };
    }
  },

  // Get current user
  getCurrentUser: async (): Promise<{ user: User; profile?: any }> => {
    try {
      const response = await apiGet<{ user: User; profile?: any }>('/auth/me');
      
      if (response.data.success && response.data.data) {
        // Update stored user data
        localStorage.setItem('user', JSON.stringify(response.data.data.user));
        return response.data.data;
      } else {
        throw new Error(response.data.error || 'Failed to get user data');
      }
    } catch (error: any) {
      throw error.response?.data || { error: 'Failed to get user data' };
    }
  },

  // Logout user
  logout: async (): Promise<void> => {
    try {
      // Call backend logout endpoint
      await apiPost('/auth/logout', {});
    } catch (error) {
      // Continue with local logout even if backend call fails
      console.error('Backend logout failed:', error);
    } finally {
      // Clear local storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('token');
    return !!token;
  },

  // Get stored user data
  getStoredUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // Store user data
  storeUserData: (user: User, token: string): void => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  },

  // Get token for API requests
  getToken: (): string | null => {
    return localStorage.getItem('token');
  }
};

export default authService;
