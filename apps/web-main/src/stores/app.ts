import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAppStore = defineStore('app', () => {
  /** 主题模式 */
  const theme = ref<'light' | 'dark'>('light');
  /** 侧边栏是否折叠 */
  const sidebarCollapsed = ref(false);
  /** 是否显示标签页 */
  const showTabs = ref(true);
  /** 是否显示面包屑 */
  const showBreadcrumb = ref(true);
  /** 布局设置抽屉可见 */
  const settingDrawerVisible = ref(false);

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme.value);
  }

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value;
  }

  return {
    theme,
    sidebarCollapsed,
    showTabs,
    showBreadcrumb,
    settingDrawerVisible,
    toggleTheme,
    toggleSidebar,
  };
});
