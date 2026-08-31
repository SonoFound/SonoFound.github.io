import { createApp } from 'vue'
import App from './App.vue'
import { paper } from './config.js'
import './assets/main.css'

// 浏览器标签页标题
document.title = paper.tabTitle || paper.title[0] || 'Project Page'

createApp(App).mount('#app')
