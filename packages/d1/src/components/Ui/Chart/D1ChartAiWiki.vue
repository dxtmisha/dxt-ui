<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Chart } from './index'
import { ChartWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartWikiStorybook"
    :component="D1Chart"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1Chart v-bind="args" aria-label="Revenue" :width="480" :height="200" :data="[{ x: 1, y: 20 }, { x: 2, y: 55 }, { x: 3, y: 40 }, { x: 4, y: 80 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
