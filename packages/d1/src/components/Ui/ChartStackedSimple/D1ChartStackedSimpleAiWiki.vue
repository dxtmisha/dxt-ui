<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartStackedSimple } from './index'
import { ChartStackedSimpleWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartStackedSimpleAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartStackedSimpleWikiStorybook"
    :component="D1ChartStackedSimple"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1ChartStackedSimple v-bind="args" aria-label="Breakdown" :data="[{ label: 'Alpha', value: 60 }, { label: 'Beta', value: 40 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
