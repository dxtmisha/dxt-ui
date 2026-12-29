<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartPieSimple } from './index'
import { ChartPieSimpleWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartPieSimpleAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartPieSimpleWikiStorybook"
    :component="D1ChartPieSimple"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1ChartPieSimple v-bind="args" aria-label="Share" donut center-label="Total" :data="[{ label: 'Organic', value: 60 }, { label: 'Paid', value: 40 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
