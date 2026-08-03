<template>
  <div style="min-height: 100vh; background-color: var(--bg); color: var(--ivory)">
    <AppNavbar />
    <router-view />
    <AppFooter />
  </div>
</template>

<script>
import AppNavbar from './components/Navbar.vue'
import AppFooter from './components/Footer.vue'

export default {
  name: 'App',
  components: { AppNavbar, AppFooter },
}
</script>
