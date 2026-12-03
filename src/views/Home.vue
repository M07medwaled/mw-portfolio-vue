
<template>
  <div class="d-flex flex-column align-items-center justify-content-center px-3 px-md-5 pt-5 pb-4" style="min-height: 100vh; padding-top: 8rem !important">
    <GoldGlow />

    <span v-reveal class="eyebrow mb-3">My Portfolio</span>

    <h1
      v-reveal
      class="font-display fw-medium text-center"
      style="color: var(--ivory); font-size: clamp(2.2rem, 5vw, 4rem); max-width: 900px; line-height: 1.15"
    >
      My name is <span class="gold-text">Mohamed Waled</span>
    </h1>

    <div v-reveal class="mt-3 fw-light text-muted-gold" style="font-size: clamp(1.4rem, 3vw, 2.2rem)">
      <RoleSwitcher :words="['Front-End Developer', 'Flutter Developer']" />
    </div>

    <p v-reveal class="text-center small text-muted-gold mt-4" style="max-width: 560px; line-height: 1.7">
      Building responsive web experiences and cross-platform mobile
      applications. Choose a path below to explore my work.
    </p>

    <!-- Path selection cards -->
    <div v-reveal class="row g-4 mt-4 w-100" style="max-width: 1000px">

      <!-- Front-End Card -->
      <div class="col-12 col-md-6">
        <router-link to="/frontend" class="path-card glass text-decoration-none d-block h-100">
          <div class="path-card-glow"></div>

          <div class="position-relative">
            <div class="path-icon mb-4">
              <i class="bi bi-code-slash"></i>
            </div>

            <h3 class="font-display fw-medium text-center gold-text" style="font-size: 2rem">
              Front-End Portfolio
            </h3>

            <p class="small text-muted-gold mt-3" style="line-height: 1.6">
              Responsive, component-driven web applications built with Vue.js,
              JavaScript, and modern front-end technologies.
            </p>

            <div class="d-flex align-items-center gap-2 text-gold text-uppercase small mt-4" style="letter-spacing: 0.05em">
              Explore <i class="bi bi-arrow-up-right"></i>
            </div>
          </div>
        </router-link>
      </div>

      <!-- Flutter Card -->
      <div class="col-12 col-md-6">
        <router-link to="/flutter" class="path-card glass text-decoration-none d-block h-100">
          <div class="path-card-glow"></div>

          <div class="position-relative">
            <div class="path-icon mb-4">
              <i class="bi bi-phone"></i>
            </div>

            <h3 class="font-display fw-medium text-center gold-text" style="font-size: 2rem">
              Flutter Portfolio
            </h3>

            <p class="small text-muted-gold mt-3" style="line-height: 1.6">
              Cross-platform mobile applications built with Flutter and Dart,
              integrating APIs, Firebase, and modern state management.
            </p>

            <div class="d-flex align-items-center gap-2 text-gold text-uppercase small mt-4" style="letter-spacing: 0.05em">
              Explore <i class="bi bi-arrow-up-right"></i>
            </div>
          </div>
        </router-link>
      </div>

    </div>
  </div>
</template>

<script>
import GoldGlow from '../components/GoldGlow.vue'
import RoleSwitcher from '../components/RoleSwitcher.vue'

export default {
  name: 'HomeView',
  components: { GoldGlow, RoleSwitcher },
}
</script>
