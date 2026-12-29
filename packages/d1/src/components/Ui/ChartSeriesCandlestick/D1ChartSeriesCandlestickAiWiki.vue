<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartSeriesCandlestick } from './index'
import { ChartSeriesCandlestickWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartSeriesCandlestickAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartSeriesCandlestickWikiStorybook"
    :component="D1ChartSeriesCandlestick"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <D1ChartSeriesCandlestick v-bind="args" :width="240" :height="140" :min-x="0" :max-x="2" :min-y="85" :max-y="130" :data="[{ x: 0, open: 98, high: 120, low: 92, close: 114 }, { x: 1, open: 114, high: 118, low: 96, close: 102 }, { x: 2, open: 102, high: 126, low: 99, close: 122 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
