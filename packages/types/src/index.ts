// 全局类型定义

/** 子应用配置 */
export interface SubAppConfig {
  /** 子应用唯一标识 */
  name: string;
  /** 子应用入口 URL */
  url: string;
  /** 是否执行 JS（默认 true） */
  exec?: boolean;
  /** 是否保活 */
  alive?: boolean;
  /** 是否预加载 */
  preload?: boolean;
  /** 是否降级为 iframe（跨域外部站点需设为 true） */
  degrade?: boolean;
  /** 传递给子应用的数据 */
  props?: Record<string, unknown>;
}

/** 子应用状态 */
export type SubAppStatus = 'NOT_LOADED' | 'LOADING' | 'LOADED' | 'ERROR';

/** 用户信息 */
export interface UserInfo {
  id: string;
  username: string;
  avatar?: string;
  roles: string[];
  permissions: string[];
}

/** 登录参数 */
export interface LoginParams {
  username: string;
  password: string;
}

/** 登录结果 */
export interface LoginResult {
  accessToken: string;
  refreshToken?: string;
}

/** API 通用响应 */
export interface ApiResponse<T = unknown> {
  code: number;
  data: T;
  message: string;
}

/** 菜单项 */
export interface MenuItem {
  path: string;
  name: string;
  component?: string;
  redirect?: string;
  meta: MenuMeta;
  children?: MenuItem[];
}

/** 菜单元数据 */
export interface MenuMeta {
  title: string;
  icon?: string;
  hidden?: boolean;
  keepAlive?: boolean;
  order?: number;
  externalLink?: string;
}

/** 主子应用通信事件映射 */
export interface BusEventMap {
  /** Token 刷新事件 */
  'token:refresh': { token: string };
  /** 用户信息更新事件 */
  'user:update': UserInfo;
  /** 主题切换事件 */
  'theme:change': { mode: 'light' | 'dark' };
  /** 子应用就绪事件 */
  'sub-app:ready': { name: string };
}
