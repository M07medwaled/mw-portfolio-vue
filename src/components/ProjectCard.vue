<template>
  <article v-reveal class="card-luxury h-100 overflow-hidden">
    <div class="project-thumb">
      <img v-if="project.image" :src="project.image" :alt="project.title" class="project-thumb-img" />
      <span v-else>{{ project.title }}</span>
    </div>

    <div class="p-4">
      <h3 class="font-display fw-medium" style="color: var(--ivory); font-size: 1.35rem">
        {{ project.title }}
      </h3>
      <p class="small text-muted-gold mt-2" style="line-height: 1.6">
        {{ project.description }}
      </p>

      <ul v-if="project.features" class="list-unstyled mt-3 mb-0">
        <li
          v-for="feature in project.features"
          :key="feature"
          class="small text-muted-gold d-flex align-items-start gap-2 mb-1"
        >
          <span class="mt-2" style="width: 4px; height: 4px; border-radius: 50%; background: var(--gold); flex-shrink: 0"></span>
          {{ feature }}
        </li>
      </ul>

      <div class="d-flex flex-wrap gap-2 mt-3">
        <span v-for="tech in project.tech" :key="tech" class="tech-badge">{{ tech }}</span>
      </div>

      <div
        class="d-flex align-items-center gap-3 mt-4 pt-3"
        style="border-top: 1px solid rgba(255,255,255,0.05)"
      >
        <a
          v-if="project.github"
          :href="project.github"
          class="small text-uppercase text-muted-gold text-decoration-none d-flex align-items-center gap-1"
        >
          <i class="bi bi-github"></i> Code
        </a>
        <a
          v-if="project.live"
          :href="project.live"
          class="small text-uppercase text-muted-gold text-decoration-none d-flex align-items-center gap-1"
        >
          <i class="bi bi-box-arrow-up-right"></i> Live Demo
        </a>
      </div>
    </div>
  </article>
</template>

<script>
export default {
  name: 'ProjectCard',
  props: {
    project: { type: Object, required: true },
  },
}
</script>
