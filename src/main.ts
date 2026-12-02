import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'
import { initializeAnalytics } from './analytics'

initializeAnalytics()

createApp(App).use(router).mount('#app')
