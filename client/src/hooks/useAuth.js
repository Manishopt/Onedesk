import { useState } from 'react';
import api from '../services/api';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateProfile = async (profileData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.put('/auth/update', profileData);

      if (response.data.success) {
        // Update localStorage with new user data
        if (response.data.user) {
          localStorage.setItem('user', JSON.stringify(response.data.user));
        }

        return {
          success: true,
          user: response.data.user,
          message: response.data.msg || 'Profile updated successfully!',
        };
      } else {
        return {
          success: false,
          message: response.data.msg || 'Failed to update profile.',
        };
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      const errorMessage = error.response?.data?.msg || 'Failed to update profile. Please try again.';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  const getCurrentUser = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get('/auth/me');

      if (response.data.success) {
        // Update localStorage with fresh user data
        localStorage.setItem('user', JSON.stringify(response.data.user));

        return {
          success: true,
          user: response.data.user,
        };
      } else {
        return {
          success: false,
          message: response.data.msg || 'Failed to fetch user data.',
        };
      }
    } catch (error) {
      console.error('Error fetching current user:', error);
      const errorMessage = error.response?.data?.msg || 'Failed to fetch user data.';
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  return {
    updateProfile,
    getCurrentUser,
    loading,
    error,
  };
};

export default useAuth;
