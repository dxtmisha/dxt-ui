<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartSeriesBoxplot } from './index'
import { ChartSeriesBoxplotWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartSeriesBoxplotAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartSeriesBoxplotWikiStorybook"
    :component="D1ChartSeriesBoxplot"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <D1ChartSeriesBoxplot v-bind="args" :width="240" :height="140" :min-x="0" :max-x="1" :min-y="0" :max-y="100" :data="[{ x: 0, min: 12, q1: 28, median: 44, q3: 62, max: 80, outliers: [95] }, { x: 1, min: 18, q1: 35, median: 52, q3: 70, max: 86 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
