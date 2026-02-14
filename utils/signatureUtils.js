/**
 * Request Signature Utilities (React Native + Expo)
 * HMAC-based authentication using crypto-js
 */

import CryptoJS from 'crypto-js';

/**
 * Create payload string from request data
 * Consistent format for signature generation
 *
 * @param {Record<string, any>} data - Request body data
 * @returns {string} Serialized payload string (e.g., "key1=value1&key2=value2")
 */
export const createPayload = (data) => {
  if (!data || typeof data !== 'object') return '';

  // Sort keys for consistent ordering
  const sortedKeys = Object.keys(data).sort();
  const parts = sortedKeys.map((key) => `${key}=${data[key]}`);
  return parts.join('&');
};

/**
 * Generate HMAC SHA256 signature
 *
 * @param {string} payload - Payload string to sign
 * @param {string} secretKey - Secret key for HMAC
 * @returns {string} Hex-encoded signature
 */
export const generateSignature = (payload, secretKey) => {
  const hash = CryptoJS.HmacSHA256(payload, secretKey);
  return CryptoJS.enc.Hex.stringify(hash);
};

/**
 * Generate signature for OTP requests with timestamp validation
 *
 * @param {Record<string, any>} data - Request body data
 * @param {string} secretKey - Secret key
 * @param {number} [timestamp] - Optional timestamp (defaults to current time)
 * @returns {string} HMAC SHA256 signature
 *
 * @example
 * const data = { mobile: '+1234567890' };
 * const secretKey = process.env.EXPO_PUBLIC_OTP_SECRET_KEY;
 * const signature = generateOTPSignature(data, secretKey);
 * // Use signature in X-Signature header
 */
export const generateOTPSignature = (data, secretKey, timestamp) => {
  const ts = timestamp || Date.now();
  const payload = createPayload({ ...data, timestamp: ts });
  return generateSignature(payload, secretKey);
};

export default {
  createPayload,
  generateSignature,
  generateOTPSignature,
};
