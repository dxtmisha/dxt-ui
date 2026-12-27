<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { isDomRuntime } from '@dxtmisha/functional'

import DemoLinkBlack from './components/DemoLinkBlack.vue'

const route = useRoute()
const isHome = computed<boolean>(() => route.name === 'home')
const isDark = ref<boolean>(false)
const isRtl = ref<boolean>(false)

const applyTheme = (dark: boolean): void => {
  if (!isDomRuntime()) {
    return
  }

  document.documentElement.classList.toggle('d1-dark', dark)
}

const applyDirection = (rtl: boolean): void => {
  if (!isDomRuntime()) {
    return
  }

  document.documentElement.setAttribute('dir', rtl ? 'rtl' : 'ltr')
}

const onToggleTheme = (): void => {
  isDark.value = !isDark.value
}

const onToggleDirection = (): void => {
  isRtl.value = !isRtl.value
}

watch(isDark, applyTheme)
watch(isRtl, applyDirection)

onMounted(() => {
  applyTheme(isDark.value)
  applyDirection(isRtl.value)
})
</script>

<template>
  <D1Container class="demo-app">
    <div class="demo-app__controls" role="region" aria-label="Demo display controls">
      <DemoLinkBlack v-if="!isHome"/>
      <div class="demo-app__actions">
        <D1Button
          :label="isDark ? 'Theme: Dark' : 'Theme: Light'"
          :primary="isDark"
          :outline="!isDark"
          :aria-pressed="String(isDark)"
          size="sm"
          @click="onToggleTheme"
        />
        <D1Button
          :label="isRtl ? 'Direction: RTL' : 'Direction: LTR'"
          :primary="isRtl"
          :outline="!isRtl"
          :aria-pressed="String(isRtl)"
          size="sm"
          @click="onToggleDirection"
        />
      </div>
    </div>
    <RouterView/>
  </D1Container>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

html.d1-dark,
html.d1-dark body {
  @include ui.backgroundColor(ui.v('?sys.palette.surface'));
  @include ui.color(ui.v('?sys.palette.onSurface'));
}

.demo-app {
  @include ui.paddingY(ui.v('?layout.marginY'));

  &__controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding-bottom: 12px;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-inline-start: auto;
  }
}
</style>
