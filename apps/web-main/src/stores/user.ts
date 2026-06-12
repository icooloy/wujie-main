import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { UserInfo } from '@wujie-main/types';
import { setToken, clearToken } from '@wujie-main/http';

export const useUserStore = defineStore('user', () => {
  const userInfo = ref<UserInfo | null>(null);
  const token = ref<string>('');
  const roles = ref<string[]>([]);
  const permissions = ref<string[]>([]);

  function setUserInfo(info: UserInfo) {
    userInfo.value = info;
    roles.value = info.roles || [];
    permissions.value = info.permissions || [];
  }

  function setAccessToken(accessToken: string) {
    token.value = accessToken;
    setToken(accessToken);
  }

  function logout() {
    userInfo.value = null;
    token.value = '';
    roles.value = [];
    permissions.value = [];
    clearToken();
  }

  function hasPermission(permission: string): boolean {
    return permissions.value.includes(permission);
  }

  function hasRole(role: string): boolean {
    return roles.value.includes(role);
  }

  return {
    userInfo,
    token,
    roles,
    permissions,
    setUserInfo,
    setAccessToken,
    logout,
    hasPermission,
    hasRole,
  };
});
