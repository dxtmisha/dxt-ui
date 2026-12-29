<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartTreemapSimple } from './index'
import { ChartTreemapSimpleWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartTreemapSimpleAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartTreemapSimpleWikiStorybook"
    :component="D1ChartTreemapSimple"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1ChartTreemapSimple v-bind="args" :data="[{ label: 'Compute', value: 420 }, { label: 'Storage', value: 240 }, { label: 'Network', value: 130 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
