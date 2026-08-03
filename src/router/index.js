import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import FrontEnd from '../views/FrontEnd.vue'
import PowerBI from '../views/PowerBI.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/frontend', name: 'frontend', component: FrontEnd },
    { path: '/powerbi', name: 'powerbi', component: PowerBI },
  ],
  // Scroll to top on page change, or to a section id if the link has a hash (#about, #projects...)
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

export default router
