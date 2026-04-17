import { useState, useEffect } from 'react';
import { authService, type User, type LoginCredentials, type RegisterData } from '../services';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check authentication status on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (authService.isAuthenticated()) {
          const storedUser = authService.getStoredUser();
          if (storedUser) {
            setUser(storedUser);
          } else {
            // Verify token with server
            const response = await authService.getCurrentUser();
            if (response.success && response.data) {
              setUser(response.data);
              authService.storeUserData(response.data, localStorage.getItem('token') || '');
            }
          }
        }
      } catch (err: any) {
        setError(err.error || 'Authentication failed');
        authService.logout();
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await authService.login(credentials);
      if (response.success && response.data) {
        setUser(response.data.user);
        authService.storeUserData(response.data.user, response.data.token);
        return { success: true };
      } else {
        throw new Error(response.error || 'Login failed');
      }
    } catch (err: any) {
      const errorMessage = err.error || 'Login failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: RegisterData) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await authService.register(userData);
      if (response.success && response.data) {
        setUser(response.data.user);
        authService.storeUserData(response.data.user, response.data.token);
        return { success: true };
      } else {
        throw new Error(response.error || 'Registration failed');
      }
    } catch (err: any) {
      const errorMessage = err.error || 'Registration failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setError(null);
    authService.logout();
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    authService.storeUserData(updatedUser, localStorage.getItem('token') || '');
  };

  return {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateUser
  };
};

export default useAuth;
