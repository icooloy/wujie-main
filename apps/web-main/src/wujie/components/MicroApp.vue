<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue';
import { useRoute } from 'vue-router';
import WujieVue from 'wujie-vue3';
import { bus } from 'wujie';
import { getSubAppConfig } from '../apps';
import { microBus } from '../bus';

const props = defineProps<{
  /** 子应用名称 */
  name?: string;
  /** 子应用 URL */
  url?: string;
  /** 是否保活 */
  alive?: boolean;
  /** 传递给子应用的数据 */
  appProps?: Record<string, unknown>;
}>();

const route = useRoute();
const loading = ref(true);
const hasError = ref(false);
/** wujie 加载失败后降级为原生 iframe */
const degraded = ref(false);
const errorMsg = ref('');
const loaded = ref(false);
let timeoutHandle: ReturnType<typeof setTimeout> | null = null;

// 从路由参数或 props 解析子应用信息
const appName = computed(() => {
  return props.name || (route.params.subAppName as string) || '';
});

const appConfig = computed(() => {
  if (!appName.value) return null;
  return getSubAppConfig(appName.value);
});

const appUrl = computed(() => {
  if (props.url) return props.url;
  if (!appConfig.value) return '';
  const base = appConfig.value.url;
  const pathMatch = route.params.pathMatch;
  const subPath = Array.isArray(pathMatch) ? pathMatch.join('/') : (pathMatch || '');
  const separator = subPath ? '/' : '';
  return `${base}${separator}${subPath}`;
});

const keepAlive = computed(() => {
  return props.alive ?? appConfig.value?.alive ?? (route.meta?.keepAlive as boolean) ?? false;
});

/** 配置中显式声明 degrade */
const degrade = computed(() => {
  return appConfig.value?.degrade ?? false;
});

/** 是否跨域 */
const isCrossOrigin = computed(() => {
  if (!appUrl.value) return false;
  try {
    return new URL(appUrl.value, window.location.href).origin !== window.location.origin;
  } catch {
    return true;
  }
});

const shouldUseIframe = computed(() => {
  return degrade.value || degraded.value;
});

const wujieProps = computed(() => {
  return {
    ...(appConfig.value?.props || {}),
    ...props.appProps,
  };
});

function clearTimeout_() {
  if (timeoutHandle) {
    clearTimeout(timeoutHandle);
    timeoutHandle = null;
  }
}

function markLoaded() {
  clearTimeout_();
  loading.value = false;
  loaded.value = true;
}

function markError(msg: string) {
  clearTimeout_();
  // 未降级且是跨域：降级为 iframe（CORS 失败但 iframe 能访问）
  if (!degraded.value && !degrade.value && isCrossOrigin.value) {
    degraded.value = true;
    loading.value = false;
    return;
  }
  // 同域失败 或 已降级仍失败：直接显示错误页面
  hasError.value = true;
  errorMsg.value = msg;
  loading.value = false;
}

function startTimeout() {
  clearTimeout_();
  timeoutHandle = setTimeout(() => {
    if (loading.value && !hasError.value && !loaded.value) {
      markError('');
    }
  }, 5000);
}

/** 用 no-cors fetch 探测服务是否可达（不触发 CORS，但能检测连接拒绝） */
async function probeReachable(url: string): Promise<boolean> {
  try {
    const resp = await fetch(url, { mode: 'no-cors' });
    // no-cors 模式返回 opaque 响应，status 为 0；只要没抛异常说明服务可达
    return resp.status === 0 || resp.ok;
  } catch {
    return false;
  }
}

// 监听子应用生命周期
onMounted(async () => {
  const name = appName.value;
  if (name) {
    bus.$on(`${name}:activated`, markLoaded);
    bus.$on(`${name}:error`, (error: unknown) => {
      markError(String(error));
    });
    microBus.on('sub-app:ready', ({ name: readyName }) => {
      if (readyName === name) {
        markLoaded();
      }
    });
  }

  // 配置了 degrade 的应用跳过探测，直接用 iframe
  if (degrade.value) {
    degraded.value = true;
    loading.value = false;
    return;
  }

  // 先探测服务是否可达
  if (appUrl.value) {
    const reachable = await probeReachable(appUrl.value);
    if (!reachable) {
      // 服务不可达，直接显示错误页面（不走 markError 的降级逻辑）
      hasError.value = true;
      loading.value = false;
      return;
    }
  }

  startTimeout();
});

// 路由变化时重置状态
watch(
  () => route.fullPath,
  async () => {
    loading.value = true;
    hasError.value = false;
    degraded.value = false;
    errorMsg.value = '';
    loaded.value = false;

    if (degrade.value) {
      degraded.value = true;
      loading.value = false;
      return;
    }

    if (appUrl.value) {
      const reachable = await probeReachable(appUrl.value);
      if (!reachable) {
        hasError.value = true;
        loading.value = false;
        return;
      }
    }

    startTimeout();
  },
);

onBeforeUnmount(() => {
  clearTimeout_();
  const name = appName.value;
  if (name) {
    bus.$off(`${name}:activated`, markLoaded);
    bus.$off(`${name}:error`);
  }
});

function handleRetry() {
  loading.value = true;
  hasError.value = false;
  degraded.value = false;
  errorMsg.value = '';
  loaded.value = false;
  startTimeout();
}
</script>

<template>
  <div class="micro-app-container wh-full">
    <!-- Loading 状态 -->
    <div v-if="loading && !hasError && !shouldUseIframe" class="flex-center wh-full">
      <div class="micro-app-loading">
        <div class="loading-spinner" />
        <p>正在加载子应用...</p>
      </div>
    </div>

    <!-- 错误 -->
    <div v-if="hasError" class="flex-center wh-full">
      <div class="micro-app-error">
        <h3>子应用加载失败</h3>
        <p v-if="errorMsg">{{ errorMsg }}</p>
        <div v-else class="error-hint">
          <p>子应用 <strong>{{ appName }}</strong> 暂未启动</p>
          <p>请确认子应用已在 <strong>{{ appUrl || '(未配置)' }}</strong> 上运行</p>
          <div class="error-hint-code">
            <p># 子应用接入要点：</p>
            <p>1. 在子应用入口检测：<code>if (window.__POWERED_BY_WUJIE__)</code></p>
            <p>2. 获取主应用数据：<code>window.$wujie?.props</code></p>
            <p>3. 向主应用通信：<code>window.$wujie?.bus.$emit('event', data)</code></p>
          </div>
        </div>
        <button class="retry-btn" @click="handleRetry">重试</button>
      </div>
    </div>

    <!-- 降级：使用原生 iframe -->
    <iframe
      v-if="shouldUseIframe && !hasError"
      :src="appUrl"
      class="degrade-iframe"
      frameborder="0"
      allowfullscreen
    />

    <!-- 正常：wujie 子应用容器 -->
    <WujieVue
      v-if="!shouldUseIframe && !hasError && !loading"
      width="100%"
      height="100%"
      :name="appName"
      :url="appUrl"
      :alive="keepAlive"
      :degrade="false"
      :props="wujieProps"
    />
  </div>
</template>

<style scoped>
.micro-app-loading {
  text-align: center;
  color: #999;
}
.loading-spinner {
  width: 32px;
  height: 32px;
  margin: 0 auto 12px;
  border: 3px solid #e5e5e5;
  border-top-color: #1677ff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
.micro-app-error {
  text-align: center;
  max-width: 500px;
  padding: 24px;
}
.micro-app-error h3 {
  color: #ff4d4f;
  margin-bottom: 12px;
}
.error-hint {
  color: #666;
  font-size: 14px;
  line-height: 1.8;
}
.error-hint strong {
  color: #333;
}
.error-hint-code {
  margin-top: 16px;
  background: #f5f5f5;
  padding: 12px 16px;
  border-radius: 6px;
  text-align: left;
  font-size: 13px;
  color: #555;
}
.error-hint-code code {
  background: #e8e8e8;
  padding: 1px 4px;
  border-radius: 3px;
  font-family: 'Consolas', 'Monaco', monospace;
}
.retry-btn {
  margin-top: 16px;
  padding: 6px 24px;
  cursor: pointer;
  border: 1px solid #1677ff;
  border-radius: 4px;
  background: #1677ff;
  color: #fff;
  font-size: 14px;
}
.retry-btn:hover {
  background: #4096ff;
}
.degrade-iframe {
  width: 100%;
  height: 100%;
  border: none;
}
</style>
