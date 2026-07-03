import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import vue3GoogleLogin from 'vue3-google-login' // <-- 1. Thêm import thư viện

import App from './App.vue'
import './assets/styles/global.css'
import './assets/styles/navbar.css'
import './assets/styles/hero.css'
import './assets/styles/search.css'
import "./assets/styles/property.css"

const app = createApp(App)
const pinia = createPinia()

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(pinia)
app.use(router)
app.use(ElementPlus)

app.use(vue3GoogleLogin, {
  clientId: 'MÃ_CLIENT_ID_CỦA_BẠN' // Thay bằng mã thực tế lấy từ Google Cloud Console
})

app.mount('#app')