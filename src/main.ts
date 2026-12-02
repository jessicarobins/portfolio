import { createApp } from 'vue'
import { configure } from 'vue-gtag'
import App from './App.vue'
import router from './router'
import './assets/main.css'

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()

if (measurementId) {
  configure({
    tagId: measurementId,
    config: { send_page_view: false },
    pageTracker: {
      router,
      useRouteFullPath: true,
      template: (route) => ({
        page_title: document.title,
        page_path: route.fullPath,
        page_location: window.location.origin + route.fullPath,
      }),
    },
  })
}

createApp(App).use(router).mount('#app')
