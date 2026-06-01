import './assets/main.css'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import TaskHub from './TaskHub.vue'
import router from './router'

const app = createApp(TaskHub)

app.use(createPinia())
app.use(router)
app.use(ElementPlus)
app.mount('#app')
