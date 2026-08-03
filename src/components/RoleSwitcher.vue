<template>
  <span class="role-text-wrap">
    <transition name="role-fade" mode="out-in">
      <span :key="currentWord" class="gold-text">{{ currentWord }}</span>
    </transition>
  </span>
</template>

<script>
export default {
  name: 'RoleSwitcher',
  props: {
    words: { type: Array, required: true },
    interval: { type: Number, default: 2400 },
  },
  data() {
    return {
      index: 0,
      timer: null,
    }
  },
  computed: {
    currentWord() {
      return this.words[this.index]
    },
  },
  mounted() {
    this.timer = setInterval(() => {
      this.index = (this.index + 1) % this.words.length
    }, this.interval)
  },
  beforeUnmount() {
    clearInterval(this.timer)
  },
}
</script>
