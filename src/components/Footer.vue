<template>
  <footer class="border-top border-white-10 px-3 px-md-5 py-4" style="border-color: rgba(255,255,255,0.06) !important">
    <div class="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
      <div class="d-flex align-items-center gap-2">
        <span class="mw-logo" style="width: 36px; height: 36px; font-size: 0.9rem">MW</span>
        <span class="small text-muted-gold">© {{ year }} Mohamed Waled</span>
      </div>

      <div class="d-flex align-items-center gap-3">
        <a href="mailto:mohamedwaledsa@gmail.com" aria-label="Email" class="text-muted-gold fs-5">
          <i class="bi bi-envelope"></i>
        </a>
        <a href="#" aria-label="LinkedIn" class="text-muted-gold fs-5">
          <i class="bi bi-linkedin"></i>
        </a>
        <a href="#" aria-label="GitHub" class="text-muted-gold fs-5">
          <i class="bi bi-github"></i>
        </a>
      </div>

      <p class="font-display fst-italic small mb-0 text-muted-gold">
        Made with <span class="text-gold">❤</span> by Mohamed Waled
      </p>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter',
  data() {
    return {
      year: new Date().getFullYear(),
    }
  },
}
</script>
