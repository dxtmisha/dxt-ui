<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartSeriesLollipop } from './index'
import { ChartSeriesLollipopWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartSeriesLollipopAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartSeriesLollipopWikiStorybook"
    :component="D1ChartSeriesLollipop"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <D1ChartSeriesLollipop v-bind="args" :width="240" :height="140" :min-x="0" :max-x="2" :min-y="0" :max-y="100" :data="[{ x: 0, y: [25, 65] }, { x: 1, y: [40, 85] }, { x: 2, y: [20, 55] }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
