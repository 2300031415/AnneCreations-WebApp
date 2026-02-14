/**
 * Application-wide constants
 * Extracted to avoid circular dependencies
 */
import Constants from 'expo-constants';

export const API_URL = Constants?.expoConfig?.extra?.API_URL;
export const SECRET_KEY = '3d84c25d2f928d9bea4e73e8354073e7';

// Development Credentials
export const TEST_CREDENTIALS = {
    email: 'admin_custom@annecreations.com',
    password: 'admin@123'
};

