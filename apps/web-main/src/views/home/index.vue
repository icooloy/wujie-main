<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

function goToMicroApp() {
  router.push('/micro/sub-app-example/');
}
</script>

<template>
  <div class="home-page">
    <h2>Wujie 微前端主应用</h2>
    <p>欢迎使用基于 Vue 3 + wujie 的微前端架构</p>
    <div class="cards">
      <div class="card" @click="goToMicroApp">
        <h3>示例子应用</h3>
        <p>点击进入 wujie 微前端示例子应用</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-page {
  max-width: 960px;
  margin: 0 auto;
}

.home-page h2 {
  margin-bottom: 8px;
}

.home-page > p {
  color: #666;
  margin-bottom: 24px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.card {
  padding: 24px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.card h3 {
  margin-bottom: 8px;
  color: #1677ff;
}

.card p {
  color: #666;
  font-size: 14px;
}
</style>
