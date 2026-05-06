import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * AuthContext - Global Authentication State Management
 * 
 * Provides authentication state and methods to all components.
 * Wraps the useAuth hook logic in a Context Provider.
 * 
 * Usage:
 * import { useAuth } from './context/AuthContext';
 * const { user, login, logout } = useAuth();
 */

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  
  // State
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize - Check for existing session
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('authToken');
      const userData = localStorage.getItem('userData');

      if (token && userData) {
        // Validate token (in real app, call API to verify)
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
      }
    } catch (err) {
      console.error('Auth initialization error:', err);
      clearAuthData();
    } finally {
      setIsLoading(false);
    }
  };

  // Login
  const login = useCallback(async (credentials) => {
    try {
      setIsLoading(true);
      setError(null);

      // Call auth service (replace with real API)
      const response = await mockLoginAPI(credentials);

      if (response.success) {
        const { user, token } = response.data;
        
        // Store auth data
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(user));
        
        setUser(user);
        setIsAuthenticated(true);
        
        return { success: true };
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Logout
  const logout = useCallback(() => {
    clearAuthData();
    navigate('/auth/login');
  }, [navigate]);

  // Sign Up
  const signup = useCallback(async (userData) => {
    try {
      setIsLoading(true);
      setError(null);

      // Call auth service (replace with real API)
      const response = await mockSignupAPI(userData);

      if (response.success) {
        const { user, token } = response.data;
        
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(user));
        
        setUser(user);
        setIsAuthenticated(true);
        
        return { success: true };
      } else {
        throw new Error(response.message || 'Signup failed');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Forgot Password
  const forgotPassword = useCallback(async (email) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await mockForgotPasswordAPI(email);

      if (response.success) {
        return { success: true, message: 'Reset link sent to your email' };
      } else {
        throw new Error(response.message || 'Failed to send reset link');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Reset Password
  const resetPassword = useCallback(async (token, newPassword) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await mockResetPasswordAPI(token, newPassword);

      if (response.success) {
        return { success: true, message: 'Password reset successful' };
      } else {
        throw new Error(response.message || 'Password reset failed');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Update User Profile
  const updateProfile = useCallback(async (updates) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await mockUpdateProfileAPI(updates);

      if (response.success) {
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        localStorage.setItem('userData', JSON.stringify(updatedUser));
        
        return { success: true };
      } else {
        throw new Error(response.message || 'Profile update failed');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  // Check Permission
  const hasPermission = useCallback((permission) => {
    if (!user || !user.permissions) return false;
    return user.permissions.includes(permission) || user.permissions.includes('all');
  }, [user]);

  // Check Role
  const hasRole = useCallback((role) => {
    if (!user) return false;
    return user.role === role;
  }, [user]);

  // Clear Auth Data
  const clearAuthData = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setUser(null);
    setIsAuthenticated(false);
    setError(null);
  };

  const value = {
    // State
    user,
    isAuthenticated,
    isLoading,
    error,

    // Methods
    login,
    logout,
    signup,
    forgotPassword,
    resetPassword,
    updateProfile,
    hasPermission,
    hasRole,

    // Computed
    isAdmin: user?.role === 'admin',
    isManager: user?.role === 'manager',
    isRecruiter: user?.role === 'recruiter',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// ============================================
// Mock API Functions (Replace with real API)
// ============================================

const mockLoginAPI = async (credentials) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (credentials.email === 'admin@company.com' && credentials.password === 'password') {
        resolve({
          success: true,
          data: {
            user: {
              id: 1,
              name: 'John Smith',
              email: 'admin@company.com',
              role: 'admin',
              avatar: 'JS',
              company: 'TechCorp Solutions',
              permissions: ['all'],
            },
            token: 'mock_jwt_token_' + Date.now(),
          },
        });
      } else {
        resolve({
          success: false,
          message: 'Invalid credentials',
        });
      }
    }, 1000);
  });
};

const mockSignupAPI = async (userData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: {
          user: {
            id: Date.now(),
            name: `${userData.firstName} ${userData.lastName}`,
            email: userData.email,
            role: 'recruiter',
            avatar: `${userData.firstName[0]}${userData.lastName[0]}`,
            company: userData.companyName,
            permissions: ['postJobs', 'manageApplications'],
          },
          token: 'mock_jwt_token_' + Date.now(),
        },
      });
    }, 1500);
  });
};

const mockForgotPasswordAPI = async (email) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 1000);
  });
};

const mockResetPasswordAPI = async (token, newPassword) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 1000);
  });
};

const mockUpdateProfileAPI = async (updates) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 1000);
  });
};

export default AuthContext;