<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartBulletSimple } from './index'
import { ChartBulletSimpleWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartBulletSimpleAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartBulletSimpleWikiStorybook"
    :component="D1ChartBulletSimple"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1ChartBulletSimple v-bind="args" aria-label="KPI" :data="[{ label: 'Revenue', value: 88, target: 80, max: 100, ranges: [50, 80, 100] }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
