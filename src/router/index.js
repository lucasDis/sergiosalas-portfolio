import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/components/About/About.vue'
import ServicesView from '@/components/Services/Services.vue'
import ContactView from '@/components/Contact/Contact.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/sobre-mi',
    name: 'about',
    component: AboutView
  },
  {
    path: '/servicios',
    name: 'services',
    component: ServicesView
  },
  {
    path: '/contacto',
    name: 'contact',
    component: ContactView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
