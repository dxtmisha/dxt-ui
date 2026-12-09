<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Surface } from './index'
import { SurfaceWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1SurfaceAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="SurfaceWikiStorybook"
    :component="D1Surface"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1Surface v-bind="args">
    Main panel content goes here.
  </D1Surface>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
