import { createApp } from 'vue'
import App from './App.vue'
import router from './routes/router.js'
import './main.css' // or wherever your CSS is

const app = createApp(App)
app.use(router)
app.mount('#app')
