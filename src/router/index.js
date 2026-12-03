
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import FrontEnd from '../views/FrontEnd.vue'
import Flutter from '../views/FlutterView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/frontend', name: 'frontend', component: FrontEnd },
    { path: '/flutter', name: 'flutter', component: Flutter },
  ],

  // Scroll to top on page change, or to a section id if the link has a hash
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

export default router
