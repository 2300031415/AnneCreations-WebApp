import AsyncStorage from '@react-native-async-storage/async-storage';
import { resetToScreen } from './NavigationService';

/**
 * Cached lazy-loaders to avoid circular dependencies
 * Loads once on first access, then reuses the cached reference
 */
let authStoreCache = null;
let resetStoresCache = null;

const getAuthStore = async () => {
  if (!authStoreCache) {
    const module = await import('../store/authStore');
    authStoreCache = module.useAuthStore;
  }
  return authStoreCache;
};

const getResetStores = async () => {
  if (!resetStoresCache) {
    const module = await import('../utils/resetStores');
    resetStoresCache = module.resetAllStores;
  }
  return resetStoresCache;
};

/**
 * Token helper functions
 */
export const getAccessToken = async () => {
  const authStore = await getAuthStore();
  return authStore.getState().accessToken;
};

export const getRefreshToken = async () => {
  const authStore = await getAuthStore();
  return authStore.getState().refreshToken;
};

export const updateAccessToken = async (newToken) => {
  const authStore = await getAuthStore();
  authStore.getState().setAccessToken(newToken);
  await AsyncStorage.setItem('accessToken', newToken);
};

export const updateRefreshToken = async (newToken) => {
  const authStore = await getAuthStore();
  authStore.getState().setRefreshToken(newToken);
  await AsyncStorage.setItem('refreshToken', newToken);
};

/**
 * Complete logout flow
 */
export const logout = async () => {
  try {
    // 1. Clear AsyncStorage tokens
    await AsyncStorage.multiRemove(['accessToken', 'refreshToken']);

    // 2. Reset auth store
    const authStore = await getAuthStore();
    await authStore.getState().logout();
    
    // 3. Reset all other stores
    const resetAllStores = await getResetStores();
    resetAllStores();
    
    // 4. Navigate
    resetToScreen('Tabs');
    
    console.log('✅ Logout completed successfully');
  } catch (error) {
    console.error('❌ Logout error:', error);
    resetToScreen('Tabs');
  }
};
