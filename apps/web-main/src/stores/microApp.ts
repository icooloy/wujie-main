import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { SubAppStatus } from '@wujie-main/types';
import { subApps } from '@/wujie/apps';

interface MicroAppState {
  name: string;
  status: SubAppStatus;
  errorMsg?: string;
}

export const useMicroAppStore = defineStore('microApp', () => {
  /** 子应用状态列表 */
  const appStates = ref<Map<string, MicroAppState>>(new Map());

  // 初始化子应用状态
  function initAppStates() {
    subApps.forEach((app) => {
      appStates.value.set(app.name, {
        name: app.name,
        status: 'NOT_LOADED',
      });
    });
  }

  function updateAppStatus(name: string, status: SubAppStatus, errorMsg?: string) {
    const state = appStates.value.get(name);
    if (state) {
      state.status = status;
      state.errorMsg = errorMsg;
    }
  }

  function getAppStatus(name: string): SubAppStatus {
    return appStates.value.get(name)?.status || 'NOT_LOADED';
  }

  return {
    appStates,
    initAppStates,
    updateAppStatus,
    getAppStatus,
  };
});
