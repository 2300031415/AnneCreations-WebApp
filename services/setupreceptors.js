import axios from 'axios';
import axiosClient from './axiosInstance';
import {
  getAccessToken,
  getRefreshToken,
  updateAccessToken,
  updateRefreshToken,
  logout,
} from './authHelpers';
import {
  processQueue,
  addToQueue,
  getIsRefreshing,
  setIsRefreshing,
} from './Tokerefreshqueue';
import { API_URL } from '../config/constants';
import {getCurrentRoute} from './NavigationService'
export const setupInterceptors = () => {
  // --- Request interceptor ---
  axiosClient.interceptors.request.use(
    async (config) => {
      try {
        // Attach access token
        const token = await getAccessToken();
        if (token) config.headers.Authorization = `Bearer ${token}`;

        // Attach referral code from Zustand store
        const referralCode =getCurrentRoute();
        
if (referralCode) {
    // Convert params to string if it exists
    const paramsString = referralCode.params ? JSON.stringify(referralCode.params) : '';
    
    // Combine name and params into a single string
    const referralString = paramsString 
        ? `${referralCode.name || ''}-${paramsString}` 
        : referralCode.name || '';
   
    // Send in header
    config.headers['x-ui-referrer'] = referralString;

   
}


        return config;
      } catch (error) {
        console.error('Request interceptor error:', error);
        return Promise.reject(error);
      }
    },
    (error) => Promise.reject(error)
  );

  // --- Response interceptor ---
  axiosClient.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      const storedRefreshToken = await getRefreshToken();

      // Handle 401/403 with refresh token
      if (
        (error.response?.status === 401 || error.response?.status === 403) &&
        storedRefreshToken
      ) {
        if (originalRequest._retry) {
          await logout();
          return Promise.reject(error);
        }

        if (getIsRefreshing()) {
          // Queue request while refresh in progress
          return addToQueue().then((token) => {
            if (!token) return Promise.reject(error);
            originalRequest._retry = true;
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return axiosClient(originalRequest);
          });
        }

        // Refresh token flow
        originalRequest._retry = true;
        setIsRefreshing(true);

        try {
          const res = await axios.post(`${API_URL}/api/customers/refresh-token`, {
            refreshToken: storedRefreshToken,
          });

          const { accessToken, refreshToken: newRefreshToken } = res.data;

          if (!accessToken) throw new Error('No access token returned from refresh API');

          await updateAccessToken(accessToken);
          if (newRefreshToken) await updateRefreshToken(newRefreshToken);

          processQueue(null, accessToken);

          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return axiosClient(originalRequest);
        } catch (err) {
          console.error('Token refresh failed', err);
          processQueue(err, null);
          await logout();
          return Promise.reject(err);
        } finally {
          setIsRefreshing(false);
        }
      }

      return Promise.reject(error);
    }
  );
};
