<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartSeriesHeatmap } from './index'
import { ChartSeriesHeatmapWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartSeriesHeatmapAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartSeriesHeatmapWikiStorybook"
    :component="D1ChartSeriesHeatmap"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <D1ChartSeriesHeatmap v-bind="args" :width="240" :height="140" :min-x="-0.5" :max-x="1.5" :min-y="-0.5" :max-y="1.5" :data="[{ x: 0, y: 0, value: 20 }, { x: 1, y: 0, value: 80 }, { x: 0, y: 1, value: 50 }, { x: 1, y: 1, value: 95 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
