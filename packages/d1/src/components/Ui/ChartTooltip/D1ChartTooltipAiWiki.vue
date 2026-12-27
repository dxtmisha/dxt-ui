<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartTooltip } from './index'
import { ChartTooltipWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartTooltipAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartTooltipWikiStorybook"
    :component="D1ChartTooltip"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item" style="position: relative; width: 220px; height: 100px;">
  <D1ChartTooltip v-bind="args" :x="110" :y="70" :items="[{ name: 's1', seriesLabel: 'Sales', label: '420', palette: 'blue' }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
