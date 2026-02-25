import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import setupI18n from './i18n'

const app = createApp(App)

app.use(router)
setupI18n(app)

console.log('Mounting App...')
app.mount('#app')
console.log('App mounted.')
