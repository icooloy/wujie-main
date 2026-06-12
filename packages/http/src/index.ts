import axios from 'axios';
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import type { ApiResponse } from '@wujie-main/types';

/** 创建 Axios 实例 */
function createHttpInstance(baseConfig: AxiosRequestConfig = {}): AxiosInstance {
  const instance = axios.create({
    timeout: 30_000,
    headers: { 'Content-Type': 'application/json' },
    ...baseConfig,
  });

  // 请求拦截器
  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = getToken();
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error),
  );

  // 响应拦截器
  instance.interceptors.response.use(
    (response: AxiosResponse<ApiResponse>) => {
      const { data } = response;
      if (data.code !== 0 && data.code !== 200) {
        return Promise.reject(new Error(data.message || '请求失败'));
      }
      return response;
    },
    (error) => {
      if (error.response?.status === 401) {
        // Token 过期，跳转登录
        clearToken();
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      }
      return Promise.reject(error);
    },
  );

  return instance;
}

/** Token 存取 */
const TOKEN_KEY = 'wujie_main_token';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

function setToken(token: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TOKEN_KEY, token);
}

function clearToken(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
}

export { createHttpInstance, getToken, setToken, clearToken };
export type { AxiosInstance, AxiosRequestConfig, AxiosResponse };
