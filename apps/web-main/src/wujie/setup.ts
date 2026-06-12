import { preloadApp } from 'wujie';
import { getPreloadApps } from './apps';
import { setupBusListeners } from './bus';

/**
 * 初始化 wujie 微前端
 * 应在主应用 main.ts 中尽早调用
 */
export function setupWujie(): void {
  // 注册全局事件监听
  setupBusListeners();

  // 预加载子应用
  const preloadApps = getPreloadApps();
  preloadApps.forEach((app) => {
    preloadApp({
      name: app.name,
      url: app.url,
      exec: app.exec ?? true,
    });
    console.log(`[wujie] 预加载子应用: ${app.name} -> ${app.url}`);
  });

  console.log(`[wujie] 微前端初始化完成，共注册 ${preloadApps.length} 个预加载应用`);
}
