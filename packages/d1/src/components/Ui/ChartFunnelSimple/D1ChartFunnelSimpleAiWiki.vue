<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartFunnelSimple } from './index'
import { ChartFunnelSimpleWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartFunnelSimpleAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartFunnelSimpleWikiStorybook"
    :component="D1ChartFunnelSimple"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1ChartFunnelSimple v-bind="args" aria-label="Funnel" :data="[{ label: 'Visits', value: 1000 }, { label: 'Signups', value: 420 }, { label: 'Paid', value: 140 }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
