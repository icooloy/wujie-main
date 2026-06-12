import { bus } from 'wujie';
import type { BusEventMap } from '@wujie-main/types';

type BusEventName = keyof BusEventMap;

/**
 * 类型安全的事件总线封装
 * 基于 wujie 的 bus 实现
 */
export const microBus = {
  /** 监听事件 */
  on<K extends BusEventName>(
    event: K,
    callback: (data: BusEventMap[K]) => void,
  ): void {
    bus.$on(event, (data: unknown) => {
      callback(data as BusEventMap[K]);
    });
  },

  /** 触发事件 */
  emit<K extends BusEventName>(event: K, data: BusEventMap[K]): void {
    bus.$emit(event, data);
  },

  /** 移除事件监听 */
  off<K extends BusEventName>(
    event: K,
    callback?: (data: BusEventMap[K]) => void,
  ): void {
    bus.$off(
      event,
      callback as ((...args: unknown[]) => void) | undefined,
    );
  },
};

/** 注册主应用全局事件监听 */
export function setupBusListeners(): void {
  // 监听子应用就绪事件
  microBus.on('sub-app:ready', ({ name }) => {
    console.log(`[wujie] 子应用 ${name} 已就绪`);
  });
}
