import { createHttpInstance } from '@wujie-main/http';
import type { ApiResponse, LoginParams, LoginResult } from '@wujie-main/types';

const request = createHttpInstance({
  baseURL: import.meta.env.VITE_GLOB_API_URL,
});

/** 登录 */
export function loginApi(data: LoginParams) {
  return request.post<ApiResponse<LoginResult>>('/auth/login', data);
}

/** 获取用户信息 */
export function getUserInfoApi() {
  return request.get<ApiResponse>('/auth/userinfo');
}

/** 获取菜单列表 */
export function getMenuListApi() {
  return request.get<ApiResponse>('/auth/menus');
}

/** 登出 */
export function logoutApi() {
  return request.post<ApiResponse>('/auth/logout');
}
