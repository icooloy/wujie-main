import type { SubAppConfig } from '@wujie-main/types';

/**
 * 子应用注册表
 * 新增子应用只需在此添加一条记录即可
 */
export const subApps: SubAppConfig[] = [
  {
    name: 'sub-app-example',
    url:
      import.meta.env.VITE_SUB_APP_EXAMPLE_URL || 'http://localhost:5667',
    alive: true,
    preload: true,
  },
  {
    name: 'baidu',
    url: 'https://www.baidu.com',
    alive: false,
    preload: false,
    degrade: true,
  },
  {
    name: '飞企',
    url: 'https://www.flyrise.cn',
    alive: false,
    preload: false,
    degrade: true,
  },
];

/** 根据名称查找子应用配置 */
export function getSubAppConfig(name: string): SubAppConfig | undefined {
  return subApps.find((app) => app.name === name);
}

/** 获取所有需要预加载的子应用 */
export function getPreloadApps(): SubAppConfig[] {
  return subApps.filter((app) => app.preload);
}
