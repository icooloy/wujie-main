/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<
    Record<string, unknown>,
    Record<string, unknown>,
    unknown
  >;
  export default component;
}

interface ImportMetaEnv {
  readonly VITE_GLOB_APP_TITLE: string;
  readonly VITE_GLOB_API_URL: string;
  readonly VITE_SUB_APP_EXAMPLE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module 'wujie' {
  export const bus: {
    $on: (name: string, callback: (...args: unknown[]) => void) => void;
    $emit: (name: string, ...args: unknown[]) => void;
    $off: (name: string, callback?: (...args: unknown[]) => void) => void;
  };
  export function preloadApp(options: {
    name: string;
    url: string;
    exec?: boolean;
  }): void;
  export function startApp(options: {
    name: string;
    url: string;
    alive?: boolean;
    props?: Record<string, unknown>;
    exec?: boolean;
  }): Promise<void>;
  export function destroyApp(name: string): void;
  export function setupApp(options: {
    name: string;
    url: string;
    exec?: boolean;
    alive?: boolean;
    props?: Record<string, unknown>;
    deprecated?: HTMLElement;
    fiber?: boolean;
    degrade?: boolean;
    [key: string]: unknown;
  }): void;
}

declare module 'wujie-vue3' {
  import type { DefineComponent } from 'vue';
  const WujieVue: DefineComponent<{
    width?: string;
    height?: string;
    name: string;
    url: string;
    alive?: boolean;
    props?: Record<string, unknown>;
    sync?: boolean;
    prefix?: Record<string, unknown>;
    degrade?: boolean;
    execute?: boolean;
    lib?: string;
    fiber?: boolean;
    degradeAttrs?: Record<string, unknown>;
  }>;
  export default WujieVue;
}
