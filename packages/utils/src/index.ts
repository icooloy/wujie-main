/** 判断是否在浏览器环境 */
export const isBrowser = typeof window !== 'undefined';

/** 生成唯一 ID */
export function genId(prefix = 'wujie'): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

/** 深拷贝 */
export function deepClone<T>(obj: T): T {
  return structuredClone(obj);
}

/** 防抖 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay = 300,
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | null = null;
  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/** 节流 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  fn: T,
  interval = 300,
): (...args: Parameters<T>) => void {
  let last = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - last >= interval) {
      last = now;
      fn(...args);
    }
  };
}

/** 从 URL 中解析查询参数 */
export function parseQuery(url: string): Record<string, string> {
  const search = url.split('?')[1] || '';
  return Object.fromEntries(new URLSearchParams(search).entries());
}

/** 类名合并（简化版 clsx） */
export function clsx(...args: (string | undefined | null | false)[]): string {
  return args.filter(Boolean).join(' ');
}
