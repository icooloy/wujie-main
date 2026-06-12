import { createRouter, createWebHistory } from 'vue-router';
import { layoutRoutes, microRoutes, constantRoutes } from './routes';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...layoutRoutes, ...microRoutes, ...constantRoutes],
  scrollBehavior: () => ({ top: 0 }),
});

// 白名单路径（不需要认证）
const WHITE_LIST = ['/login', '/404'];

/** 路由守卫 */
router.beforeEach(async (to, _from, next) => {
  // 设置页面标题
  const title = (to.meta?.title as string) || import.meta.env.VITE_GLOB_APP_TITLE;
  document.title = title;

  // 从 localStorage 获取 token（简单实现，后续接入 store）
  const token = localStorage.getItem('wujie_main_token');

  if (token) {
    if (to.path === '/login') {
      next({ path: '/' });
    } else {
      next();
    }
  } else {
    if (WHITE_LIST.includes(to.path)) {
      next();
    } else {
      next({ path: '/login', query: { redirect: to.fullPath } });
    }
  }
});

export default router;
