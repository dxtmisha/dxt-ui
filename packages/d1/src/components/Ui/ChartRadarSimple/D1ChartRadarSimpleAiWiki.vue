<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartRadarSimple } from './index'
import { ChartRadarSimpleWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartRadarSimpleAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartRadarSimpleWikiStorybook"
    :component="D1ChartRadarSimple"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1ChartRadarSimple v-bind="args" :axes="[{ label: 'Speed' }, { label: 'Quality' }, { label: 'UX' }, { label: 'Security' }]" :data="[{ name: 'current', label: 'Current', values: [80, 90, 75, 85] }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
