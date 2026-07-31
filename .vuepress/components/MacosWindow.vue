<template>
  <div :class="['macos-window', variantClass]">
    <div class="macos-titlebar">
      <div class="macos-dots">
        <span class="dot-red"></span>
        <span class="dot-yellow"></span>
        <span class="dot-green"></span>
      </div>
      <div class="macos-title">{{ title }}</div>
    </div>
    <div class="macos-content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  title?: string
  variant?: 'default' | 'tip' | 'warning' | 'danger'
}>(), {
  title: 'Terminal',
  variant: 'default'
})

const variantClass = computed(() => {
  return props.variant !== 'default' ? `macos-window--${props.variant}` : ''
})
</script>
