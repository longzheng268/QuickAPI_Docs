<template>
  <div class="tui-gui-tabs code-tabs">
    <div class="tui-gui-tabs__header code-tabs__header">
      <button
        v-for="(tab, index) in tabs"
        :key="tab"
        :class="['tui-gui-tabs__btn', { 'tui-gui-tabs__btn--active': activeIndex === index }]"
        @click="activeIndex = index"
      >
        {{ tab }}
      </button>
    </div>
    <div class="tui-gui-tabs__content code-tabs__content">
      <div
        v-for="(_, index) in tabs"
        :key="index"
        :class="['tui-gui-tabs__pane', { 'tui-gui-tabs__pane--active': activeIndex === index }]"
      >
        <slot :name="`tab-${index}`" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

withDefaults(defineProps<{
  tabs?: string[]
}>(), {
  tabs: () => ['Tab 1', 'Tab 2']
})

const activeIndex = ref(0)
</script>
