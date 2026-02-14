import axiosClient from './axiosInstance';
import { setupInterceptors } from './setupreceptors';

setupInterceptors();

export default axiosClient;
