<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartLegend } from './index'
import { ChartLegendWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartLegendAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartLegendWikiStorybook"
    :component="D1ChartLegend"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1ChartLegend
    v-bind="args"
    aria-label="Chart legend"
    :items="[
      { name: 'a', label: 'Series A', palette: 'blue' },
      { name: 'b', label: 'Series B', palette: 'green' }
    ]"
  />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
