import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import reveal from './directives/reveal'

// Bootstrap CSS + JS bundle (includes Popper)
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'

// Our custom black & gold theme (loaded AFTER bootstrap so it can override it)
import './assets/main.css'

const app = createApp(App)
app.use(router)
app.directive('reveal', reveal)
app.mount('#app')
