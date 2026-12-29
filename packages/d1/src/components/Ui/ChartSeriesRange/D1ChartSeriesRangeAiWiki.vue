<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartSeriesRange } from './index'
import { ChartSeriesRangeWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartSeriesRangeAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartSeriesRangeWikiStorybook"
    :component="D1ChartSeriesRange"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <D1ChartSeriesRange v-bind="args" :width="240" :height="140" :min-x="0" :max-x="2" :min-y="0" :max-y="100" :data="[{ x: 0, y: [20, 50] }, { x: 1, y: [35, 75] }, { x: 2, y: [30, 65] }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
