<template>
  <div
    v-reveal
    class="mb-5 d-flex flex-column"
    :class="align === 'center' ? 'align-items-center text-center' : 'align-items-start text-start'"
  >
    <span class="eyebrow mb-2">{{ eyebrow }}</span>
    <h2 class="font-display fw-medium" style="color: var(--ivory); font-size: 2.25rem">
      {{ title }}
    </h2>
    <div class="divider-gold" :class="{ 'align-start': align !== 'center' }"></div>
  </div>
</template>

<script>
export default {
  name: 'SectionHeading',
  props: {
    eyebrow: { type: String, required: true },
    title: { type: String, required: true },
    align: { type: String, default: 'center' },
  },
}
</script>
