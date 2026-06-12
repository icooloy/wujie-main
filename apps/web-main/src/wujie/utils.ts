import { bus } from 'wujie';
import { subApps } from './apps';

/**
 * 沙箱缓存清理工具
 * 基于 wujie iframe 沙箱机制，清除指定/全部子应用缓存
 */

interface HTMLIframeElementWithContentWindow extends HTMLIFrameElement {
  contentWindow: Window;
}

/** 清除指定子应用的沙箱缓存 */
export function refreshApp(name: string): void {
  const iframe = document.querySelector(
    `iframe[name="${name}"]`,
  ) as HTMLIframeElementWithContentWindow | null;
  if (iframe?.contentWindow) {
    // 通知子应用重新加载
    bus.$emit(`refresh:${name}`);
  }
  console.log(`[wujie] 已刷新子应用: ${name}`);
}

/** 清除所有子应用的沙箱缓存 */
export function refreshAllApp(): void {
  subApps.forEach((app) => {
    refreshApp(app.name);
  });
  console.log('[wujie] 已刷新所有子应用');
}

/** 销毁指定子应用实例 */
export function destroyApp(name: string): void {
  try {
    // wujie destroyApp 在 wujie-vue3 中导出
    const iframe = document.querySelector(
      `iframe[name="${name}"]`,
    ) as HTMLIFrameElementWithContentWindow | null;
    if (iframe) {
      iframe.parentNode?.removeChild(iframe);
    }
    console.log(`[wujie] 已销毁子应用: ${name}`);
  } catch (e) {
    console.error(`[wujie] 销毁子应用失败: ${name}`, e);
  }
}
