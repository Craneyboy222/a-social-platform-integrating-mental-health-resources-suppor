import { useCallback } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

export const useApi = () => {
  const apiRequest = useCallback(async (url: string, options?: AxiosRequestConfig) => {
    try {
      const response = await axios(url, options);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'API request failed');
    }
  }, []);

  return {
    get: (url: string, config?: AxiosRequestConfig) => apiRequest(url, { ...config, method: 'GET' }),
    post: (url: string, data?: any, config?: AxiosRequestConfig) => apiRequest(url, { ...config, data, method: 'POST' }),
    put: (url: string, data?: any, config?: AxiosRequestConfig) => apiRequest(url, { ...config, data, method: 'PUT' }),
    delete: (url: string, config?: AxiosRequestConfig) => apiRequest(url, { ...config, method: 'DELETE' }),
  };
};