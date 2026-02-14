import { useCallback, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';

export const useProfile = () => {
  const { getProfile, clearError, user, error, isLoading } = useAuthStore();

  const fetchProfile = useCallback(async () => {
    clearError();
    const result = await getProfile();

    if (!result?.success) {
      console.error("Profile fetch failed:", result?.error);
    }

    return result;
  }, [getProfile, clearError]);

  // Fetch profile when the hook is first used
  useEffect(() => {
    fetchProfile();
  }, []);

  return {
    profile: user,
    fetchProfile,
    isLoading,
    error,
  };
};
