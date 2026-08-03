<template>
  <div v-reveal class="w-100 mb-4">
    <div class="d-flex justify-content-between mb-2">
      <span class="small" style="color: var(--ivory)">{{ name }}</span>
      <span class="small text-uppercase text-gold" style="opacity: 0.8; letter-spacing: 0.05em">
        {{ level }}
      </span>
    </div>
    <div class="skill-track">
      <div class="skill-fill" :style="{ width: visible ? percent + '%' : '0%' }"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SkillBar',
  props: {
    name: { type: String, required: true },
    level: { type: String, required: true },
    percent: { type: Number, required: true },
  },
  data() {
    return {
      visible: false,
    }
  },
  mounted() {
    // Small delay so the bar animates in after the component appears on screen
    setTimeout(() => {
      this.visible = true
    }, 150)
  },
}
</script>
