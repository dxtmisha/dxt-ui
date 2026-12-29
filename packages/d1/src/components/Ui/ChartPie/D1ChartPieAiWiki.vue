<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartPie } from './index'
import { ChartPieWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartPieAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartPieWikiStorybook"
    :component="D1ChartPie"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1ChartPie v-bind="args" aria-label="Share" donut center-label="Total" :data="[{ label: 'Organic', value: 60 }, { label: 'Paid', value: 40 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
