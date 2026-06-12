<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
import { useAppStore } from '@/stores/app';
import { usePermissionStore } from '@/stores/permission';

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();
const appStore = useAppStore();
const permissionStore = usePermissionStore();

const sidebarWidth = computed(() =>
  appStore.sidebarCollapsed ? '64px' : '220px',
);

function handleLogout() {
  userStore.logout();
  router.push('/login');
}

// 扁平化菜单（用于标签页导航）
const activeMenu = computed(() => route.path);
</script>

<template>
  <div class="admin-layout">
    <!-- 侧边栏 -->
    <aside class="sidebar" :style="{ width: sidebarWidth }">
      <div class="logo">
        <h1 v-show="!appStore.sidebarCollapsed">
          {{ '无界' }}
        </h1>
        <span v-show="appStore.sidebarCollapsed">W</span>
      </div>
      <nav class="menu">
        <div
          v-for="item in permissionStore.menuList"
          :key="item.path"
          class="menu-item"
          :class="{ active: activeMenu === item.path }"
          @click="router.push(item.path)"
        >
          <span class="menu-icon">{{ item.meta.icon || '' }}</span>
          <span v-show="!appStore.sidebarCollapsed" class="menu-title">
            {{ item.meta.title }}
          </span>
        </div>
        <!-- 固定菜单 -->
        <div
          class="menu-item"
          :class="{ active: activeMenu === '/home' }"
          @click="router.push('/home')"
        >
          <span class="menu-icon">🏠</span>
          <span v-show="!appStore.sidebarCollapsed" class="menu-title">首页</span>
        </div>
        <div
          class="menu-item"
          :class="{ active: activeMenu.startsWith('/micro') }"
          @click="router.push('/micro/sub-app-example')"
        >
          <span class="menu-icon">📱</span>
          <span v-show="!appStore.sidebarCollapsed" class="menu-title">示例子应用</span>
        </div>
        <div
          class="menu-item"
          :class="{ active: activeMenu.startsWith('/micro/baidu') }"
          @click="router.push('/micro/baidu')"
        >
          <span class="menu-icon">🔍</span>
          <span v-show="!appStore.sidebarCollapsed" class="menu-title">百度</span>
        </div>
        <div
          class="menu-item"
          :class="{ active: activeMenu.startsWith('/micro/飞企') }"
          @click="router.push('/micro/飞企')"
        >
          <span class="menu-icon">🏢</span>
          <span v-show="!appStore.sidebarCollapsed" class="menu-title">飞企</span>
        </div>
      </nav>
    </aside>

    <!-- 主内容区 -->
    <div class="main-area" :style="{ marginLeft: sidebarWidth }">
      <!-- 顶栏 -->
      <header class="header">
        <div class="header-left">
          <button class="collapse-btn" @click="appStore.toggleSidebar">
            {{ appStore.sidebarCollapsed ? '▶' : '◀' }}
          </button>
          <span class="breadcrumb">{{ (route.meta?.title as string) || '' }}</span>
        </div>
        <div class="header-right">
          <span class="username">{{ userStore.userInfo?.username || '未登录' }}</span>
          <button class="logout-btn" @click="handleLogout">退出</button>
        </div>
      </header>

      <!-- 内容区 -->
      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background: #f0f2f5;
}

.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  background: #001529;
  color: #fff;
  transition: width 0.2s;
  z-index: 100;
  overflow: hidden;
}

.logo {
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.menu {
  padding: 8px 0;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  cursor: pointer;
  transition: background 0.2s;
  white-space: nowrap;
}

.menu-item:hover {
  background: rgba(255, 255, 255, 0.08);
}

.menu-item.active {
  background: #1677ff;
}

.menu-icon {
  flex-shrink: 0;
  width: 24px;
  text-align: center;
}

.menu-title {
  margin-left: 8px;
  font-size: 14px;
}

.main-area {
  flex: 1;
  transition: margin-left 0.2s;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.header {
  height: 48px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 99;
}

.header-left,
.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.collapse-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  padding: 4px 8px;
}

.breadcrumb {
  font-size: 14px;
  color: #333;
}

.username {
  font-size: 14px;
  color: #666;
}

.logout-btn {
  background: none;
  border: 1px solid #ddd;
  padding: 4px 12px;
  cursor: pointer;
  border-radius: 4px;
  font-size: 13px;
}

.logout-btn:hover {
  color: #ff4d4f;
  border-color: #ff4d4f;
}

.content {
  flex: 1;
  padding: 16px;
  overflow: auto;
}
</style>
