<template>
  <div class="tui-gui-tabs">
    <div class="tui-gui-tabs__header">
      <button
        :class="['tui-gui-tabs__btn', { 'tui-gui-tabs__btn--active': activeTab === 'tui' }]"
        @click="activeTab = 'tui'"
      >
        {{ tuiLabel }}
      </button>
      <button
        :class="['tui-gui-tabs__btn', { 'tui-gui-tabs__btn--active': activeTab === 'gui' }]"
        @click="activeTab = 'gui'"
      >
        {{ guiLabel }}
      </button>
    </div>
    <div class="tui-gui-tabs__content">
      <div :class="['tui-gui-tabs__pane', { 'tui-gui-tabs__pane--active': activeTab === 'tui' }]">
        <slot name="tui" />
      </div>
      <div :class="['tui-gui-tabs__pane', { 'tui-gui-tabs__pane--active': activeTab === 'gui' }]">
        <slot name="gui" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

withDefaults(defineProps<{
  tuiLabel?: string
  guiLabel?: string
}>(), {
  tuiLabel: 'TUI (Terminal)',
  guiLabel: 'GUI (Desktop App)'
})

const activeTab = ref<'tui' | 'gui'>('tui')
</script>
