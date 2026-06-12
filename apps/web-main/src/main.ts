import { createApp } from 'vue';
import { createPinia } from 'pinia';
import router from './router';
import App from './App.vue';
import { setupWujie } from './wujie';
import 'virtual:uno.css';

const app = createApp(App);

// 状态管理
const pinia = createPinia();
app.use(pinia);

// 路由
app.use(router);

// 初始化 wujie 微前端
setupWujie();

app.mount('#app');
