import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { MenuItem } from '@wujie-main/types';

export const usePermissionStore = defineStore('permission', () => {
  /** 菜单列表 */
  const menuList = ref<MenuItem[]>([]);
  /** 是否已加载动态路由 */
  const isDynamicRouteLoaded = ref(false);

  function setMenuList(menus: MenuItem[]) {
    menuList.value = menus;
    isDynamicRouteLoaded.value = true;
  }

  function reset() {
    menuList.value = [];
    isDynamicRouteLoaded.value = false;
  }

  return {
    menuList,
    isDynamicRouteLoaded,
    setMenuList,
    reset,
  };
});
