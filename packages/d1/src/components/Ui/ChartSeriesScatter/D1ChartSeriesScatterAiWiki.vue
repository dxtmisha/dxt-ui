<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartSeriesScatter } from './index'
import { ChartSeriesScatterWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartSeriesScatterAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartSeriesScatterWikiStorybook"
    :component="D1ChartSeriesScatter"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <D1ChartSeriesScatter v-bind="args" :min-x="0" :max-x="100" :min-y="0" :max-y="100" :data="[{ x: 20, y: 30, size: 12 }, { x: 50, y: 75, size: 30 }, { x: 80, y: 50, size: 20 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
