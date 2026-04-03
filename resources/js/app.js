import './bootstrap';
import '../css/app.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'

// import axios from 'axios'

// axios.defaults.baseURL = 'http://localhost:8000'
// axios.defaults.withCredentials = true

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
