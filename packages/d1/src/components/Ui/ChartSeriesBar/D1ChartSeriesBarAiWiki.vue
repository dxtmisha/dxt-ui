<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartSeriesBar } from './index'
import { ChartSeriesBarWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartSeriesBarAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartSeriesBarWikiStorybook"
    :component="D1ChartSeriesBar"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <D1ChartSeriesBar v-bind="args" :width="240" :height="140" :min-x="0" :max-x="4" :min-y="0" :max-y="100" :data="[{ x: 1, y: 30 }, { x: 2, y: 80 }, { x: 3, y: 55 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
