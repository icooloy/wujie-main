import type { RouteRecordRaw } from 'vue-router';

/** 布局路由（需要认证 + 使用 Admin 布局） */
export const layoutRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/layouts/AdminLayout.vue'),
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/views/home/index.vue'),
        meta: { title: '首页', icon: 'home' },
      },
    ],
  },
];

/** 微前端路由 — 两种路径模式 */
export const microRoutes: RouteRecordRaw[] = [
  {
    // /micro/sub-app-example（无子路径）
    path: '/micro/:subAppName',
    name: 'MicroAppRoot',
    component: () => import('@/layouts/AdminLayout.vue'),
    children: [
      {
        path: '',
        name: 'MicroAppRootView',
        component: () => import('@/wujie/components/MicroApp.vue'),
        meta: { title: '子应用', keepAlive: true },
      },
    ],
  },
  {
    // /micro/sub-app-example/some/page（有子路径）
    path: '/micro/:subAppName/:pathMatch(.*)*',
    name: 'MicroAppSub',
    component: () => import('@/layouts/AdminLayout.vue'),
    children: [
      {
        path: '',
        name: 'MicroAppSubView',
        component: () => import('@/wujie/components/MicroApp.vue'),
        meta: { title: '子应用', keepAlive: true },
      },
    ],
  },
];

/** 静态路由（不需要认证） */
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录', hidden: true },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/404.vue'),
    meta: { title: '404', hidden: true },
  },
];

/** 所有路由 */
export const routes: RouteRecordRaw[] = [
  ...layoutRoutes,
  ...microRoutes,
  ...constantRoutes,
];
