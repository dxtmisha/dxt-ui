<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartSeriesWaterfall } from './index'
import { ChartSeriesWaterfallWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartSeriesWaterfallAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartSeriesWaterfallWikiStorybook"
    :component="D1ChartSeriesWaterfall"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item" style="position: relative; width: 260px; height: 140px;">
  <D1ChartSeriesWaterfall v-bind="args" :width="260" :height="140" :min-x="0" :max-x="2" :min-y="0" :max-y="140" :data="[{ x: 0, y: 100 }, { x: 1, y: -30 }, { x: 2, isTotal: true }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
