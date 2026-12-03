
<template>
  <header class="mw-navbar" :class="{ scrolled: isScrolled }">
    <nav class="d-flex align-items-center justify-content-between px-2 px-md-4">
      <router-link to="/" class="d-flex align-items-center gap-2 text-decoration-none">
        <span class="mw-logo">MW</span>
        <span class="d-none d-sm-inline font-display fs-5" style="color: var(--ivory)">
          Mohamed Waled
        </span>
      </router-link>

      <!-- Desktop nav -->
      <div class="d-none d-md-flex align-items-center gap-4">
        <router-link
          v-for="link in pageLinks"
          :key="link.to"
          :to="link.to"
          class="mw-nav-link text-decoration-none"
          :class="{ active: $route.path === link.to }"
        >
          {{ link.label }}
        </router-link>

        <button
          v-for="link in sectionLinks"
          :key="link.id"
          class="mw-nav-link"
          @click="goToSection(link.id)"
        >
          {{ link.label }}
        </button>
      </div>

      <!-- Mobile toggle -->
      <button
        class="btn text-gold d-md-none"
        @click="menuOpen = !menuOpen"
        aria-label="Toggle menu"
      >
        <i
          class="bi"
          :class="menuOpen ? 'bi-x-lg' : 'bi-list'"
          style="font-size: 1.5rem"
        ></i>
      </button>
    </nav>

    <!-- Mobile menu -->
    <div v-if="menuOpen" class="glass rounded-4 mx-3 mt-3 p-3 d-md-none">
      <router-link
        v-for="link in pageLinks"
        :key="link.to"
        :to="link.to"
        class="d-block mw-nav-link text-decoration-none py-2 px-2"
        @click="menuOpen = false"
      >
        {{ link.label }}
      </router-link>

      <button
        v-for="link in sectionLinks"
        :key="link.id"
        class="d-block w-100 text-start mw-nav-link py-2 px-2"
        @click="goToSection(link.id)"
      >
        {{ link.label }}
      </button>
    </div>
  </header>
</template>

<script>
export default {
  name: 'AppNavbar',

  data() {
    return {
      isScrolled: false,
      menuOpen: false,

      pageLinks: [
        { label: 'Home', to: '/' },
        { label: 'Front-End', to: '/frontend' },
        { label: 'Flutter', to: '/flutter' },
      ],

      sectionLinks: [
        { label: 'About', id: 'about' },
        { label: 'Projects', id: 'projects' },
        { label: 'Contact', id: 'contact' },
      ],
    }
  },

  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },

  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  },

  watch: {
    $route() {
      this.menuOpen = false
    },
  },

  methods: {
    handleScroll() {
      this.isScrolled = window.scrollY > 24
    },

    goToSection(id) {
      const base = this.$route.path

      if (base === '/frontend' || base === '/flutter') {
        const el = document.getElementById(id)

        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      } else {
        this.$router.push(`/frontend#${id}`)
      }

      this.menuOpen = false
    },
  },
}
</script>
